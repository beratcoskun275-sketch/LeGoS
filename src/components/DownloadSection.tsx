import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  Globe,
  ShieldAlert,
} from 'lucide-react';
import {
  DOWNLOAD_PACKAGES,
  WEB_PLAY_NOTICE,
  type DownloadPackage,
  type PlatformId,
} from '../data/legosData';
import { detectPlatform } from '../utils/legosHelpers';
import { PlatformIcon } from './Icons';

export function DownloadSection() {
  const [detectedPlatform, setDetectedPlatform] = useState<PlatformId>('windows');
  const [selectedDownload, setSelectedDownload] = useState<DownloadPackage | null>(null);
  const [openGuideId, setOpenGuideId] = useState<PlatformId | null>(null);

  useEffect(() => {
    if (typeof navigator !== 'undefined') {
      setDetectedPlatform(detectPlatform(navigator.userAgent));
    }
  }, []);

  const toggleGuide = (id: PlatformId) => {
    setOpenGuideId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="indir" className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-10 sm:mb-12"
        >
          <p className="text-sm font-semibold text-[#2563EB] mb-2">İndirme Merkezi</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] [text-wrap:balance]">
            Cihazınıza Uygun LeGoS Sürümünü Tek Tıkla İndirin
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Güncel LeGoS-1 kurulum paketleri Dropbox bulut altyapısı üzerinden doğrudan ve ücretsiz
            olarak sunulmaktadır.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DOWNLOAD_PACKAGES.map((pkg, idx) => {
            const isRecommended = pkg.id === detectedPlatform;
            const isGuideOpen = openGuideId === pkg.id;
            return (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className={`group flex flex-col justify-between rounded-2xl p-6 sm:p-7 bg-white transition-shadow duration-200 hover:shadow-md ${
                  isRecommended
                    ? 'border border-[#2563EB]/45 shadow-sm'
                    : 'border border-slate-200/90'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <PlatformIcon platform={pkg.id} className="w-11 h-11 shrink-0" />
                    <span className="font-mono text-xs font-semibold text-[#1E3A8A] tabular-nums pt-1">
                      {pkg.extension}
                    </span>
                  </div>

                  <div className="min-h-[1.25rem] mb-1">
                    {isRecommended ? (
                      <p className="text-xs font-semibold text-[#2563EB]">
                        Cihazınız için önerilen sürüm
                      </p>
                    ) : (
                      <p className="text-xs font-medium text-slate-500">Doğrudan paket indirme</p>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-[#0F172A] tracking-tight">{pkg.title}</h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {pkg.description}
                  </p>
                  <p className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-500">
                    {pkg.compatibilityNote}
                  </p>

                  <div className="mt-3">
                    <button
                      type="button"
                      aria-expanded={isGuideOpen}
                      onClick={() => toggleGuide(pkg.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#2563EB] py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
                    >
                      <span>Kurulum adımları</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isGuideOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isGuideOpen && (
                        <motion.ol
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden mt-2 space-y-1.5 text-xs text-slate-600 list-decimal list-inside"
                        >
                          {pkg.installSteps.map((step) => (
                            <li key={step} className="leading-relaxed">
                              {step}
                            </li>
                          ))}
                        </motion.ol>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-6">
                  <motion.a
                    whileTap={{ scale: 0.98 }}
                    href={pkg.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={pkg.fileName}
                    onClick={() => setSelectedDownload(pkg)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 ${
                      isRecommended
                        ? 'bg-[#2563EB] hover:bg-[#1E3A8A] text-white'
                        : 'bg-[#EFF6FF] hover:bg-[#2563EB] text-[#1E3A8A] hover:text-white'
                    }`}
                  >
                    <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{pkg.buttonLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-75 shrink-0" aria-hidden="true" />
                  </motion.a>
                </div>
              </motion.article>
            );
          })}
        </div>

        <AnimatePresence>
          {selectedDownload && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-[#EFF6FF] border border-blue-200 px-5 py-3.5 text-sm text-[#1E3A8A]"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#2563EB] shrink-0" aria-hidden="true" />
                <span>
                  <strong>{selectedDownload.title}</strong> ({selectedDownload.fileName}) indirme
                  bağlantısı açıldı. İndirme başlamazsa{' '}
                  <a
                    href={selectedDownload.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-semibold hover:text-[#2563EB]"
                  >
                    buraya tıklayın
                  </a>
                  .
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDownload(null)}
                className="text-xs font-semibold text-slate-600 hover:text-[#0F172A] self-end sm:self-center whitespace-nowrap"
              >
                Kapat
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sincere Web-Play Note Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 rounded-2xl bg-[#EFF6FF]/75 border border-blue-200/90 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-10 h-10 rounded-xl bg-white border border-blue-200 flex items-center justify-center shrink-0 text-[#2563EB]">
              <ShieldAlert className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base sm:text-lg font-bold text-[#1E3A8A]">
                {WEB_PLAY_NOTICE.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                {WEB_PLAY_NOTICE.body}
              </p>
              <p className="text-xs font-mono text-slate-500 pt-0.5">
                Tarayıcı adresi: {WEB_PLAY_NOTICE.displayUrl}
              </p>
            </div>
          </div>

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            href={WEB_PLAY_NOTICE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{WEB_PLAY_NOTICE.ctaLabel}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" aria-hidden="true" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
