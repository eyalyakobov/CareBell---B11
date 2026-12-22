// Small SVG icons used instead of emoji. They take the text color (currentColor).

export function DropIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="inline-block align-[-2px]" fill="currentColor">
      <path d="M12 2.5C9 7 6 10.3 6 14a6 6 0 0 0 12 0c0-3.7-3-7-6-11.5z" />
    </svg>
  );
}

export function CheckIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="inline-block align-[-3px]" fill="none"
      stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
