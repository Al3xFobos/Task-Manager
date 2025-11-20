import React from "react";

export default function Logo() {
  return (
    <div className="tm-logo">
      <svg
        viewBox="0 0 64 64"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="tm-grad-inline"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#66FCF1" />
            <stop offset="50%" stopColor="#45A29E" />
            <stop offset="100%" stopColor="#5680E9" />
          </linearGradient>
        </defs>

        <rect
          x="6"
          y="6"
          width="52"
          height="52"
          rx="16"
          fill="#020712"
        />
        <circle
          cx="32"
          cy="32"
          r="18"
          fill="none"
          stroke="url(#tm-grad-inline)"
          strokeWidth="3"
        />
        <path
          d="M24 32.5L29 37.5L40 25"
          fill="none"
          stroke="#66FCF1"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="22" r="2" fill="#66FCF1" />
      </svg>
    </div>
  );
}
