import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { LEGOS_SUPPORT_SYSTEM_INSTRUCTION, SUPPORT_EMAIL } from '../../src/data/legosData';

interface ChatHistoryEntry {
  role: 'user' | 'assistant';
  text: string;
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

export default async (req: Request): Promise<Response> => {
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  let payload: { message?: unknown; history?: unknown };
  try {
    payload = (await req.json()) as { message?: unknown; history?: unknown };
  } catch {
    return jsonResponse({ error: 'Geçersiz istek gövdesi.' }, 400);
  }

  const rawMessage = typeof payload.message === 'string' ? payload.message.trim() : '';
  if (!rawMessage) {
    return jsonResponse({ error: 'Lütfen sormak istediğiniz mesajı yazın.' }, 400);
  }
  if (rawMessage.length > 600) {
    return jsonResponse({ error: 'Mesajınız en fazla 600 karakter olabilir.' }, 400);
  }

  const rawHistory = Array.isArray(payload.history) ? payload.history : [];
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

  const firstUserIdx = filteredHistory.findIndex((entry) => entry.role === 'user');
  const safeHistory = firstUserIdx >= 0 ? filteredHistory.slice(firstUserIdx) : [];

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const contents = [
      ...safeHistory.map((entry) => ({
        role: entry.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: entry.text }],
      })),
      { role: 'user', parts: [{ text: rawMessage }] },
    ];

    const attempts: Array<{
      model: 'gemini-3.1-flash-lite' | 'gemini-4-hydrogen';
      thinkingLevel: ThinkingLevel;
    }> = [
      { model: 'gemini-3.1-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
      { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
    ];

    for (const attempt of attempts) {
      try {
        const res = await ai.models.generateContent({
          model: attempt.model,
          contents,
          config: {
            systemInstruction: LEGOS_SUPPORT_SYSTEM_INSTRUCTION,
            thinkingConfig: { thinkingLevel: attempt.thinkingLevel },
          },
        });
        const reply = res.text?.trim();
        if (reply) {
          return jsonResponse({ reply, provider: attempt.model }, 200);
        }
      } catch {
        // Fall through to next free-tier model or keyless AI
      }
    }
  }

  try {
    const messages = [
      { role: 'system', content: LEGOS_SUPPORT_SYSTEM_INSTRUCTION },
      ...safeHistory.map((entry) => ({
        role: entry.role === 'assistant' ? 'assistant' : 'user',
        content: entry.text,
      })),
      { role: 'user', content: rawMessage },
    ];

    const fallbackRes = await fetch('https://text.pollinations.ai/openai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'openai', messages, private: true }),
    });

    if (fallbackRes.ok) {
      const data = (await fallbackRes.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const reply = data.choices?.[0]?.message?.content?.trim();
      if (reply) {
        return jsonResponse({ reply, provider: 'free-community-ai' }, 200);
      }
    }
  } catch {
    // Handled below
  }

  return jsonResponse(
    {
      error: `Yapay zekâ servisine şu an ulaşılamıyor. Hazır rehber butonlarını kullanabilir veya doğrudan ${SUPPORT_EMAIL} adresinden ekibimize yazabilirsiniz.`,
    },
    502
  );
};
