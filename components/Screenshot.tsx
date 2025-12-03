type Props = {
  caption: string;
  hints?: string[];
};

export function Screenshot({ caption, hints = [] }: Props) {
  return (
    <figure className="screenshot">
      <svg
        role="img"
        aria-label={caption}
        width="100%"
        viewBox="0 0 960 540"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f7fafc" />
            <stop offset="100%" stopColor="#edf2f7" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="960" height="540" fill="url(#bg)" />
        {/* Header */}
        <rect x="0" y="0" width="960" height="56" fill="#1f2937" />
        <text x="20" y="36" fontSize="20" fill="#ffffff" fontFamily="ui-sans-serif">
          Fiori Launchpad Designer (illustrative)
        </text>
        {/* Sidebar */}
        <rect x="0" y="56" width="220" height="484" fill="#e5e7eb" />
        <text x="20" y="86" fontSize="16" fill="#374151" fontFamily="ui-sans-serif">
          Catalogs
        </text>
        <rect x="12" y="100" width="196" height="24" fill="#ffffff" stroke="#d1d5db" />
        <rect x="12" y="132" width="196" height="24" fill="#ffffff" stroke="#d1d5db" />
        {/* Main pane */}
        <rect x="236" y="76" width="704" height="444" fill="#ffffff" stroke="#d1d5db" />
        <text x="252" y="106" fontSize="16" fill="#374151" fontFamily="ui-sans-serif">
          {caption}
        </text>
        {/* Hint markers */}
        {hints.slice(0, 3).map((hint, idx) => {
          const y = 150 + idx * 30;
          return (
            <g key={idx}>
              <circle cx={260} cy={y - 8} r="8" fill="#2563eb" />
              <text x="276" y={y} fontSize="14" fill="#111827" fontFamily="ui-sans-serif">
                {hint}
              </text>
            </g>
          );
        })}
        {/* Decorative tiles */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const x = 260 + col * 220;
          const y = 240 + row * 120;
          return (
            <g key={i}>
              <rect x={x} y={y} width="180" height="90" fill="#f3f4f6" stroke="#d1d5db" />
              <rect x={x + 12} y={y + 12} width="24" height="24" rx="4" fill="#3b82f6" />
              <rect x={x + 12} y={y + 48} width="120" height="10" rx="5" fill="#e5e7eb" />
              <rect x={x + 12} y={y + 64} width="90" height="8" rx="4" fill="#e5e7eb" />
            </g>
          );
        })}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

