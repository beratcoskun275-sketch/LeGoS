import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { LEGOS_SUPPORT_SYSTEM_INSTRUCTION, SUPPORT_EMAIL } from './src/data/legosData';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

interface ChatHistoryEntry {
  role: 'user' | 'assistant';
  text: string;
}

function createGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function generateWithGeminiModel(
  ai: GoogleGenAI,
  model: 'gemini-3.1-flash-lite' | 'gemini-4-hydrogen',
  thinkingLevel: ThinkingLevel,
  contents: Array<{ role: string; parts: Array<{ text: string }> }>,
  timeoutMs: number
): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: LEGOS_SUPPORT_SYSTEM_INSTRUCTION,
        thinkingConfig: { thinkingLevel },
        abortSignal: controller.signal,
      },
    });
    const text = response.text?.trim();
    return text && text.length > 0 ? text : null;
  } finally {
    clearTimeout(timer);
  }
}

async function generateWithPollinations(
  history: ChatHistoryEntry[],
  userMessage: string,
  timeoutMs = 10000
): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const messages = [
      { role: 'system', content: LEGOS_SUPPORT_SYSTEM_INSTRUCTION },
      ...history.map((entry) => ({
        role: entry.role === 'assistant' ? 'assistant' : 'user',
        content: entry.text,
      })),
      { role: 'user', content: userMessage },
    ];

    const res = await fetch('https://text.pollinations.ai/openai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        model: 'openai',
        messages,
        private: true,
      }),
    });

    if (!res.ok) {
      throw new Error(`Pollinations HTTP ${res.status}`);
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const reply = data.choices?.[0]?.message?.content?.trim();
    return reply && reply.length > 0 ? reply : null;
  } finally {
    clearTimeout(timer);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/support', async (req: Request, res: Response) => {
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!rawMessage) {
      res.status(400).json({ error: 'Lütfen sormak istediğiniz mesajı yazın.' });
      return;
    }
    if (rawMessage.length > 600) {
      res.status(400).json({ error: 'Mesajınız en fazla 600 karakter olabilir.' });
      return;
    }

    const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];
    const filteredHistory: ChatHistoryEntry[] = rawHistory
      .slice(-8)
      .filter(
        (item: unknown): item is ChatHistoryEntry =>
          typeof item === 'object' &&
          item !== null &&
          ((item as ChatHistoryEntry).role === 'user' ||
            (item as ChatHistoryEntry).role === 'assistant') &&
          typeof (item as ChatHistoryEntry).text === 'string' &&
          (item as ChatHistoryEntry).text.trim().length > 0
      )
      .map((item: ChatHistoryEntry) => ({
        role: item.role,
        text: item.text.trim().slice(0, 600),
      }));

    // Gemini generateContent contents must begin with a user turn.
    const firstUserIdx = filteredHistory.findIndex((entry) => entry.role === 'user');
    const safeHistory = firstUserIdx >= 0 ? filteredHistory.slice(firstUserIdx) : [];

    const contents = [
      ...safeHistory.map((entry) => ({
        role: entry.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: entry.text }],
      })),
      {
        role: 'user',
        parts: [{ text: rawMessage }],
      },
    ];

    const ai = createGenAIClient();
    if (ai) {
      const geminiAttempts: Array<{
        model: 'gemini-3.1-flash-lite' | 'gemini-4-hydrogen';
        thinkingLevel: ThinkingLevel;
        timeoutMs: number;
      }> = [
        { model: 'gemini-3.1-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL, timeoutMs: 9000 },
        { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW, timeoutMs: 11000 },
      ];

      for (const attempt of geminiAttempts) {
        try {
          const reply = await generateWithGeminiModel(
            ai,
            attempt.model,
            attempt.thinkingLevel,
            contents,
            attempt.timeoutMs
          );
          if (reply) {
            res.json({ reply, provider: attempt.model });
            return;
          }
        } catch (error) {
          const errObj = error as { status?: number; message?: string };
          console.warn(
            `Gemini attempt (${attempt.model}) failed, falling back:`,
            errObj?.status ?? '',
            errObj?.message ?? String(error)
          );
        }
      }
    }

    // Keyless free public AI fallback when Gemini key is absent or free-tier quota is temporarily exhausted.
    try {
      const fallbackReply = await generateWithPollinations(safeHistory, rawMessage, 10000);
      if (fallbackReply) {
        res.json({ reply: fallbackReply, provider: 'free-community-ai' });
        return;
      }
    } catch (fallbackError) {
      const errObj = fallbackError as { message?: string };
      console.error('Free fallback AI error:', errObj?.message ?? String(fallbackError));
    }

    res.status(502).json({
      error: `Yapay zekâ servisine şu an ulaşılamıyor. Yukarıdaki hazır rehber butonlarını kullanabilir veya doğrudan ${SUPPORT_EMAIL} adresinden ekibimize yazabilirsiniz.`,
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build artifacts not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LeGoS server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
