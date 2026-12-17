const base = {
  width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
}

export const ArrowUpRight = (p) => <svg {...base} {...p}><path d="M7 17 17 7M8 7h9v9" /></svg>
export const ArrowDown = (p) => <svg {...base} {...p}><path d="M12 5v14M6 13l6 6 6-6" /></svg>
export const ArrowUp = (p) => <svg {...base} {...p}><path d="M12 19V5M6 11l6-6 6 6" /></svg>
export const Copy = (p) => <svg {...base} {...p}><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg>
export const Check = (p) => <svg {...base} {...p}><path d="m5 12 5 5L20 7" /></svg>
