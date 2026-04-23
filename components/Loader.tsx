'use client';
import { useEffect, useState } from 'react';

export default function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1600);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className={`loader${done ? ' done' : ''}`} aria-hidden>
      <div className="loader-glove">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5D05E" />
              <stop offset="60%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#A8851A" />
            </linearGradient>
          </defs>
          <path
            d="M30 40 Q20 40 20 52 L20 70 Q20 82 32 82 L62 82 Q74 82 76 72 L78 60 Q84 58 84 50 Q84 40 74 38 L70 30 Q68 22 58 22 L42 22 Q32 22 30 30 Z"
            fill="url(#gg)"
            stroke="#8B6F1A"
            strokeWidth="1.5"
          />
          <path
            d="M30 45 Q38 43 50 45 Q62 43 74 45"
            fill="none"
            stroke="#8B6F1A"
            strokeWidth="1.2"
            opacity="0.6"
          />
          <path
            d="M32 58 L74 58"
            fill="none"
            stroke="#8B6F1A"
            strokeWidth="1.2"
            opacity="0.5"
          />
          <circle cx="48" cy="34" r="3" fill="#fff" opacity="0.5" />
        </svg>
      </div>
      <div className="loader-text">
        <span>C</span>
        <span>A</span>
        <span>M</span>
        <span>P</span>
        <span>A</span>
        <span>G</span>
        <span>N</span>
      </div>
    </div>
  );
}
