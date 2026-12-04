import React from 'react';

export function CameraStepIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <circle cx="12" cy="11" r="3.5" />
      <circle cx="12" cy="11" r="1.2" fill="currentColor" stroke="none" />
      <path d="M8 20v-1.5M16 20v-1.5" />
    </svg>
  );
}

export function PlanStepIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
      <path d="M9.5 12l1.8 1.8 3.4-3.6" />
    </svg>
  );
}

export function SensorStepIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="2.5" />
      <path d="M7.5 18.5c0-2.5 2-4.2 4.5-4.2s4.5 1.7 4.5 4.2" />
      <path d="M4.5 9.5a8 8 0 0 1 2.2-3.5M19.5 9.5a8 8 0 0 0-2.2-3.5" />
    </svg>
  );
}

export function ProtectionStepIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10.5L12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5z" />
      <path d="M12 10v5M9.5 12.5h5" />
    </svg>
  );
}

export function SwatchIcon({ color }) {
  const fillMap = {
    White: '#F7F8FA',
    Gray: '#8E95A2',
    Black: '#1E2229',
  };
  const fill = fillMap[color] || '#E5E7EB';
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="12" height="12" rx="2.5" fill={fill} stroke="#9CA3AF" strokeWidth="1" />
      <circle cx="8" cy="8" r="2.6" fill={color === 'Black' ? '#0B0D11' : '#1F242D'} />
    </svg>
  );
}

export function PlanMiniBadge() {
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="13" fill="#FFFFFF" stroke="#E0E4F0" strokeWidth="1" />
      <path
        d="M14 6.5l5.5 2.2v4.3c0 3.6-2.3 6.6-5.5 8-3.2-1.4-5.5-4.4-5.5-8V8.7L14 6.5z"
        fill="#EEF4FF"
        stroke="#4A2EDA"
        strokeWidth="1.4"
      />
      <path d="M11.8 13.8l1.6 1.6 3-3.2" stroke="#4A2EDA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ShippingTruckIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="0.5" y="0.5" width="27" height="27" rx="6" fill="#E6F7F0" stroke="#C8EEDF" />
      <path
        d="M6.5 10h9v7.5h-9V10zm9 2.2h3.3l2.2 2.4v2.9h-5.5v-5.3z"
        stroke="#10A37F"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="9.8" cy="18.2" r="1.4" fill="#10A37F" />
      <circle cx="18.2" cy="18.2" r="1.4" fill="#10A37F" />
    </svg>
  );
}

export function GuaranteeSeal() {
  return (
    <svg className="guarantee-seal" viewBox="0 0 96 96" fill="none" aria-label="100% Wyze satisfaction guarantee">
      <path
        d="M48 4l7.2 5.4 8.8-1.4 4.1 7.9 8.6 2.4.5 8.9 6.6 6-3.3 8.3 3.3 8.3-6.6 6-.5 8.9-8.6 2.4-4.1 7.9-8.8-1.4L48 92l-7.2-5.4-8.8 1.4-4.1-7.9-8.6-2.4-.5-8.9-6.6-6 3.3-8.3-3.3-8.3 6.6-6 .5-8.9 8.6-2.4 4.1-7.9 8.8 1.4L48 4z"
        fill="#4A2EDA"
      />
      <circle cx="48" cy="48" r="33" stroke="rgba(255,255,255,0.45)" strokeWidth="1" strokeDasharray="2 2" />
      <text x="48" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="700" fontFamily="Inter, sans-serif">
        100%
      </text>
      <text x="48" y="51" textAnchor="middle" fill="#E9E5FF" fontSize="7.2" fontWeight="600" fontFamily="Inter, sans-serif">
        Wyze
      </text>
      <text x="48" y="59.5" textAnchor="middle" fill="#E9E5FF" fontSize="7" fontWeight="500" fontFamily="Inter, sans-serif">
        satisfaction
      </text>
      <text x="48" y="68" textAnchor="middle" fill="#E9E5FF" fontSize="7" fontWeight="500" fontFamily="Inter, sans-serif">
        guarantee
      </text>
    </svg>
  );
}

