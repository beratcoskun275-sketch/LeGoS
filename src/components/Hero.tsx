import { motion } from 'motion/react';
import { ArrowDown, Globe } from 'lucide-react';
import { HERO_CONTENT, WEB_PLAY_URL } from '../data/legosData';
import { HeroIllustration } from './Icons';

const easeCurve = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section
      id="ust"
      className="relative overflow-hidden bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-[#F8FAFC] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-slate-200/70"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: easeCurve }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#2563EB]">
              {HERO_CONTENT.badge}
            </p>

            <h1 className="text-[clamp(2.125rem,3.9vw,3.375rem)] font-extrabold leading-[1.2] tracking-tight text-[#0F172A] [text-wrap:balance]">
              {HERO_CONTENT.heroTitle}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-slate-700 max-w-xl">
              {HERO_CONTENT.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                href="#indir"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1E3A8A] rounded-xl shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <span>Hemen İndir</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </motion.a>

              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                href={WEB_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-semibold text-[#1E3A8A] bg-white hover:bg-[#EFF6FF] border border-blue-200 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <Globe className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                <span>Web&apos;de Oyna</span>
              </motion.a>

              <a
                href="#proje-hakkinda"
                className="inline-flex items-center justify-center px-3 py-3 text-sm font-semibold text-slate-600 hover:text-[#2563EB] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                Proje Özeti
              </a>
            </div>

            <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap sm:items-center gap-y-1.5 sm:gap-x-3.5 text-sm lg:text-[13px] xl:text-sm text-slate-600">
              <span className="whitespace-nowrap">
                <strong className="font-semibold text-[#1E3A8A] tabular-nums">3</strong> Yerel
                Paket (Win · Pardus · APK)
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300">
                /
              </span>
              <span className="whitespace-nowrap">
                <strong className="font-semibold text-[#1E3A8A] tabular-nums">1</strong> Web Sürümü
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300">
                /
              </span>
              <span className="whitespace-nowrap">
                <strong className="font-semibold text-[#1E3A8A] tabular-nums">8</strong> Türkçe
                Modülü
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: easeCurve }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl bg-white/80 backdrop-blur-sm border border-blue-100 p-4 sm:p-6 shadow-sm">
              <HeroIllustration />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
