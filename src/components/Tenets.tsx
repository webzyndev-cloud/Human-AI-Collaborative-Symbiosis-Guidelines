import { TENETS } from "../data/content";
import { Badge, Card, Section } from "./ui";

export default function Tenets() {
  return (
    <Section
      id="tenets"
      index="02"
      eyebrow="Theoretical basis"
      title="Five tenets of Bio-Silicon Synaptism"
      lead={
        <>
          The framework extends Hebbian co-activation (Hebb, 1949), spike-timing-dependent plasticity and homeostatic
          regulation into a cybernetic account of human-AI coupling. Its five tenets are summarised below. Tenets II,
          III and IV are operationalised as the practical interaction tenets in Section 03.
        </>
      }
    >
      <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {TENETS.map((tenet) => (
          <li key={tenet.no} className="flex">
            <Card as="article" className="flex w-full flex-col">
              <div className="flex items-center justify-between gap-3">
                <span className="font-serif text-3xl text-stone-300">{tenet.no}</span>
                {tenet.practical ? <Badge tone="coupled">Practical tenet</Badge> : <Badge>Theoretical</Badge>}
              </div>
              <h3 className="mt-4 font-serif text-xl leading-snug text-ink">{tenet.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{tenet.summary}</p>
              <div className="mt-auto pt-5">
                <div className="rounded-lg bg-stone-50 px-4 py-3 ring-1 ring-inset ring-stone-200">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-stone-500">Guideline</p>
                  <p className="mt-1 text-sm font-medium text-stone-800">{tenet.guideline}</p>
                </div>
                {tenet.practical ? (
                  <p className="mt-3 text-xs text-stone-500">
                    Operationalised as: <span className="font-medium text-stone-700">{tenet.practical}</span>
                  </p>
                ) : null}
              </div>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}
