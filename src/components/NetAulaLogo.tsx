import React from 'react';

interface NetAulaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const NetAulaLogo: React.FC<NetAulaLogoProps> = ({ size = 'md', className = '' }) => {
  const dims =
    size === 'sm'
      ? 'w-8 h-8 rounded-lg'
      : size === 'lg'
      ? 'w-11 h-11 rounded-xl'
      : 'w-9 h-9 rounded-xl';

  return (
    <div
      className={`${dims} bg-white flex items-center justify-center shadow-sm shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Open book / classroom base arc */}
        <path
          d="M9 28.5C12.5 26.8 16.5 27.2 20 29.8C23.5 27.2 27.5 26.8 31 28.5"
          stroke="#0038FF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Stylized N network lines */}
        <path
          d="M12.5 25V12.5L27.5 25V12.5"
          stroke="#0038FF"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Signal / node accents */}
        <circle cx="12.5" cy="12.5" r="2.7" fill="#0038FF" />
        <circle cx="27.5" cy="12.5" r="2.7" fill="#0038FF" />
        <circle cx="12.5" cy="25" r="2.7" fill="#CEFF00" stroke="#0038FF" strokeWidth="1.2" />
        <circle cx="27.5" cy="25" r="2.7" fill="#FF5526" />
        {/* Top wave arc */}
        <path
          d="M16 7.5C18.5 6 21.5 6 24 7.5"
          stroke="#FF5526"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
