import React from 'react';

const BODY_PALETTES = {
  White: { body: '#F8F9FC', shade: '#E4E7F0', stroke: '#CFD5E3', highlight: '#FFFFFF' },
  Gray: { body: '#9BA2B0', shade: '#7D8594', stroke: '#687080', highlight: '#B5BCC9' },
  Black: { body: '#272B33', shade: '#191C22', stroke: '#111318', highlight: '#3A404D' },
};

export function ProductIllustration({ productId, color = 'White', size = 'card' }) {
  const palette = BODY_PALETTES[color] || BODY_PALETTES.White;
  const className = size === 'thumb' ? 'product-thumb-svg' : 'product-card-svg';

  switch (productId) {
    case 'wyze-cam-v4':
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          {/* Base & Stand */}
          <ellipse cx="50" cy="86" rx="22" ry="4" fill="#E5E8F0" />
          <path d="M35 84h30l-4-6H39l-4 6z" fill={palette.shade} stroke={palette.stroke} strokeWidth="1.2" />
          <path d="M46 78l-2-10h12l-2 10H46z" fill={palette.shade} stroke={palette.stroke} strokeWidth="1.2" />
          {/* Cube Head */}
          <rect x="27" y="18" width="46" height="48" rx="9" fill={palette.body} stroke={palette.stroke} strokeWidth="1.5" />
          {/* Black Lens Face */}
          <circle cx="50" cy="40" r="16.5" fill="#15181F" />
          <circle cx="50" cy="40" r="12.5" fill="#1E232D" stroke="#2D3340" strokeWidth="1" />
          <circle cx="50" cy="40" r="7.2" fill="#0B0D12" />
          <circle cx="47.5" cy="37.5" r="2.2" fill="#4B5568" opacity="0.7" />
          {/* Spotlight strip */}
          <rect x="42" y="21" width="16" height="2.6" rx="1.3" fill="#D2D7E4" />
        </svg>
      );

    case 'wyze-cam-pan-v3':
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          {/* 360 arrows */}
          <path d="M22 68c-4 2-6 5-6 7.5 0 4.5 15 8 34 8s34-3.5 34-8c0-2.5-2-5.5-6-7.5" stroke="#9AA3B5" strokeWidth="1.2" strokeDasharray="3 2" />
          <path d="M44 83.5l4-2.5-4-2.5" fill="#9AA3B5" />
          {/* Rotating cylindrical base */}
          <rect x="31" y="61" width="38" height="17" rx="5" fill={palette.body} stroke={palette.stroke} strokeWidth="1.4" />
          <line x1="31" y1="68" x2="69" y2="68" stroke={palette.stroke} strokeWidth="1" />
          {/* L-arm */}
          <path d="M44 61V46h12v15" fill={palette.shade} stroke={palette.stroke} strokeWidth="1.2" />
          {/* Tilting head */}
          <rect x="30" y="17" width="40" height="34" rx="7" fill={palette.body} stroke={palette.stroke} strokeWidth="1.5" />
          <rect x="36" y="22" width="28" height="24" rx="5" fill="#161920" />
          <circle cx="50" cy="34" r="7.5" fill="#0A0C10" stroke="#2D3442" strokeWidth="1.2" />
          <circle cx="48" cy="32" r="2" fill="#5A6478" opacity="0.75" />
          {/* Tilt arc */}
          <path d="M23 22c-3 5-3 15 0 21" stroke="#9AA3B5" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'wyze-cam-floodlight-v2':
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          {/* Center junction */}
          <circle cx="50" cy="40" r="14" fill={palette.shade} stroke={palette.stroke} strokeWidth="1.3" />
          {/* Left LED Panel */}
          <path d="M12 24l26-6 6 22-26 6-6-22z" fill={palette.body} stroke={palette.stroke} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M16 26l19-4.5 4.2 15.5-19 4.5-4.2-15.5z" fill="#FAFCFF" stroke="#DCE2EE" strokeWidth="1" />
          {/* Right LED Panel */}
          <path d="M88 24l-26-6-6 22 26 6 6-22z" fill={palette.body} stroke={palette.stroke} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M84 26l-19-4.5-4.2 15.5 19 4.5 4.2-15.5z" fill="#FAFCFF" stroke="#DCE2EE" strokeWidth="1" />
          {/* Center Camera */}
          <rect x="38" y="42" width="24" height="28" rx="5" fill={palette.body} stroke={palette.stroke} strokeWidth="1.5" />
          <rect x="42" y="47" width="16" height="16" rx="3.5" fill="#171A21" />
          <circle cx="50" cy="55" r="4.5" fill="#0B0D11" stroke="#303645" strokeWidth="1" />
          <circle cx="48.8" cy="53.8" r="1.3" fill="#5E687B" />
          {/* PIR Dome */}
          <path d="M43 72h14a7 7 0 0 1-14 0z" fill="#E6EAF2" stroke={palette.stroke} strokeWidth="1.2" />
        </svg>
      );

    case 'wyze-duo-cam-doorbell':
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          {/* Doorbell body */}
          <rect x="24" y="12" width="28" height="72" rx="6" fill="#20242C" stroke="#121419" strokeWidth="1.5" />
          {/* Top camera */}
          <circle cx="38" cy="27" r="7" fill="#0F1116" stroke="#363D4A" strokeWidth="1.2" />
          <circle cx="38" cy="27" r="3" fill="#242B38" />
          {/* Bottom package camera */}
          <circle cx="38" cy="46" r="5" fill="#0F1116" stroke="#363D4A" strokeWidth="1" />
          {/* Illuminated ring button */}
          <circle cx="38" cy="68" r="7.5" fill="#171A20" stroke="#5A45EE" strokeWidth="1.8" />
          <circle cx="38" cy="68" r="2.2" fill="#FFFFFF" />
          {/* Wi-Fi Chime beside doorbell */}
          <rect x="57" y="44" width="22" height="38" rx="4" fill="#272B34" stroke="#15181E" strokeWidth="1.4" />
          <circle cx="68" cy="56" r="3" fill="#3B4252" />
          <line x1="62" y1="68" x2="74" y2="68" stroke="#3E4554" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="62" y1="73" x2="74" y2="73" stroke="#3E4554" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'wyze-battery-cam-pro':
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          {/* Wall mount arm */}
          <path d="M62 42h13c3 0 5 2 5 5v8c0 3-2 5-5 5H62" fill={palette.shade} stroke={palette.stroke} strokeWidth="1.3" />
          <rect x="74" y="34" width="6" height="32" rx="3" fill={palette.body} stroke={palette.stroke} strokeWidth="1.3" />
          {/* Main camera housing */}
          <rect x="26" y="20" width="38" height="58" rx="9" fill={palette.body} stroke={palette.stroke} strokeWidth="1.5" />
          {/* Front black face */}
          <rect x="31" y="26" width="28" height="44" rx="6" fill="#161920" />
          <circle cx="45" cy="42" r="8.5" fill="#0A0C10" stroke="#2F3645" strokeWidth="1.2" />
          <circle cx="43" cy="40" r="2.2" fill="#5A6478" opacity="0.7" />
          {/* Spotlight */}
          <rect x="38" y="30" width="14" height="3" rx="1.5" fill="#DCE2EE" />
          {/* Status LED */}
          <circle cx="45" cy="59" r="2" fill="#4A2EDA" />
        </svg>
      );

    case 'wyze-sense-motion':
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <rect x="24" y="24" width="52" height="52" rx="10" fill="#F8F9FC" stroke="#CFD5E3" strokeWidth="1.6" />
          <circle cx="50" cy="50" r="15" fill="#EEF1F7" stroke="#D5DCE8" strokeWidth="1.2" />
          <circle cx="50" cy="50" r="8" fill="#E3E7F0" />
        </svg>
      );

    case 'wyze-sense-hub':
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          {/* Antennas */}
          <path d="M34 48L24 22" stroke="#CFD5E3" strokeWidth="4" strokeLinecap="round" />
          <path d="M66 48L76 22" stroke="#CFD5E3" strokeWidth="4" strokeLinecap="round" />
          {/* Hub body */}
          <rect x="20" y="48" width="60" height="24" rx="6" fill="#F8F9FC" stroke="#CFD5E3" strokeWidth="1.6" />
          <rect x="25" y="64" width="50" height="4" rx="2" fill="#E4E7F0" />
          <circle cx="42" cy="57" r="2" fill="#4A2EDA" />
          <circle cx="50" cy="57" r="2" fill="#9AA3B5" />
          <circle cx="58" cy="57" r="2" fill="#9AA3B5" />
        </svg>
      );

    case 'wyze-sense-entry':
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <rect x="28" y="24" width="24" height="52" rx="6" fill="#F8F9FC" stroke="#CFD5E3" strokeWidth="1.6" />
          <rect x="58" y="34" width="14" height="36" rx="5" fill="#F2F4F9" stroke="#CFD5E3" strokeWidth="1.5" />
          <circle cx="40" cy="36" r="2" fill="#4A2EDA" />
        </svg>
      );

    case 'wyze-sense-leak':
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <circle cx="50" cy="50" r="26" fill="#F8F9FC" stroke="#CFD5E3" strokeWidth="1.6" />
          <path d="M50 32c6 8 11 14 11 20a11 11 0 1 1-22 0c0-6 5-12 11-20z" fill="#EEF4FF" stroke="#4A2EDA" strokeWidth="1.5" />
        </svg>
      );

    case 'wyze-microsd-256':
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path d="M30 18h36l8 8v54a4 4 0 0 1-4 4H30a4 4 0 0 1-4-4V22a4 4 0 0 1 4-4z" fill="#1F232B" stroke="#111318" strokeWidth="1.5" />
          <rect x="33" y="27" width="34" height="22" rx="2" fill="#4A2EDA" />
          <text x="50" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="700" fontFamily="Inter, sans-serif">
            WYZE
          </text>
          <text x="50" y="46" textAnchor="middle" fill="#E0DBFF" fontSize="6.5" fontWeight="600" fontFamily="Inter, sans-serif">
            256GB
          </text>
          <rect x="33" y="57" width="34" height="18" rx="2" fill="#2E333F" />
        </svg>
      );

    case 'wyze-sense-keypad':
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <rect x="28" y="16" width="44" height="68" rx="7" fill="#F8F9FC" stroke="#CFD5E3" strokeWidth="1.6" />
          <rect x="36" y="25" width="8" height="7" rx="1.5" fill="#DCE1EE" />
          <rect x="46" y="25" width="8" height="7" rx="1.5" fill="#DCE1EE" />
          <rect x="56" y="25" width="8" height="7" rx="1.5" fill="#DCE1EE" />
          <rect x="36" y="36" width="8" height="7" rx="1.5" fill="#DCE1EE" />
          <rect x="46" y="36" width="8" height="7" rx="1.5" fill="#DCE1EE" />
          <rect x="56" y="36" width="8" height="7" rx="1.5" fill="#DCE1EE" />
          <rect x="36" y="47" width="8" height="7" rx="1.5" fill="#DCE1EE" />
          <rect x="46" y="47" width="8" height="7" rx="1.5" fill="#DCE1EE" />
          <rect x="56" y="47" width="8" height="7" rx="1.5" fill="#DCE1EE" />
          <rect x="36" y="62" width="28" height="10" rx="3" fill="#4A2EDA" />
        </svg>
      );

    case 'wyze-chime':
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <rect x="30" y="22" width="40" height="56" rx="8" fill="#F8F9FC" stroke="#CFD5E3" strokeWidth="1.6" />
          <circle cx="50" cy="40" r="6" fill="#EEF4FF" stroke="#4A2EDA" strokeWidth="1.5" />
          <line x1="40" y1="56" x2="60" y2="56" stroke="#D5DCE8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="40" y1="63" x2="60" y2="63" stroke="#D5DCE8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path d="M50 16l26 10v20c0 16-11 29-26 36-15-7-26-20-26-36V26l26-10z" fill="#EEF4FF" stroke="#4A2EDA" strokeWidth="2.5" />
          <path d="M39 50l7 7 15-16" stroke="#4A2EDA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

