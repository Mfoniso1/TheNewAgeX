import React from 'react';

export const Logo = ({ className = 'w-9 h-9' }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="100" height="100" rx="24" fill="#0B1F3A" />
      <path
        d="M27 28L46 50L27 72"
        stroke="#38BDF8"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M73 28L54 50L73 72"
        stroke="#FFFFFF"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="50" r="6" fill="#F59E0B" />
    </svg>
  );
};
