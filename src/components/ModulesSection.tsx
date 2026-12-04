import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import {
  CURRICULUM_MODULES,
  MODULE_CATEGORIES,
  type ModuleCategory,
} from '../data/legosData';
import { countModulesByCategory, filterModules } from '../utils/legosHelpers';
import { ModuleIcon } from './Icons';

export function ModulesSection() {
  const [selectedCategory, setSelectedCategory] = useState<ModuleCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const counts = useMemo(() => countModulesByCategory(CURRICULUM_MODULES), []);
  const visibleModules = useMemo(
    () => filterModules(CURRICULUM_MODULES, selectedCategory),
    [selectedCategory]
  );

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="kazanimlar" className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#2563EB] mb-2">
              Kapsanan Konular ve Kazanımlar
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] [text-wrap:balance]">
              Maarif Modeli Türkçe Programına Uygun 8 Temel Modül
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Kazanım kategorisi filtresi"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFF6FF] border border-blue-100 rounded-xl self-start xl:self-auto shrink-0"
          >
            {MODULE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-2 text-xs sm:text-[13px] font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    active
                      ? 'bg-white text-[#1E3A8A] shadow-sm'
                      : 'text-slate-600 hover:text-[#1E3A8A]'
                  }`}
                >
                  {cat.label}{' '}
                  <span className="font-mono text-xs tabular-nums opacity-75">
                    ({counts[cat.id]})
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {visibleModules.map((mod) => {
              const isExpanded = expandedId === mod.id;
              return (
                <motion.article
                  layout
                  key={mod.id}
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -3 }}
                  className="flex flex-col justify-between rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 transition-shadow duration-200 hover:border-blue-200 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <ModuleIcon moduleId={mod.id} />
                      <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                        {mod.number}
                      </span>
                    </div>

                    <p className="text-xs font-medium text-slate-500 mb-1.5">
                      {mod.categoryLabel} · {mod.grades}
                    </p>
                    <h3 className="text-base sm:text-[17px] font-bold text-[#0F172A] leading-snug">
                      {mod.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{mod.summary}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpand(mod.id)}
                      className="w-full flex items-center justify-between gap-2 text-xs font-semibold text-[#2563EB] hover:text-[#1E3A8A] py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
                    >
                      <span>Oyun içi örnek odak</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.18 }}
                          className="overflow-hidden mt-2 text-xs text-slate-700 leading-relaxed"
                        >
                          {mod.exampleTopic}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
