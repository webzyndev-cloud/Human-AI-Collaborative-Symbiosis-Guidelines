import { useState } from "react";
import { CHECKLIST, REF_TOKEN } from "../data/content";
import { Badge, Card, Section } from "./ui";

export default function Checklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (key: string) => setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  const totalItems = CHECKLIST.reduce((sum, phase) => sum + phase.items.length, 0);
  const doneItems = Object.values(checked).filter(Boolean).length;

  return (
    <Section
      id="checklist"
      index="06"
      eyebrow="Operational protocol"
      title="Protocol checklist for each session"
      lead="A compact operational form of the guidelines. Use it as a pre-flight check before inference, a monitor during iteration and a retention audit afterwards."
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white px-6 py-4 shadow-sm shadow-stone-900/[0.03]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-stone-500">Session progress</p>
          <p className="mt-0.5 font-serif text-2xl text-ink">
            {doneItems} <span className="text-stone-400">/ {totalItems}</span>
          </p>
        </div>
        <div
          className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-stone-200"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={totalItems}
          aria-valuenow={doneItems}
          aria-label="Checklist progress"
        >
          <div
            className="h-full rounded-full bg-teal-600 transition-all duration-500"
            style={{ width: `${(doneItems / totalItems) * 100}%` }}
          />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {CHECKLIST.map((phase) => {
          const phaseDone = phase.items.filter((_, i) => checked[`${phase.phase}-${i}`]).length;
          return (
            <Card key={phase.phase} as="article" className="flex flex-col">
              <div className="flex items-center justify-between gap-3">
                <Badge tone={phase.tag === "Pre-synaptic" ? "silicon" : phase.tag === "In-context" ? "coupled" : "carbon"}>
                  {phase.tag}
                </Badge>
                <span className="font-mono text-xs text-stone-500">
                  {phaseDone}/{phase.items.length}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-xl text-ink">{phase.phase}</h3>
              <ul className="mt-4 space-y-2">
                {phase.items.map((item, i) => {
                  const key = `${phase.phase}-${i}`;
                  const isOn = !!checked[key];
                  return (
                    <li key={key}>
                      <label
                        className={`flex cursor-pointer gap-3 rounded-lg border px-3 py-2.5 text-sm leading-snug transition ${isOn ? "border-teal-200 bg-teal-50/70 text-stone-500 line-through decoration-stone-400" : "border-stone-200 bg-white text-stone-800 hover:border-stone-300"}`}
                      >
                        <input
                          type="checkbox"
                          checked={isOn}
                          onChange={() => toggle(key)}
                          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-teal-700"
                        />
                        <span>{item}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </Card>
          );
        })}
      </div>

      <p className="mt-6 text-xs leading-relaxed text-stone-500">
        Progress is kept only in this browser session. To archive a completed protocol, cite it alongside{" "}
        <span className="font-mono text-stone-700">{REF_TOKEN}</span>.
      </p>
    </Section>
  );
}
