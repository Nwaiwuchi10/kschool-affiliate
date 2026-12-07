'use client';

import React from 'react';

/**
 * Hero artwork matching Figma node 341:132 — Floating emerald graduation cap over open glowing mint book + gold star coin + referral orbit
 */
export const HeroBookIllustration: React.FC = () => (
  <svg
    viewBox="0 0 480 360"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto max-w-[440px] mx-auto"
    aria-label="KSCHOOLMATE Affiliate Rewards Illustration"
  >
    {/* Orbital arc */}
    <path
      d="M72 248C56 176 112 102 204 82C296 62 384 96 410 156"
      stroke="#5EEAD4"
      strokeOpacity="0.28"
      strokeWidth="1.5"
      strokeDasharray="4 4"
    />
    <circle cx="88" cy="196" r="4" fill="#9AD9C5" />
    <circle cx="136" cy="126" r="3" fill="#B6F0DA" fillOpacity="0.7" />
    <circle cx="388" cy="166" r="3.5" fill="#F3D07A" fillOpacity="0.8" />

    {/* Book shadow */}
    <ellipse cx="242" cy="276" rx="164" ry="26" fill="#041917" fillOpacity="0.45" />

    {/* Open Book Base Cover */}
    <path
      d="M84 242L236 286L396 240L246 196L84 242Z"
      fill="#104943"
      stroke="#236F66"
      strokeWidth="2"
    />

    {/* Left Open Page */}
    <path
      d="M94 232C136 186 196 182 238 214L236 276C190 250 134 248 94 232Z"
      fill="url(#leftPage)"
      stroke="#5CBFA5"
      strokeWidth="1.5"
    />
    {/* Right Open Page */}
    <path
      d="M388 230C346 184 286 180 242 214L244 276C292 250 348 248 388 230Z"
      fill="url(#rightPage)"
      stroke="#5CBFA5"
      strokeWidth="1.5"
    />
    {/* Page Lines */}
    <path d="M132 224C160 212 192 214 218 228" stroke="#1E7B6E" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
    <path d="M124 238C154 226 188 228 216 242" stroke="#1E7B6E" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />
    <path d="M350 222C322 210 290 212 264 226" stroke="#1E7B6E" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
    <path d="M358 236C328 224 294 226 266 240" stroke="#1E7B6E" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />

    {/* Graduation Cap Crown */}
    <path
      d="M192 146V178C192 190 214 200 242 200C270 200 292 190 292 178V146L242 164L192 146Z"
      fill="url(#capCrown)"
      stroke="#66CBB1"
      strokeWidth="1.5"
    />

    {/* Graduation Cap Mortarboard */}
    <path
      d="M148 134L242 98L336 134L242 170L148 134Z"
      fill="url(#mortarboard)"
      stroke="#8AE2C9"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />

    {/* Gold Tassel */}
    <path
      d="M242 134L304 150V182"
      stroke="#F5CE73"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="242" cy="134" r="4.5" fill="#F5CE73" />
    <path d="M298 182H310L313 198H295L298 182Z" fill="#E8B64B" />

    {/* Floating Gold Coin */}
    <g transform="translate(338, 66)">
      <circle cx="34" cy="34" r="32" fill="url(#goldCoin)" stroke="#FCE29C" strokeWidth="2" />
      <circle cx="34" cy="34" r="24" fill="none" stroke="#B78323" strokeOpacity="0.45" strokeWidth="1.5" />
      <path
        d="M34 19L37.8 28.4L48 29.3L40.3 36L42.6 46L34 40.8L25.4 46L27.7 36L20 29.3L30.2 28.4L34 19Z"
        fill="#FFF6D6"
      />
    </g>

    <defs>
      <linearGradient id="leftPage" x1="94" y1="190" x2="238" y2="276" gradientUnits="userSpaceOnUse">
        <stop stopColor="#D7FAEC" />
        <stop offset="1" stopColor="#8FDCC4" />
      </linearGradient>
      <linearGradient id="rightPage" x1="388" y1="190" x2="242" y2="276" gradientUnits="userSpaceOnUse">
        <stop stopColor="#C3F5E2" />
        <stop offset="1" stopColor="#77CEB5" />
      </linearGradient>
      <linearGradient id="capCrown" x1="192" y1="146" x2="292" y2="200" gradientUnits="userSpaceOnUse">
        <stop stopColor="#2B8478" />
        <stop offset="1" stopColor="#165952" />
      </linearGradient>
      <linearGradient id="mortarboard" x1="148" y1="98" x2="336" y2="170" gradientUnits="userSpaceOnUse">
        <stop stopColor="#5EC9B1" />
        <stop offset="1" stopColor="#1F7A6F" />
      </linearGradient>
      <linearGradient id="goldCoin" x1="8" y1="6" x2="62" y2="62" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFE49C" />
        <stop offset="1" stopColor="#D99B2B" />
      </linearGradient>
    </defs>
  </svg>
);

/**
 * Login panel artwork matching Figma node 341:2113 — Isometric stacked notebooks, graduation cap, gold coin & orbital nodes
 */
export const LoginStackIllustration: React.FC = () => (
  <svg
    viewBox="0 0 420 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto max-w-[380px] mx-auto"
    aria-label="Share learning and earn rewards"
  >
    {/* Orbital traces */}
    <path
      d="M58 212C48 164 78 134 114 128"
      stroke="#7ADCC3"
      strokeOpacity="0.4"
      strokeWidth="1.5"
    />
    <circle cx="58" cy="212" r="5" fill="#7ADCC3" />
    <circle cx="88" cy="148" r="4" fill="#B6F0DA" />
    <path
      d="M300 100C342 114 366 154 342 198"
      stroke="#5EEAD4"
      strokeOpacity="0.25"
      strokeWidth="1.5"
      strokeDasharray="3 4"
    />

    {/* Stack shadow */}
    <ellipse cx="210" cy="242" rx="134" ry="22" fill="#041917" fillOpacity="0.42" />

    {/* Lower Notebook */}
    <path d="M96 208L210 248L324 208L210 168L96 208Z" fill="#217268" stroke="#4DB7A4" strokeWidth="1.5" />
    <path d="M96 208V224L210 264V248L96 208Z" fill="#185951" />
    <path d="M324 208V224L210 264V248L324 208Z" fill="#9EE5CE" />

    {/* Upper Notebook */}
    <path d="M108 182L210 218L312 182L210 146L108 182Z" fill="url(#notebookTop)" stroke="#8AE3C9" strokeWidth="1.5" />
    <path d="M108 182V196L210 232V218L108 182Z" fill="#2B887C" />
    <path d="M312 182V196L210 232V218L312 182Z" fill="#D2FAEC" />

    {/* Graduation Cap Crown */}
    <path
      d="M170 112V140C170 150 188 158 210 158C232 158 250 150 250 140V112L210 128L170 112Z"
      fill="#277D71"
      stroke="#7ADCC3"
      strokeWidth="1.5"
    />

    {/* Mortarboard */}
    <path
      d="M132 100L210 68L288 100L210 132L132 100Z"
      fill="url(#loginCap)"
      stroke="#B6F0DA"
      strokeWidth="1.8"
    />
    {/* Tassel */}
    <path d="M210 100L264 114V146" stroke="#F4CB6B" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="210" cy="100" r="4" fill="#F4CB6B" />
    <path d="M259 146H269L271 160H257L259 146Z" fill="#E3AE40" />

    {/* Coin */}
    <g transform="translate(306, 76)">
      <circle cx="26" cy="26" r="24" fill="url(#loginCoin)" stroke="#FCE29C" strokeWidth="1.8" />
      <path
        d="M26 14L28.8 22.2L37 25L28.8 27.8L26 36L23.2 27.8L15 25L23.2 22.2L26 14Z"
        fill="#FFF7DA"
      />
    </g>

    <defs>
      <linearGradient id="notebookTop" x1="108" y1="146" x2="312" y2="218" gradientUnits="userSpaceOnUse">
        <stop stopColor="#B8F1DC" />
        <stop offset="1" stopColor="#72CEB5" />
      </linearGradient>
      <linearGradient id="loginCap" x1="132" y1="68" x2="288" y2="132" gradientUnits="userSpaceOnUse">
        <stop stopColor="#B6F0DA" />
        <stop offset="1" stopColor="#58BCA4" />
      </linearGradient>
      <linearGradient id="loginCoin" x1="4" y1="4" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFE6A3" />
        <stop offset="1" stopColor="#D79A2C" />
      </linearGradient>
    </defs>
  </svg>
);
