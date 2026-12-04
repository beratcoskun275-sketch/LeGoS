import type { PlatformId, TechItem } from '../data/legosData';

export function BrandLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="9" fill="#1E3A8A" />
      <path
        d="M9 11.5C9 10.3954 9.89543 9.5 11 9.5H17.5V26.5H11C9.89543 26.5 9 25.6046 9 24.5V11.5Z"
        fill="#EFF6FF"
      />
      <path
        d="M18.5 9.5H25C26.1046 9.5 27 10.3954 27 11.5V24.5C27 25.6046 26.1046 26.5 25 26.5H18.5V9.5Z"
        fill="#93C5FD"
      />
      <rect x="13" y="13" width="10" height="10" rx="2.5" fill="#2563EB" />
      <path d="M16.5 15.6L20.8 18L16.5 20.4V15.6Z" fill="#FFFFFF" />
    </svg>
  );
}

export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 560 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto max-w-[540px] mx-auto select-none"
      role="img"
      aria-label="LeGoS çoklu platform Türkçe oyunlaştırma materyali vektörel çizimi"
    >
      <defs>
        <linearGradient id="heroCardGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EFF6FF" />
        </linearGradient>
        <linearGradient id="heroBlueGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="heroSoftBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      <rect x="28" y="24" width="504" height="392" rx="24" fill="url(#heroSoftBg)" />

      <g stroke="#BFDBFE" strokeWidth="1" strokeDasharray="4 4" opacity="0.7">
        <line x1="28" y1="120" x2="532" y2="120" />
        <line x1="28" y1="220" x2="532" y2="220" />
        <line x1="28" y1="320" x2="532" y2="320" />
        <line x1="160" y1="24" x2="160" y2="416" />
        <line x1="300" y1="24" x2="300" y2="416" />
        <line x1="440" y1="24" x2="440" y2="416" />
      </g>

      <g>
        <rect
          x="64"
          y="58"
          width="368"
          height="248"
          rx="16"
          fill="url(#heroCardGrad)"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <path
          d="M64 74C64 65.1634 71.1634 58 80 58H416C424.837 58 432 65.1634 432 74V92H64V74Z"
          fill="#1E3A8A"
        />
        <circle cx="84" cy="75" r="4" fill="#93C5FD" />
        <circle cx="98" cy="75" r="4" fill="#60A5FA" />
        <circle cx="112" cy="75" r="4" fill="#3B82F6" />
        <rect x="196" y="70" width="104" height="10" rx="5" fill="#EFF6FF" fillOpacity="0.25" />

        <rect
          x="86"
          y="112"
          width="324"
          height="72"
          rx="10"
          fill="#FFFFFF"
          stroke="#DBEAFE"
          strokeWidth="1.5"
        />
        <rect x="102" y="126" width="76" height="8" rx="4" fill="#2563EB" fillOpacity="0.2" />
        <rect x="102" y="142" width="256" height="10" rx="5" fill="#1E3A8A" fillOpacity="0.85" />
        <rect x="102" y="160" width="194" height="8" rx="4" fill="#64748B" fillOpacity="0.45" />

        <rect
          x="86"
          y="198"
          width="154"
          height="40"
          rx="8"
          fill="#EFF6FF"
          stroke="#93C5FD"
          strokeWidth="1.5"
        />
        <circle cx="106" cy="218" r="8" fill="#2563EB" />
        <rect x="122" y="214" width="94" height="8" rx="4" fill="#1E3A8A" fillOpacity="0.7" />

        <rect x="256" y="198" width="154" height="40" rx="8" fill="url(#heroBlueGrad)" />
        <circle cx="276" cy="218" r="8" fill="#FFFFFF" fillOpacity="0.25" />
        <path
          d="M273 218L275.5 220.5L280 215.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="292" y="214" width="96" height="8" rx="4" fill="#FFFFFF" />

        <rect
          x="86"
          y="248"
          width="154"
          height="40"
          rx="8"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />
        <circle cx="106" cy="268" r="8" fill="#CBD5E1" />
        <rect x="122" y="264" width="84" height="8" rx="4" fill="#64748B" fillOpacity="0.5" />

        <rect
          x="256"
          y="248"
          width="154"
          height="40"
          rx="8"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />
        <circle cx="276" cy="268" r="8" fill="#CBD5E1" />
        <rect x="292" y="264" width="92" height="8" rx="4" fill="#64748B" fillOpacity="0.5" />
      </g>

      <g className="hero-float-slow">
        <rect
          x="376"
          y="148"
          width="136"
          height="236"
          rx="20"
          fill="#FFFFFF"
          stroke="#1E3A8A"
          strokeWidth="2.5"
        />
        <rect x="424" y="159" width="40" height="4" rx="2" fill="#CBD5E1" />
        <rect x="390" y="176" width="108" height="72" rx="10" fill="url(#heroBlueGrad)" />
        <path
          d="M412 206C412 202.686 414.686 200 418 200H442V226H418C414.686 226 412 223.314 412 220V206Z"
          fill="#EFF6FF"
        />
        <path
          d="M446 200H470C473.314 200 476 202.686 476 206V220C476 223.314 473.314 226 470 226H446V200Z"
          fill="#93C5FD"
        />
        <rect
          x="390"
          y="262"
          width="108"
          height="22"
          rx="6"
          fill="#EFF6FF"
          stroke="#BFDBFE"
          strokeWidth="1"
        />
        <rect x="400" y="270" width="68" height="6" rx="3" fill="#2563EB" />
        <rect
          x="390"
          y="294"
          width="108"
          height="22"
          rx="6"
          fill="#F8FAFC"
          stroke="#E2E8F0"
          strokeWidth="1"
        />
        <rect x="400" y="302" width="76" height="6" rx="3" fill="#64748B" fillOpacity="0.6" />
        <rect
          x="390"
          y="326"
          width="108"
          height="22"
          rx="6"
          fill="#F8FAFC"
          stroke="#E2E8F0"
          strokeWidth="1"
        />
        <rect x="400" y="334" width="56" height="6" rx="3" fill="#64748B" fillOpacity="0.6" />
        <rect x="426" y="368" width="36" height="4" rx="2" fill="#CBD5E1" />
      </g>

      <g className="hero-float-reverse">
        <rect
          x="44"
          y="272"
          width="196"
          height="112"
          rx="16"
          fill="#FFFFFF"
          stroke="#93C5FD"
          strokeWidth="1.5"
        />
        <path
          d="M68 302C68 298.686 70.6863 296 74 296H112V354H74C70.6863 354 68 351.314 68 348V302Z"
          fill="#EFF6FF"
          stroke="#2563EB"
          strokeWidth="1.5"
        />
        <path
          d="M112 296H150C153.314 296 156 298.686 156 302V348C156 351.314 153.314 354 150 354H112V296Z"
          fill="#DBEAFE"
          stroke="#2563EB"
          strokeWidth="1.5"
        />
        <line x1="80" y1="312" x2="102" y2="312" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="80" y1="324" x2="100" y2="324" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="80" y1="336" x2="96" y2="336" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="122" y1="312" x2="144" y2="312" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="122" y1="324" x2="142" y2="324" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="122" y1="336" x2="138" y2="336" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="172" y="302" width="48" height="48" rx="12" fill="#1E3A8A" />
        <path d="M188 318V334M180 326H196" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="207" cy="321" r="3" fill="#93C5FD" />
        <circle cx="207" cy="331" r="3" fill="#60A5FA" />
      </g>

      <path
        className="hero-dash-flow"
        d="M240 330H352C360.837 330 368 322.837 368 314V276"
        stroke="#2563EB"
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <circle cx="240" cy="330" r="4" fill="#2563EB" />
      <circle cx="368" cy="276" r="4" fill="#1E3A8A" />
    </svg>
  );
}

export function PlatformIcon({
  platform,
  className = 'w-10 h-10',
}: {
  platform: PlatformId;
  className?: string;
}) {
  if (platform === 'windows') {
    return (
      <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="10" fill="#EFF6FF" />
        <path d="M11 12.2L19.2 11V19.2H11V12.2Z" fill="#2563EB" />
        <path d="M20.5 10.8L29 9.5V19.2H20.5V10.8Z" fill="#1E3A8A" />
        <path d="M11 20.5H19.2V28.8L11 27.6V20.5Z" fill="#1E3A8A" />
        <path d="M20.5 20.5H29V30.5L20.5 29.1V20.5Z" fill="#2563EB" />
      </svg>
    );
  }
  if (platform === 'linux') {
    return (
      <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="10" fill="#EFF6FF" />
        <rect x="9" y="11" width="22" height="18" rx="4" stroke="#1E3A8A" strokeWidth="2" fill="#FFFFFF" />
        <path d="M14 17.5L17.5 20L14 22.5" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="20" y1="22.5" x2="25.5" y2="22.5" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#EFF6FF" />
      <rect x="13" y="9" width="14" height="22" rx="3.5" stroke="#1E3A8A" strokeWidth="2" fill="#FFFFFF" />
      <rect x="16" y="13" width="8" height="11" rx="1.5" fill="#DBEAFE" />
      <circle cx="20" cy="27.2" r="1.3" fill="#2563EB" />
    </svg>
  );
}

export function ModuleIcon({ moduleId }: { moduleId: string }) {
  switch (moduleId) {
    case 'sozcukte-cumlede-anlam':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
          <rect width="36" height="36" rx="9" fill="#EFF6FF" />
          <circle cx="16.5" cy="16.5" r="6" stroke="#2563EB" strokeWidth="2" />
          <path d="M21 21L26 26" stroke="#1E3A8A" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'noktalama-yazim':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
          <rect width="36" height="36" rx="9" fill="#EFF6FF" />
          <path
            d="M13.5 14C13.5 11.7909 15.2909 10 17.5 10C19.7091 10 21.5 11.7909 21.5 14C21.5 15.8 20.1 16.9 18.6 17.8C17.8 18.3 17.5 19 17.5 20V21"
            stroke="#2563EB"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="17.5" cy="25" r="1.5" fill="#1E3A8A" />
        </svg>
      );
    case 'paragraf-anlatim':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
          <rect width="36" height="36" rx="9" fill="#EFF6FF" />
          <line x1="10" y1="12" x2="26" y2="12" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
          <line x1="10" y1="17.5" x2="26" y2="17.5" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
          <line x1="10" y1="23" x2="20" y2="23" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'soz-sanatlari':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
          <rect width="36" height="36" rx="9" fill="#EFF6FF" />
          <path
            d="M24.5 10.5C19 11 14 15.5 12.5 22.5L11 26L14.5 24.5C21.5 23 26 18 24.5 10.5Z"
            stroke="#1E3A8A"
            strokeWidth="1.9"
            strokeLinejoin="round"
            fill="#DBEAFE"
          />
          <path d="M12.5 22.5L21 14" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'atasozleri-deyimler':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
          <rect width="36" height="36" rx="9" fill="#EFF6FF" />
          <path
            d="M11 14C11 12.3431 12.3431 11 14 11H22C23.6569 11 25 12.3431 25 14V25L18 21.5L11 25V14Z"
            stroke="#2563EB"
            strokeWidth="2"
            strokeLinejoin="round"
            fill="#FFFFFF"
          />
          <line x1="14.5" y1="15.5" x2="21.5" y2="15.5" stroke="#1E3A8A" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'fiilde-cati-yapi':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
          <rect width="36" height="36" rx="9" fill="#EFF6FF" />
          <rect x="9" y="13" width="8" height="10" rx="2" fill="#1E3A8A" />
          <rect x="19" y="13" width="8" height="10" rx="2" fill="#2563EB" />
          <path d="M17 18H19" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );
    case 'anlatim-bozukluklari':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
          <rect width="36" height="36" rx="9" fill="#EFF6FF" />
          <path
            d="M11 18L15.5 22.5L25 13"
            stroke="#2563EB"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="18" r="9.5" stroke="#1E3A8A" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9" aria-hidden="true">
          <rect width="36" height="36" rx="9" fill="#EFF6FF" />
          <path d="M10 12.5H17.5V24.5H10V12.5Z" stroke="#1E3A8A" strokeWidth="1.8" fill="#FFFFFF" />
          <path d="M18.5 12.5H26V24.5H18.5V12.5Z" stroke="#2563EB" strokeWidth="1.8" fill="#DBEAFE" />
        </svg>
      );
  }
}

export function TechIcon({ id }: { id: TechItem['id'] }) {
  switch (id) {
    case 'godot':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10" aria-hidden="true">
          <rect width="40" height="40" rx="10" fill="#EFF6FF" />
          <rect x="10" y="12" width="20" height="16" rx="4" stroke="#1E3A8A" strokeWidth="2" fill="#FFFFFF" />
          <circle cx="16" cy="19" r="2" fill="#2563EB" />
          <circle cx="24" cy="19" r="2" fill="#2563EB" />
          <path d="M15 24H25" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10" aria-hidden="true">
          <rect width="40" height="40" rx="10" fill="#EFF6FF" />
          <path
            d="M20 9C20.8 15.2 24.8 19.2 31 20C24.8 20.8 20.8 24.8 20 31C19.2 24.8 15.2 20.8 9 20C15.2 19.2 19.2 15.2 20 9Z"
            fill="#2563EB"
            stroke="#1E3A8A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'dropbox':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10" aria-hidden="true">
          <rect width="40" height="40" rx="10" fill="#EFF6FF" />
          <path d="M14.5 11L20 14.8L14.5 18.6L9 14.8L14.5 11Z" fill="#2563EB" />
          <path d="M25.5 11L31 14.8L25.5 18.6L20 14.8L25.5 11Z" fill="#1E3A8A" />
          <path d="M14.5 18.6L20 22.4L14.5 26.2L9 22.4L14.5 18.6Z" fill="#1E3A8A" />
          <path d="M25.5 18.6L31 22.4L25.5 26.2L20 22.4L25.5 18.6Z" fill="#2563EB" />
          <path d="M14.5 27.6L20 23.8L25.5 27.6L20 31.2L14.5 27.6Z" fill="#60A5FA" />
        </svg>
      );
    case 'netlify':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10" aria-hidden="true">
          <rect width="40" height="40" rx="10" fill="#EFF6FF" />
          <path d="M20 9L31 20L20 31L9 20L20 9Z" stroke="#1E3A8A" strokeWidth="1.8" fill="#FFFFFF" />
          <circle cx="20" cy="20" r="3.5" fill="#2563EB" />
          <line x1="20" y1="10.5" x2="20" y2="16.5" stroke="#2563EB" strokeWidth="1.6" />
          <line x1="20" y1="23.5" x2="20" y2="29.5" stroke="#2563EB" strokeWidth="1.6" />
          <line x1="10.5" y1="20" x2="16.5" y2="20" stroke="#2563EB" strokeWidth="1.6" />
          <line x1="23.5" y1="20" x2="29.5" y2="20" stroke="#2563EB" strokeWidth="1.6" />
        </svg>
      );
  }
}

export function MaarifDiagram() {
  return (
    <svg
      viewBox="0 0 440 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto max-w-[440px] mx-auto"
      role="img"
      aria-label="Türkiye Yüzyılı Maarif Modeli ve LeGoS oyunlaştırma yaklaşımı diyagramı"
    >
      <rect x="8" y="8" width="424" height="264" rx="18" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.2" />
      <circle cx="220" cy="140" r="46" fill="#1E3A8A" />
      <circle cx="220" cy="140" r="38" stroke="#60A5FA" strokeWidth="1.2" strokeDasharray="3 3" />
      <text
        x="220"
        y="137"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="16"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        LeGoS
      </text>
      <text
        x="220"
        y="155"
        textAnchor="middle"
        fill="#BFDBFE"
        fontSize="10.5"
        fontFamily="DM Sans, sans-serif"
      >
        Oyunlaştırma
      </text>
      <line x1="118" y1="68" x2="180" y2="112" stroke="#2563EB" strokeWidth="1.6" strokeDasharray="4 4" />
      <line x1="322" y1="68" x2="260" y2="112" stroke="#2563EB" strokeWidth="1.6" strokeDasharray="4 4" />
      <line x1="220" y1="186" x2="220" y2="206" stroke="#2563EB" strokeWidth="1.6" strokeDasharray="4 4" />
      <rect x="30" y="34" width="154" height="50" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
      <text
        x="107"
        y="56"
        textAnchor="middle"
        fill="#1E3A8A"
        fontSize="12.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Bütüncül Eğitim
      </text>
      <text
        x="107"
        y="72"
        textAnchor="middle"
        fill="#475569"
        fontSize="10.5"
        fontFamily="DM Sans, sans-serif"
      >
        5–8. Sınıf Türkçe Bütünlüğü
      </text>
      <rect x="256" y="34" width="154" height="50" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
      <text
        x="333"
        y="56"
        textAnchor="middle"
        fill="#1E3A8A"
        fontSize="12.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Erdem-Değer-Eylem
      </text>
      <text
        x="333"
        y="72"
        textAnchor="middle"
        fill="#475569"
        fontSize="10.5"
        fontFamily="DM Sans, sans-serif"
      >
        Kültürel ve Edebi Kazanımlar
      </text>
      <rect x="96" y="206" width="248" height="46" rx="10" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.3" />
      <text
        x="220"
        y="227"
        textAnchor="middle"
        fill="#1E3A8A"
        fontSize="12.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Hata Korkusu Olmadan Öğrenme
      </text>
      <text
        x="220"
        y="242"
        textAnchor="middle"
        fill="#475569"
        fontSize="10.5"
        fontFamily="DM Sans, sans-serif"
      >
        Bireysel hızda · Etkileşimli geri bildirim
      </text>
    </svg>
  );
}

export function ProcessFlowDiagram() {
  return (
    <svg
      viewBox="0 0 820 124"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      role="img"
      aria-label="LeGoS yazılım geliştirme ve materyal tasarım akış şeması"
    >
      <rect x="4" y="14" width="232" height="96" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
      <rect x="20" y="30" width="32" height="22" rx="6" fill="#EFF6FF" />
      <text
        x="36"
        y="45"
        textAnchor="middle"
        fill="#2563EB"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        01
      </text>
      <text
        x="62"
        y="45"
        fill="#1E3A8A"
        fontSize="14"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Müfredat Analizi
      </text>
      <text x="20" y="72" fill="#475569" fontSize="11.5" fontFamily="DM Sans, sans-serif">
        5–8. sınıf kazanım taraması
      </text>
      <text x="20" y="90" fill="#475569" fontSize="11.5" fontFamily="DM Sans, sans-serif">
        Kavram yanılgısı haritalama
      </text>

      <path d="M244 62H286" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
      <path d="M280 56L287 62L280 68" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="294" y="14" width="232" height="96" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
      <rect x="310" y="30" width="32" height="22" rx="6" fill="#EFF6FF" />
      <text
        x="326"
        y="45"
        textAnchor="middle"
        fill="#2563EB"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        02
      </text>
      <text
        x="352"
        y="45"
        fill="#1E3A8A"
        fontSize="14"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        UI/UX ve Oyun Tasarımı
      </text>
      <text x="310" y="72" fill="#475569" fontSize="11.5" fontFamily="DM Sans, sans-serif">
        Godot sahne ve akış şemaları
      </text>
      <text x="310" y="90" fill="#475569" fontSize="11.5" fontFamily="DM Sans, sans-serif">
        Gemini destekli soru havuzu
      </text>

      <path d="M534 62H576" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
      <path d="M570 56L577 62L570 68" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="584" y="14" width="232" height="96" rx="14" fill="#1E3A8A" />
      <rect x="600" y="30" width="32" height="22" rx="6" fill="#2563EB" />
      <text
        x="616"
        y="45"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        03
      </text>
      <text
        x="642"
        y="45"
        fill="#FFFFFF"
        fontSize="14"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Çoklu Platform Dağıtım
      </text>
      <text x="600" y="72" fill="#DBEAFE" fontSize="11.5" fontFamily="DM Sans, sans-serif">
        Windows · Pardus/Linux · Android
      </text>
      <text x="600" y="90" fill="#EFF6FF" fontSize="11.5" fontFamily="DM Sans, sans-serif">
        Dropbox &amp; Web (legossweb)
      </text>
    </svg>
  );
}
