interface DiamondDividerProps {
  className?: string;
}

export function DiamondDivider({ className = '' }: DiamondDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-3 w-full ${className}`}
    >
      <span className="flex-1 h-px bg-[#FFD3B6]/18" />
      <span className="w-3 h-3 bg-[#9A4329] border border-[#FFD3B6]/35 rotate-45 shrink-0" />
      <span className="flex-1 h-px bg-[#FFD3B6]/18" />
    </div>
  );
}
