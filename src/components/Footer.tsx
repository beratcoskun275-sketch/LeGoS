import { KEYWORDS, NAV_ITEMS, SUPPORT_EMAIL, WEB_PLAY_URL } from '../data/legosData';
import { BrandLogo } from './Icons';

export function Footer() {
  return (
    <footer className="bg-[#1E3A8A] text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-14 sm:pb-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/15">
          <div className="flex items-center gap-3">
            <BrandLogo className="w-8 h-8 shrink-0" />
            <div>
              <p className="text-lg font-bold tracking-tight">Legos İndirme</p>
              <p className="text-xs text-blue-200">
                LeGoS — Türkçe Kazanımları İçin Etkileşimli Oyunlaştırma Materyali
              </p>
            </div>
          </div>

          <nav
            aria-label="Alt menü bağlantıları"
            className="flex flex-wrap items-center gap-6 text-sm text-blue-100"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <a
              href={WEB_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-blue-200 transition-colors whitespace-nowrap"
            >
              Web&apos;de Oyna
            </a>
          </nav>
        </div>

        <div className="pt-8 space-y-4">
          <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
            <span className="font-semibold text-white mr-2">Anahtar Kelimeler:</span>
            {KEYWORDS.map((kw, idx) => (
              <span key={kw}>
                {kw}
                {idx < KEYWORDS.length - 1 && (
                  <span aria-hidden="true" className="mx-2 text-blue-300/60">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-blue-200/90">
            <p>
              © 2026 LeGoS · TÜBİTAK 2204-B Ortaokul Öğrencileri Araştırma Projeleri Yarışması
              kapsamında hazırlanmıştır.
            </p>
            <p>
              Doğrudan İletişim:{' '}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-semibold text-white underline underline-offset-2 hover:text-blue-100"
              >
                {SUPPORT_EMAIL}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
