// Static poster shown while (or instead of) the 3D scene: a lightweight
// connected-systems dashboard. Pure CSS/SVG — no image asset, no CLS, no JS.
const nodes = ["EHR", "WhatsApp", "Billing", "Scheduling", "Labs", "Intake"];

export function HeroPoster() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0d0d0d]">
      {/* orbit lines */}
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2be06b" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0.2" />
          </radialGradient>
        </defs>
        {[
          [70, 60],
          [330, 70],
          [60, 230],
          [340, 220],
          [200, 40],
          [200, 260],
        ].map(([x, y], i) => (
          <line
            key={i}
            x1="200"
            y1="150"
            x2={x}
            y2={y}
            stroke="#22c55e"
            strokeOpacity="0.25"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
        ))}
        <circle cx="200" cy="150" r="26" fill="url(#core)" />
        <circle cx="200" cy="150" r="26" fill="none" stroke="#2be06b" strokeOpacity="0.6" />
      </svg>

      {/* node chips */}
      {[
        "left-[10%] top-[16%]",
        "right-[8%] top-[20%]",
        "left-[8%] bottom-[18%]",
        "right-[10%] bottom-[20%]",
        "left-1/2 top-[8%] -translate-x-1/2",
        "left-1/2 bottom-[8%] -translate-x-1/2",
      ].map((pos, i) => (
        <span
          key={nodes[i]}
          className={`absolute ${pos} rounded-md border border-[color:var(--color-border)] bg-surface px-2.5 py-1 font-mono text-[10px] text-body`}
        >
          {nodes[i]}
        </span>
      ))}

      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] font-semibold text-black">
        AI
      </span>
    </div>
  );
}
