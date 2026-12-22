import {
  AUGMENTATION_ROWS,
  MITIGATION_ROWS,
  SYNERGY_ROWS,
  VACCARO_DOI_URL,
  type ForestRow,
} from "../data/content";
import { Badge, Card, Section } from "./ui";

const AXIS_MIN = -0.8;
const AXIS_MAX = 0.9;
const toPct = (v: number) => ((v - AXIS_MIN) / (AXIS_MAX - AXIS_MIN)) * 100;
const fmt = (v: number) => (v < 0 ? `\u2212${Math.abs(v).toFixed(2)}` : v.toFixed(2));

function ForestGroup({ title, rows, caption }: { title: string; rows: ForestRow[]; caption: string }) {
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-serif text-lg text-ink">{title}</h3>
        <p className="text-xs text-stone-500">{caption}</p>
      </div>
      <ul className="divide-y divide-stone-100">
        {rows.map((row) => {
          const significant = row.lo > 0 || row.hi < 0;
          const color = !significant ? "bg-stone-400" : row.g > 0 ? "bg-teal-600" : "bg-rose-600";
          const text = !significant ? "text-stone-500" : row.g > 0 ? "text-teal-800" : "text-rose-800";
          const left = toPct(row.lo);
          const width = toPct(row.hi) - toPct(row.lo);
          return (
            <li
              key={row.label}
              className="grid gap-2 py-3 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1.45fr)_9.5rem] md:items-center md:gap-5"
            >
              <span className="text-sm font-medium text-stone-800">{row.label}</span>
              <div className="relative h-7" role="img" aria-label={`${row.label}: g ${fmt(row.g)}, 95% CI ${fmt(row.lo)} to ${fmt(row.hi)}${row.note ? ", not significant" : ""}`}>
                <div className="absolute inset-y-0 left-0 right-0 my-auto h-px bg-stone-200" />
                <div className="absolute inset-y-0 w-px bg-stone-500" style={{ left: `${toPct(0)}%` }} />
                <div
                  className={`absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full ${color} opacity-60`}
                  style={{ left: `${left}%`, width: `${width}%` }}
                />
                <div
                  className={`absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white ${color}`}
                  style={{ left: `${toPct(row.g)}%` }}
                />
              </div>
              <span className={`font-mono text-xs md:text-right ${text}`}>
                g = {fmt(row.g)} [{fmt(row.lo)}, {fmt(row.hi)}]{row.note ? <span className="ml-1 font-sans italic text-stone-500">n.s.</span> : null}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Evidence() {
  const ticks = [-0.8, -0.4, 0, 0.4, 0.8];
  return (
    <Section
      id="evidence"
      index="01"
      eyebrow="Collaboration realities"
      title="Human-AI collaboration is not synergy by default"
      lead={
        <>
          The largest preregistered synthesis of human-AI combinations to date (Vaccaro, Almaatouq &amp; Malone, 2024,{" "}
          <em>Nature Human Behaviour</em>) analysed 370 effect sizes from 106 experiments published between January
          2020 and June 2023. Human-AI systems, on average, beat humans working alone (g = 0.64). Yet they did not beat
          the better of the human or the AI working alone (pooled synergy g = {"\u22120.23"}). Designing for the
          combination, not for either partner, is therefore the central problem.
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <Card className="overflow-hidden">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-stone-500">Forest plot</p>
              <p className="text-sm text-stone-600">Hedges' g with 95% confidence intervals</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="warn">Loss</Badge>
              <Badge tone="coupled">Gain</Badge>
              <Badge>n.s. = not significant</Badge>
            </div>
          </div>

          <div className="space-y-8">
            <ForestGroup
              title="Synergy: human-AI vs. the better single agent"
              caption="Negative values indicate coordination loss"
              rows={SYNERGY_ROWS}
            />
            <ForestGroup
              title="Augmentation: human-AI vs. human alone"
              caption="Positive values indicate human benefit"
              rows={AUGMENTATION_ROWS}
            />
          </div>

          <div className="mt-6 hidden justify-between border-t border-stone-200 pt-2 font-mono text-[11px] text-stone-500 md:grid md:grid-cols-[minmax(0,1.05fr)_minmax(0,1.45fr)_9.5rem] md:gap-5">
            <span />
            <div className="relative h-4">
              {ticks.map((t) => (
                <span
                  key={t}
                  className="absolute -translate-x-1/2"
                  style={{ left: `${toPct(t)}%` }}
                >
                  {t === 0 ? "0" : fmt(t)}
                </span>
              ))}
            </div>
            <span />
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <h3 className="font-serif text-xl text-ink">What the pattern tells designers</h3>
            <ul className="mt-4 space-y-4 text-sm leading-relaxed text-stone-700">
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600" />
                <span>
                  <strong className="text-ink">Decision tasks lose.</strong> Choosing among a finite option set shows a
                  pooled synergy of g = {"\u22120.27"} (95% CI {"\u22120.44 to \u22120.10"}).
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-stone-400" />
                <span>
                  <strong className="text-ink">Creation tasks are directionally positive.</strong> The estimate is g = 0.19,
                  not statistically distinguishable from zero.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                <span>
                  <strong className="text-ink">The stronger partner sets the ceiling.</strong> When humans lead, the
                  combination gains (g = 0.46). When AI leads, the combination loses against the AI alone (g = {"\u22120.54"}).
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                <span>
                  <strong className="text-ink">Context dominates the mean.</strong> Heterogeneity is extreme (I² = 97.7%).
                  Workflow design choices matter more than the average.
                </span>
              </li>
            </ul>
            <a
              href={VACCARO_DOI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block font-mono text-xs text-indigo-800 underline-offset-4 hover:underline"
            >
              doi:10.1038/s41562-024-02024-1 ↗
            </a>
          </Card>

          <Card className="border-amber-200 bg-amber-50/60">
            <p className="font-mono text-[11px] uppercase tracking-wider text-amber-900">Interpretive caution</p>
            <p className="mt-2 text-sm leading-relaxed text-stone-700">
              Only 3 of the 100+ studies tested a predetermined delegation of separate subtasks. Their pooled synergy
              (g = 0.22) was not significant. The delegation-based workflows recommended here are therefore a design
              hypothesis that requires testing, not an established result.
            </p>
          </Card>
        </div>
      </div>

      <div className="mt-14">
        <div className="max-w-3xl">
          <h3 className="font-serif text-2xl text-ink">How Bio-Silicon Synaptism addresses these loss patterns</h3>
          <p className="mt-3 text-base leading-relaxed text-stone-600">
            The source framework (Tenet V) attributes these losses to communication overhead, misplaced trust and mutual
            error amplification. Each failure mode maps to a countermeasure drawn from the tenets. The framework is
            conceptual, so every mapping below is a design hypothesis rather than a measured mitigation.
          </p>
        </div>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm shadow-stone-900/[0.03]">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <caption className="sr-only">Loss patterns mapped to Bio-Silicon Synaptism countermeasures</caption>
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50 font-mono text-[11px] uppercase tracking-wider text-stone-500">
                <th scope="col" className="px-5 py-3 font-medium">Failure pattern</th>
                <th scope="col" className="px-5 py-3 font-medium">Synaptic countermeasure</th>
                <th scope="col" className="px-5 py-3 font-medium">Tenet</th>
                <th scope="col" className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {MITIGATION_ROWS.map((row) => (
                <tr key={row.failure} className="align-top">
                  <th scope="row" className="max-w-[16rem] px-5 py-4 font-medium text-ink">
                    {row.failure}
                  </th>
                  <td className="px-5 py-4 leading-relaxed text-stone-700">{row.countermeasure}</td>
                  <td className="px-5 py-4 font-mono text-xs text-stone-700">{row.tenet}</td>
                  <td className="px-5 py-4">
                    <Badge tone="neutral">Untested</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  );
}
