import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import {
  HERO_CONTENT,
  PROJECT_SUMMARY_TABS,
  SAMPLE_QUESTIONS,
  type ProjectSummaryTab,
} from '../data/legosData';
import { MaarifDiagram } from './Icons';

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<ProjectSummaryTab['id']>('overview');
  const [rightMode, setRightMode] = useState<'diagram' | 'quiz'>('diagram');
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentTab =
    PROJECT_SUMMARY_TABS.find((t) => t.id === activeTab) ?? PROJECT_SUMMARY_TABS[0];
  const currentQuestion = SAMPLE_QUESTIONS[questionIdx];

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setQuestionIdx((prev) => (prev + 1) % SAMPLE_QUESTIONS.length);
  };

  return (
    <section
      id="proje-hakkinda"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-[#EFF6FF]/65 border-y border-slate-200/70"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <p className="text-sm font-semibold text-[#2563EB]">
                Proje Özeti ve Amacı · TÜBİTAK 2204-B
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] leading-snug [text-wrap:balance]">
                {HERO_CONTENT.projectName}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Proje özeti bölümleri"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-blue-100 rounded-xl"
            >
              {PROJECT_SUMMARY_TABS.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-2 text-xs sm:text-[13px] font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isActive
                        ? 'bg-[#2563EB] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#1E3A8A] hover:bg-[#EFF6FF]/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <h3 className="text-lg sm:text-xl font-bold text-[#1E3A8A]">
                  {currentTab.title}
                </h3>
                {currentTab.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base sm:text-[16.5px] leading-[1.75] text-slate-700"
                  >
                    {paragraph}
                  </p>
                ))}
                <ul className="pt-2 space-y-2">
                  {currentTab.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#2563EB] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-blue-200/70">
              <div>
                <dt className="text-xs font-medium text-slate-500">Hedef Kitle</dt>
                <dd className="mt-1 text-base font-bold text-[#1E3A8A]">5, 6, 7 ve 8. Sınıflar</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Pedagojik Temel</dt>
                <dd className="mt-1 text-base font-bold text-[#1E3A8A]">Maarif Modeli</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Üretim Yöntemi</dt>
                <dd className="mt-1 text-base font-bold text-[#1E3A8A]">Materyal Tasarımı</dd>
              </div>
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-5">
              <div
                role="tablist"
                aria-label="Görsel veya etkileşimli örnek soru"
                className="grid grid-cols-2 gap-1 p-1 bg-[#EFF6FF] rounded-xl"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={rightMode === 'diagram'}
                  onClick={() => setRightMode('diagram')}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    rightMode === 'diagram'
                      ? 'bg-white text-[#1E3A8A] shadow-sm'
                      : 'text-slate-600 hover:text-[#1E3A8A]'
                  }`}
                >
                  Yaklaşım Diyagramı
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={rightMode === 'quiz'}
                  onClick={() => setRightMode('quiz')}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    rightMode === 'quiz'
                      ? 'bg-white text-[#1E3A8A] shadow-sm'
                      : 'text-slate-600 hover:text-[#1E3A8A]'
                  }`}
                >
                  Oyundan Örnek Soru
                </button>
              </div>

              <AnimatePresence mode="wait">
                {rightMode === 'diagram' ? (
                  <motion.div
                    key="diagram"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <MaarifDiagram />
                  </motion.div>
                ) : (
                  <motion.div
                    key={`quiz-${currentQuestion.id}`}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-semibold text-[#2563EB]">
                        {currentQuestion.module} · {currentQuestion.grade}
                      </span>
                      <span className="font-mono tabular-nums">
                        {questionIdx + 1}/{SAMPLE_QUESTIONS.length}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base font-semibold text-[#0F172A] leading-snug">
                      {currentQuestion.prompt}
                    </p>

                    <div className="space-y-2">
                      {currentQuestion.options.map((opt, idx) => {
                        const isPicked = selectedOption === idx;
                        const isCorrect = idx === currentQuestion.correctIndex;
                        const showResult = selectedOption !== null;
                        let style =
                          'bg-[#F8FAFC] border-slate-200 text-slate-700 hover:border-[#2563EB] hover:bg-[#EFF6FF]/60';
                        if (showResult) {
                          if (isCorrect) {
                            style = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-medium';
                          } else if (isPicked) {
                            style = 'bg-rose-50 border-rose-300 text-rose-900';
                          } else {
                            style = 'bg-slate-50 border-slate-200 text-slate-400';
                          }
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setSelectedOption(idx)}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${style}`}
                          >
                            <span>{opt}</span>
                            {showResult && isCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                            {showResult && isPicked && !isCorrect && (
                              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {selectedOption !== null && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-xl bg-[#EFF6FF] border border-blue-200 p-3.5 text-xs text-[#1E3A8A] space-y-2"
                      >
                        <p className="leading-relaxed">{currentQuestion.explanation}</p>
                        <button
                          type="button"
                          onClick={handleNextQuestion}
                          className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] hover:text-[#1E3A8A]"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Sonraki Örnek Soru</span>
                        </button>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
