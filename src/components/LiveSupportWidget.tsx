import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Bot,
  Check,
  Copy,
  ExternalLink,
  Headphones,
  Loader2,
  Mail,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import {
  SUPPORT_CONTACT,
  SUPPORT_EMAIL,
  SUPPORT_FAQS,
  WEB_PLAY_URL,
  type SupportFaq,
} from '../data/legosData';
import {
  buildSupportMailtoUrl,
  isStaticHostMissingApi,
  tokenizeSupportText,
  validateContactDraft,
  validateSupportMessage,
} from '../utils/legosHelpers';

type SupportTab = 'ai' | 'contact';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'error';
  text: string;
  sourceLabel?: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'assistant',
    text: `Merhaba! LeGoS Ücretsiz Yapay Zekâ Destek hattına hoş geldin. Kurulum adımları (APK, EXE, Pardus), güvenlik soruları veya modüller hakkında soru sorabilir; istersen "Ekiple İletişim" sekmesinden ${SUPPORT_EMAIL} adresine doğrudan yazabilirsin.`,
  },
];

function FormattedSupportText({
  text,
  isUser,
}: {
  text: string;
  isUser: boolean;
}) {
  const tokens = tokenizeSupportText(text);
  return (
    <p className="whitespace-pre-wrap break-words">
      {tokens.map((token, idx) => {
        if (token.type === 'url' && token.href) {
          return (
            <a
              key={`${idx}-${token.value}`}
              href={token.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`underline underline-offset-2 font-medium ${
                isUser ? 'text-white hover:text-blue-100' : 'text-[#2563EB] hover:text-[#1E3A8A]'
              }`}
            >
              {token.value}
            </a>
          );
        }
        if (token.type === 'email' && token.href) {
          return (
            <a
              key={`${idx}-${token.value}`}
              href={token.href}
              className={`underline underline-offset-2 font-medium ${
                isUser ? 'text-white hover:text-blue-100' : 'text-[#2563EB] hover:text-[#1E3A8A]'
              }`}
            >
              {token.value}
            </a>
          );
        }
        if (token.type === 'bold') {
          return (
            <strong key={idx} className="font-semibold">
              {token.value}
            </strong>
          );
        }
        return <span key={idx}>{token.value}</span>;
      })}
    </p>
  );
}

export function LiveSupportWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<SupportTab>('ai');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [contactTopic, setContactTopic] = useState<string>(SUPPORT_CONTACT.topics[0]);
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const inputId = useId();
  const topicSelectId = useId();
  const contactMessageId = useId();
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && activeTab === 'ai' && messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [messages, isOpen, isLoading, activeTab]);

  useEffect(() => {
    if (isOpen && activeTab === 'ai') {
      const timer = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(timer);
    }
  }, [isOpen, activeTab]);

  const handleQuickFaq = (faq: SupportFaq) => {
    setInputError(null);
    const userMsg: ChatMessage = {
      id: `faq-q-${Date.now()}`,
      role: 'user',
      text: faq.question,
    };
    const answerMsg: ChatMessage = {
      id: `faq-a-${Date.now() + 1}`,
      role: 'assistant',
      text: faq.answer,
      sourceLabel: 'Hazır Kurulum Rehberi',
    };
    setMessages((prev) => [...prev, userMsg, answerMsg]);
  };

  const handleReset = () => {
    setMessages(INITIAL_MESSAGES);
    setInput('');
    setInputError(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async () => {
    const draftText = `Alıcı: ${SUPPORT_EMAIL}\nKonu: [LeGoS Destek] ${contactTopic}\n\n${contactMessage.trim()}`;
    try {
      await navigator.clipboard.writeText(draftText);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactDraft(contactMessage);
    if (!validation.valid) {
      setContactError(validation.error ?? 'Lütfen geçerli bir mesaj yazın.');
      setPreparedMailto(null);
      return;
    }

    setContactError(null);
    const mailtoUrl = buildSupportMailtoUrl({
      email: SUPPORT_EMAIL,
      topic: contactTopic,
      message: validation.trimmed,
    });
    setPreparedMailto(mailtoUrl);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    const validation = validateSupportMessage(input);
    if (!validation.valid) {
      setInputError(validation.error ?? 'Geçersiz mesaj.');
      return;
    }

    setInputError(null);
    const userText = validation.trimmed;
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: userText,
    };

    const rawHistory = messages.filter(
      (m): m is ChatMessage & { role: 'user' | 'assistant' } =>
        m.id !== 'welcome' && m.role !== 'error'
    );
    const firstUserIdx = rawHistory.findIndex((m) => m.role === 'user');
    const historyPayload = (firstUserIdx >= 0 ? rawHistory.slice(firstUserIdx) : []).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 24000);

    try {
      const response = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: userText,
          history: historyPayload,
        }),
      });

      const contentType = response.headers.get('content-type');
      if (isStaticHostMissingApi(response.status, contentType)) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'error',
            text: `Bu sunucuda yapay zekâ destek fonksiyonu (/api/support) etkin değil. Yukarıdaki hazır rehber butonlarını kullanabilir veya doğrudan ${SUPPORT_EMAIL} adresinden ekibimize yazabilirsiniz.`,
          },
        ]);
        return;
      }

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'error',
            text:
              data.error ||
              `Canlı destek yanıtı alınamadı. Yukarıdaki hazır rehber butonlarından yardım alabilir veya ${SUPPORT_EMAIL} adresinden bize yazabilirsiniz.`,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: 'assistant',
          text: data.reply!,
        },
      ]);
    } catch (err) {
      const isTimeout = err instanceof DOMException && err.name === 'AbortError';
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'error',
          text: isTimeout
            ? `Yanıt süresi zaman aşımına uğradı. Hazır rehber butonlarından anında bilgi alabilir veya ${SUPPORT_EMAIL} üzerinden ekibimize ulaşabilirsiniz.`
            : `Sunucuya bağlanılamadı. İnternet bağlantınızı kontrol edebilir veya doğrudan ${SUPPORT_EMAIL} adresine yazabilirsiniz.`,
        },
      ]);
    } finally {
      clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="LeGoS Canlı Destek Paneli"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[410px] max-h-[82dvh] sm:max-h-[590px] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#1E3A8A] text-white px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center shrink-0">
                  <Headphones className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold leading-tight truncate">LeGoS Canlı Destek</h2>
                  <p className="text-[11px] text-blue-200 truncate">
                    Ücretsiz Yapay Zekâ ve Doğrudan Ekip İletişimi
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {activeTab === 'ai' && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Sohbeti temizle"
                    title="Sohbeti temizle"
                    className="p-2 rounded-lg text-blue-100 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Canlı destek panelini kapat"
                  className="p-2 rounded-lg text-blue-100 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Mode Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Destek kanalı seçimi"
              className="grid grid-cols-2 bg-slate-100 p-1 border-b border-slate-200"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'ai'}
                onClick={() => setActiveTab('ai')}
                className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  activeTab === 'ai'
                    ? 'bg-white text-[#1E3A8A] shadow-2xs'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                <Bot className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Yapay Zekâ Desteği</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'contact'}
                onClick={() => setActiveTab('contact')}
                className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  activeTab === 'contact'
                    ? 'bg-white text-[#1E3A8A] shadow-2xs'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Ekiple İletişim</span>
              </button>
            </div>

            {activeTab === 'ai' ? (
              <>
                {/* Quick FAQ Strip */}
                <div className="px-4 py-2 bg-[#EFF6FF]/80 border-b border-blue-100">
                  <p className="text-[11px] font-semibold text-[#1E3A8A] mb-1.5">
                    Hızlı Destek Konuları
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SUPPORT_FAQS.map((faq) => (
                      <button
                        key={faq.id}
                        type="button"
                        onClick={() => handleQuickFaq(faq)}
                        className="text-left text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white border border-blue-200/80 text-[#1E3A8A] hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                      >
                        {faq.id === 'virus-safety' && 'Dosyalar güvenli mi?'}
                        {faq.id === 'pardus-install' && 'Pardus kurulumu'}
                        {faq.id === 'android-install' && 'Android APK kurulumu'}
                        {faq.id === 'web-data' && "Web'de oyna (kota)"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Messages */}
                <div
                  ref={messagesContainerRef}
                  className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3 bg-[#F8FAFC]"
                >
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.16 }}
                      className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-[#2563EB] text-white rounded-br-sm'
                            : msg.role === 'error'
                            ? 'bg-rose-50 border border-rose-200 text-rose-900 rounded-bl-sm'
                            : 'bg-white border border-slate-200/90 text-slate-700 rounded-bl-sm shadow-2xs'
                        }`}
                      >
                        {msg.role === 'error' && (
                          <div className="flex items-center gap-1.5 font-semibold text-rose-800 mb-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Bağlantı Bilgisi</span>
                          </div>
                        )}
                        {msg.sourceLabel && (
                          <p className="text-[10px] font-semibold text-[#2563EB] mb-1">
                            {msg.sourceLabel}
                          </p>
                        )}
                        <FormattedSupportText text={msg.text} isUser={msg.role === 'user'} />
                        {msg.role === 'error' && (
                          <button
                            type="button"
                            onClick={() => setActiveTab('contact')}
                            className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#1E3A8A] underline underline-offset-2 hover:text-[#2563EB]"
                          >
                            <Mail className="w-3 h-3" aria-hidden="true" />
                            <span>Ekiple doğrudan iletişime geç</span>
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}

                  {isLoading && (
                    <div className="flex items-start">
                      <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm bg-white border border-slate-200/90 px-3.5 py-2.5 text-xs text-slate-500">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#2563EB]" aria-hidden="true" />
                        <span>Yapay zekâ yanıt hazırlıyor...</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Web/Email Links + Input */}
                <div className="border-t border-slate-200 bg-white p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 px-1">
                    <a
                      href={WEB_PLAY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:text-[#1E3A8A] truncate"
                    >
                      <span>Web&apos;de Oyna</span>
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveTab('contact')}
                      className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-[#1E3A8A] shrink-0"
                    >
                      <Mail className="w-3 h-3" aria-hidden="true" />
                      <span>Yetkiliye Yaz</span>
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="flex items-center gap-2" noValidate>
                    <label htmlFor={inputId} className="sr-only">
                      Canlı destek sorunuzu yazın
                    </label>
                    <input
                      ref={inputRef}
                      id={inputId}
                      type="text"
                      value={input}
                      onChange={(e) => {
                        setInput(e.target.value);
                        if (inputError) setInputError(null);
                      }}
                      placeholder="Sorunuzu yazın (ör. Pardus nasıl açılır?)..."
                      maxLength={600}
                      className="flex-1 h-10 px-3 rounded-xl border border-slate-300 text-xs sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                    <button
                      type="submit"
                      disabled={isLoading}
                      aria-label="Mesaj gönder"
                      className="h-10 w-10 inline-flex items-center justify-center rounded-xl bg-[#2563EB] hover:bg-[#1E3A8A] disabled:opacity-60 text-white transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </form>

                  {inputError && (
                    <p role="alert" className="text-[11px] text-rose-600 px-1">
                      {inputError}
                    </p>
                  )}
                </div>
              </>
            ) : (
              /* Direct Human Team Contact Tab */
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F8FAFC]">
                <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A]">{SUPPORT_CONTACT.title}</h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {SUPPORT_CONTACT.subtitle}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#EFF6FF] border border-blue-200/80 p-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#1E3A8A]">Proje E-posta Adresi</p>
                      <a
                        href={`mailto:${SUPPORT_EMAIL}`}
                        className="text-xs sm:text-sm font-bold text-[#2563EB] hover:text-[#1E3A8A] underline underline-offset-2 break-all"
                      >
                        {SUPPORT_EMAIL}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="E-posta adresini kopyala"
                      className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-blue-200 text-[11px] font-semibold text-[#1E3A8A] hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Kopyalandı</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Kopyala</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <form
                  onSubmit={handleContactSubmit}
                  className="rounded-xl bg-white border border-slate-200 p-4 space-y-3"
                  noValidate
                >
                  <div className="space-y-1">
                    <label
                      htmlFor={topicSelectId}
                      className="block text-xs font-semibold text-[#0F172A]"
                    >
                      Konu Başlığı
                    </label>
                    <select
                      id={topicSelectId}
                      value={contactTopic}
                      onChange={(e) => {
                        setContactTopic(e.target.value);
                        setPreparedMailto(null);
                      }}
                      className="w-full h-9 px-3 rounded-lg border border-slate-300 bg-white text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                    >
                      {SUPPORT_CONTACT.topics.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor={contactMessageId}
                      className="block text-xs font-semibold text-[#0F172A]"
                    >
                      Mesajınız
                    </label>
                    <textarea
                      id={contactMessageId}
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => {
                        setContactMessage(e.target.value);
                        if (contactError) setContactError(null);
                        setPreparedMailto(null);
                      }}
                      maxLength={1000}
                      placeholder="Yaşadığınız sorunu, cihaz bilgilerinizi veya önerinizi kısaca yazın..."
                      className="w-full p-3 rounded-lg border border-slate-300 text-xs text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 resize-none"
                    />
                  </div>

                  {contactError && (
                    <p role="alert" className="text-[11px] text-rose-600">
                      {contactError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="submit"
                      className="flex-1 h-9 px-3 rounded-lg bg-[#2563EB] hover:bg-[#1E3A8A] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>E-posta Taslağı Hazırla</span>
                    </button>
                  </div>

                  {preparedMailto && (
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 space-y-2">
                      <p className="text-[11px] font-semibold text-emerald-900">
                        E-posta taslağınız hazırlandı!
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={preparedMailto}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-semibold transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>E-posta Uygulamasında Aç</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-emerald-300 text-emerald-900 hover:bg-emerald-100 text-[11px] font-semibold transition-colors"
                        >
                          {copiedDraft ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Taslak Kopyalandı</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Taslağı Kopyala</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Canlı desteği gizle' : 'Canlı destek penceresini aç'}
        className="h-11 px-4 rounded-xl bg-[#1E3A8A] hover:bg-[#2563EB] text-white text-sm font-semibold shadow-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
      >
        {isOpen ? (
          <>
            <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Desteği Kapat</span>
          </>
        ) : (
          <>
            <Headphones className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Canlı Destek</span>
          </>
        )}
      </motion.button>
    </div>
  );
}
