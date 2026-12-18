import React from 'react';

export function AiEmblem({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle orbital ring */}
      <circle
        cx="16"
        cy="16"
        r="12.5"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.25"
        strokeDasharray="3 3"
      />
      {/* Sculpted 4-point editorial AI star */}
      <path
        d="M16 4.5C16.65 11.4 20.6 15.35 27.5 16C20.6 16.65 16.65 20.6 16 27.5C15.35 20.6 11.4 16.65 4.5 16C11.4 15.35 15.35 11.4 16 4.5Z"
        fill="currentColor"
      />
      {/* Inner core dot */}
      <circle cx="16" cy="16" r="2.2" fill="#07060a" fillOpacity="0.45" />
    </svg>
  );
}
