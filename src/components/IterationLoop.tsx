import { useState } from "react";
import { LOOP_STAGES } from "../data/content";
import { Badge, Card } from "./ui";

const substrateTone = {
  Carbon: "carbon",
  Silicon: "silicon",
  Both: "coupled",
} as const;

export default function IterationLoop() {
  const [active, setActive] = useState(0);
  const stage = LOOP_STAGES[active];
  const n = LOOP_STAGES.length;

  // Positions on a ring for the cyclic diagram (0 at top, clockwise).
  const cx = 150;
  const cy = 150;
  const r = 110;
  const points = LOOP_STAGES.map((_, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <Card className="flex items-center justify-center p-4">
        <svg viewBox="0 0 300 300" role="img" aria-label="Five-stage iteration cycle: Frame, Generate, Evaluate, Revise, Externalise" className="h-auto w-full max-w-[320px]">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e7e5e4" strokeWidth="14" />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#c7d2fe" strokeWidth="2" strokeDasharray="4 6" />
          <text x={cx} y={cy - 4} textAnchor="middle" className="font-mono" fontSize="10" letterSpacing="1.5" fill="#57534e">
            ITERATION
          </text>
          <text x={cx} y={cy + 12} textAnchor="middle" className="font-serif" fontSize="13" fill="#13161d">
            in-context loop
          </text>
          {points.map((p, i) => {
            const isActive = i === active;
            const s = LOOP_STAGES[i];
            return (
              <g key={s.name} onClick={() => setActive(i)} className="cursor-pointer">
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isActive ? 26 : 22}
                  fill={isActive ? "#13161d" : "#ffffff"}
                  stroke={isActive ? "#13161d" : "#a8a29e"}
                  strokeWidth="2"
                  className="transition-all duration-300"
                />
                <text
                  x={p.x}
                  y={p.y + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill={isActive ? "#ffffff" : "#44403c"}
                  className="pointer-events-none select-none"
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </Card>

      <Card className="flex flex-col">
        <div role="tablist" aria-label="Iteration stages" className="flex flex-wrap gap-2">
          {LOOP_STAGES.map((s, i) => (
            <button
              key={s.name}
              role="tab"
              type="button"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${i === active ? "bg-ink text-white" : "bg-stone-100 text-stone-700 hover:bg-stone-200"}`}
            >
              {i + 1}. {s.name}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="mt-6 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={substrateTone[stage.substrate as keyof typeof substrateTone]}>{stage.substrate}</Badge>
            <Badge>{stage.tenet}</Badge>
          </div>
          <h3 className="mt-4 font-serif text-2xl text-ink">{stage.name}</h3>
          <p className="mt-3 text-base leading-relaxed text-stone-700">{stage.action}</p>
        </div>

        <div className="mt-6 rounded-xl border border-stone-200 bg-stone-50 p-4">
          <p className="text-sm leading-relaxed text-stone-700">
            <span className="font-semibold text-ink">Design implication.</span> The model's weights do not change during
            the session (Δθ = 0). The session is the adaptation, and the externalised log is the memory that outlasts it.
          </p>
        </div>
      </Card>
    </div>
  );
}
