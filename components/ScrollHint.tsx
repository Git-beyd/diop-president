'use client';

export default function ScrollHint({ hidden }: { hidden: boolean }) {
  return (
    <div className={`scroll-hint${hidden ? ' hidden' : ''}`} aria-hidden>
      Faites défiler →
      <svg viewBox="0 0 40 14" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M2 7 L35 7 M28 2 L35 7 L28 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
