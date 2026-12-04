import type { CurriculumModule, ModuleCategory, PlatformId } from '../data/legosData';

export function filterModules(
  modules: CurriculumModule[],
  category: ModuleCategory
): CurriculumModule[] {
  if (category === 'all') {
    return [...modules];
  }
  return modules.filter((mod) => mod.category === category);
}

export function countModulesByCategory(
  modules: CurriculumModule[]
): Record<ModuleCategory, number> {
  return modules.reduce<Record<ModuleCategory, number>>(
    (acc, mod) => {
      acc.all += 1;
      acc[mod.category] += 1;
      return acc;
    },
    {
      all: 0,
      meaning: 0,
      grammar: 0,
      literature: 0,
    }
  );
}

export function detectPlatform(userAgent: string): PlatformId {
  const ua = userAgent.toLowerCase();
  if (ua.includes('android')) {
    return 'android';
  }
  if (ua.includes('linux') || ua.includes('pardus') || ua.includes('x11')) {
    return 'linux';
  }
  return 'windows';
}

export interface SupportValidationResult {
  valid: boolean;
  trimmed: string;
  error?: string;
}

export function validateSupportMessage(input: string): SupportValidationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return {
      valid: false,
      trimmed: '',
      error: 'Lütfen sormak istediğiniz mesajı yazın.',
    };
  }
  if (trimmed.length > 600) {
    return {
      valid: false,
      trimmed,
      error: 'Mesajınız en fazla 600 karakter olabilir.',
    };
  }
  return {
    valid: true,
    trimmed,
  };
}

export function validateContactDraft(message: string): SupportValidationResult {
  const trimmed = message.trim();
  if (trimmed.length < 5) {
    return {
      valid: false,
      trimmed,
      error: 'Lütfen ekibe iletmek istediğiniz mesajı en az 5 karakter olacak şekilde yazın.',
    };
  }
  if (trimmed.length > 1000) {
    return {
      valid: false,
      trimmed,
      error: 'Mesajınız en fazla 1000 karakter olabilir.',
    };
  }
  return {
    valid: true,
    trimmed,
  };
}

export function buildSupportMailtoUrl(params: {
  email: string;
  topic: string;
  message?: string;
}): string {
  const subject = `[LeGoS Destek] ${params.topic.trim() || 'Genel İletişim'}`;
  const bodyLines = params.message?.trim()
    ? [params.message.trim(), '', '---', 'Legos İndirme Web Sitesi üzerinden gönderildi.']
    : ['Merhaba LeGoS ekibi,', '', 'Konu hakkında bilgi almak istiyorum.'];
  const query = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });
  return `mailto:${params.email}?${query.toString().replace(/\+/g, '%20')}`;
}

export interface SupportTextToken {
  type: 'text' | 'bold' | 'url' | 'email';
  value: string;
  href?: string;
}

function normalizeSupportMarkdown(raw: string): string {
  // Convert markdown links like [https://legossweb.netlify.app](https://legossweb.netlify.app) or [Web](https://...)
  return raw.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_m, label: string, url: string) => {
    const cleanLabel = label.trim();
    return cleanLabel === url ? url : `${cleanLabel} (${url})`;
  });
}

export function tokenizeSupportText(text: string): SupportTextToken[] {
  const normalized = normalizeSupportMarkdown(text);
  const pattern = /(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  const tokens: SupportTextToken[] = [];
  let lastIndex = 0;

  const pushText = (chunk: string) => {
    if (!chunk) return;
    const prev = tokens[tokens.length - 1];
    if (prev && prev.type === 'text') {
      prev.value += chunk;
    } else {
      tokens.push({ type: 'text', value: chunk });
    }
  };

  for (const match of normalized.matchAll(pattern)) {
    const matched = match[0];
    const index = match.index ?? 0;

    if (index > lastIndex) {
      pushText(normalized.slice(lastIndex, index));
    }

    if (matched.startsWith('**') && matched.endsWith('**') && matched.length > 4) {
      const inner = matched.slice(2, -2);
      // Recursively tokenize inside bold in case it wraps an email or URL
      const innerTokens = tokenizeSupportText(inner);
      for (const t of innerTokens) {
        if (t.type === 'text') {
          tokens.push({ type: 'bold', value: t.value });
        } else {
          tokens.push(t);
        }
      }
      lastIndex = index + matched.length;
      continue;
    }

    let cleanValue = matched;
    let trailing = '';
    while (cleanValue.length > 1 && /[.,!?;:]$/.test(cleanValue)) {
      trailing = cleanValue.slice(-1) + trailing;
      cleanValue = cleanValue.slice(0, -1);
    }

    if (cleanValue.startsWith('http://') || cleanValue.startsWith('https://')) {
      tokens.push({ type: 'url', value: cleanValue, href: cleanValue });
    } else {
      tokens.push({ type: 'email', value: cleanValue, href: `mailto:${cleanValue}` });
    }

    if (trailing) {
      pushText(trailing);
    }

    lastIndex = index + matched.length;
  }

  if (lastIndex < normalized.length) {
    pushText(normalized.slice(lastIndex));
  }

  return tokens.length > 0 ? tokens : [{ type: 'text', value: normalized }];
}

export function isStaticHostMissingApi(
  status: number,
  contentType: string | null
): boolean {
  const ct = (contentType ?? '').toLowerCase();
  if (status === 404 || status === 405 || status === 501) {
    return true;
  }
  return !ct.includes('application/json');
}
