// Cover art for the projects and small icons for the skills.

const covers: Record<string, React.ReactNode> = {
  dinetrack: (
    <>
      <circle cx="240" cy="232" r="150" fill="#002a70" />
      <circle cx="240" cy="220" r="150" fill="#fff" />
      <circle cx="240" cy="220" r="104" fill="#dfe9fa" />
      <circle cx="240" cy="220" r="104" fill="none" stroke="#b5caee" strokeWidth="3" />
      <g fill="#a9c4f2">
        <path d="M34 90 h9 v66 h9 v-66 h9 v66 h9 v-66 h9 v82 q0 22 -15 27 v155 q0 9 -8 9 t-8 -9 v-155 q-14 -5 -14 -27 Z" />
        <path d="M424 90 q28 34 28 104 v36 h-14 v124 q0 9 -7 9 t-7 -9 Z" />
      </g>
    </>
  ),
  events: (
    <>
      <rect x="82" y="92" width="332" height="306" rx="18" fill="#7ea3e0" />
      <rect x="74" y="80" width="332" height="306" rx="18" fill="#fff" />
      <path d="M74 146 V98 a18 18 0 0 1 18 -18 H388 a18 18 0 0 1 18 18 V146 Z" fill="#003893" />
      <g fill="#002a70"><rect x="142" y="56" width="16" height="48" rx="8" /><rect x="322" y="56" width="16" height="48" rx="8" /></g>
      {Array.from({ length: 15 }, (_, i) => (
        <rect key={i} x={98 + (i % 5) * 59} y={172 + Math.floor(i / 5) * 66} width="48" height="50" rx="8" fill={i === 8 ? "#003893" : "#dfe9fa"} />
      ))}
      <path d="M287 262 l10 11 l18 -21" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  hr: (
    <>
      <g fill="#a9c4f2"><circle cx="112" cy="196" r="50" /><path d="M14 440 V354 a98 86 0 0 1 196 0 V440 Z" /></g>
      <g fill="#6f98dc"><circle cx="368" cy="196" r="50" /><path d="M270 440 V354 a98 86 0 0 1 196 0 V440 Z" /></g>
      <path d="M106 440 V346 a134 112 0 0 1 268 0 V440 Z" fill="#003893" stroke="#dfe9fa" strokeWidth="12" />
      <circle cx="240" cy="150" r="70" fill="#003893" stroke="#dfe9fa" strokeWidth="12" />
    </>
  ),
};

export function Cover({ id }: { id: string }) {
  return (
    <svg className={`cover ${id}`} viewBox="0 0 480 440" preserveAspectRatio={id === "hr" ? "xMidYMax meet" : "xMidYMid meet"} aria-hidden="true">
      {covers[id]}
    </svg>
  );
}

const icons: Record<string, React.ReactNode> = {
  frontend: <path d="M4 7 h24 v18 h-24 Z M4 12.5 h24" />,
  backend: <path d="M5 5 h22 v9 h-22 Z M5 18 h22 v9 h-22 Z M10 9.5 h.01 M10 22.5 h.01 M16 9.5 h6 M16 22.5 h6" />,
  databases: <path d="M6 8 a10 4 0 0 1 20 0 v16 a10 4 0 0 1 -20 0 Z M6 8 a10 4 0 0 0 20 0 M6 16 a10 4 0 0 0 20 0" />,
  deployment: <path d="M16 3.5 L27 9.5 V22.5 L16 28.5 L5 22.5 V9.5 Z M5 9.5 L16 15.5 L27 9.5 M16 15.5 V28.5" />,
};

export function Icon({ id }: { id: string }) {
  return (
    <svg className="icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {icons[id]}
    </svg>
  );
}
