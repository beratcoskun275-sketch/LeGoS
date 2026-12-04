import { motion } from 'motion/react';
import { DEVELOPMENT_STEPS, TECH_STACK } from '../data/legosData';
import { ProcessFlowDiagram, TechIcon } from './Icons';

export function TechSection() {
  return (
    <section
      id="nasil-gelistirildi"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-[#EFF6FF]/65 border-t border-slate-200/70"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-10"
        >
          <p className="text-sm font-semibold text-[#2563EB] mb-2">
            Yöntem, Altyapı ve Geliştirme Süreci
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] [text-wrap:balance]">
            Kullanılan Teknolojiler ve Mimari Altyapı
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            LeGoS, açık kaynak oyun motoru mimarisini bulut dağıtımı ve modern web teknolojileriyle
            birleştirir.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {TECH_STACK.map((tech, idx) => (
            <motion.article
              key={tech.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="rounded-2xl bg-white border border-slate-200/90 p-6 transition-shadow duration-200 hover:border-blue-200 hover:shadow-sm"
            >
              <TechIcon id={tech.id} />
              <p className="mt-4 text-xs font-medium text-[#2563EB]">{tech.role}</p>
              <h3 className="mt-1 text-lg font-bold text-[#0F172A]">{tech.title}</h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{tech.description}</p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pt-12 border-t border-blue-200/70 space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#2563EB]">Geliştirme Süreci</p>
              <h3 className="mt-1 text-xl sm:text-2xl font-bold text-[#0F172A]">
                Analizden Çoklu Platform Dağıtıma
              </h3>
            </div>
            <p className="text-sm text-slate-600">Yazılım geliştirme ve materyal tasarım modeli</p>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="min-w-[640px]">
              <ProcessFlowDiagram />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DEVELOPMENT_STEPS.map((step) => (
              <div
                key={step.id}
                className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-sm font-bold text-[#2563EB] tabular-nums">
                    {step.step}.
                  </span>
                  <h4 className="text-lg font-bold text-[#0F172A]">{step.title}</h4>
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {step.description}
                </p>
                <p className="mt-3 pt-3 border-t border-slate-100 text-xs font-medium text-slate-500">
                  Çıktı: {step.deliverable}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
