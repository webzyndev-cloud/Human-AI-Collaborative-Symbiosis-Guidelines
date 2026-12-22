import { LIMITATIONS, RESEARCH_QUESTIONS } from "../data/content";
import { Badge, Card, Section } from "./ui";

const arms = [
  {
    code: "A",
    name: "Unassisted human baseline",
    desc: "The human completes the task alone, without generative inference.",
    tone: "carbon" as const,
  },
  {
    code: "B",
    name: "Passive automated delegation",
    desc: "The model completes the task and the human accepts or rejects the output.",
    tone: "neutral" as const,
  },
  {
    code: "C",
    name: "Synchronous iterative collaboration",
    desc: "Human and model iterate in context under a pre-synaptic brief and boundary rules.",
    tone: "coupled" as const,
  },
];

const metrics = [
  { name: "Objective task accuracy", note: "Scored against a reference answer key." },
  { name: "Error-detection rate", note: "Share of planted or natural errors the evaluator catches." },
  { name: "Biological skill retention", note: "Unassisted performance measured again after a delay." },
];

export default function Limitations() {
  return (
    <Section
      id="limitations"
      index="05"
      eyebrow="Limitations & open research questions"
      title="What this framework does not yet show"
      lead={
        <>
          Section 6 of the source framework is explicit: the work is conceptual, and its tenets have not been tested in
          controlled trials. This portal keeps that boundary visible. The questions below are the empirical programme
          the framework calls for.
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <Card>
          <Badge tone="warn">Limitations</Badge>
          <ul className="mt-5 space-y-4">
            {LIMITATIONS.map((item, i) => (
              <li key={item} className="flex gap-4 text-sm leading-relaxed text-stone-700">
                <span className="font-mono text-xs text-stone-400">{String(i + 1).padStart(2, "0")}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <Badge tone="silicon">Open research questions</Badge>
          <ol className="mt-5 space-y-5">
            {RESEARCH_QUESTIONS.map((rq) => (
              <li key={rq.id} className="grid gap-1 border-l-2 border-indigo-200 pl-4">
                <span className="font-mono text-xs font-semibold text-indigo-800">{rq.id}</span>
                <p className="text-sm font-medium leading-relaxed text-stone-800">{rq.question}</p>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <div className="mt-12">
        <h3 className="font-serif text-2xl text-ink">Proposed three-workflow comparison</h3>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-stone-600">
          The source framework recommends comparing three distinct workflows on objective accuracy, error detection and
          biological skill retention. The design below operationalises that recommendation.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {arms.map((arm) => (
            <Card key={arm.code} className="flex flex-col">
              <div className="flex items-center justify-between">
                <span className="font-serif text-3xl text-stone-300">{arm.code}</span>
                <Badge tone={arm.tone}>Arm {arm.code}</Badge>
              </div>
              <h4 className="mt-4 font-serif text-lg leading-snug text-ink">{arm.name}</h4>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{arm.desc}</p>
            </Card>
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {metrics.map((m) => (
            <div key={m.name} className="rounded-xl border border-dashed border-stone-300 bg-white/60 px-5 py-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-stone-500">Outcome measure</p>
              <p className="mt-1 text-sm font-semibold text-stone-900">{m.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">{m.note}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
