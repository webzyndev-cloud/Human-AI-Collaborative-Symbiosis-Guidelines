import type { ReactNode } from "react";
import BoundaryTriage from "./BoundaryTriage";
import IterationLoop from "./IterationLoop";
import SpecificationBuilder from "./SpecificationBuilder";
import { Badge, Card, Section } from "./ui";

function SubHead({
  id,
  tenet,
  title,
  badge,
  children,
}: {
  id: string;
  tenet: string;
  title: string;
  badge: string;
  children: ReactNode;
}) {
  return (
    <div id={id} className="scroll-mt-24">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Badge tone="coupled">{tenet}</Badge>
        <Badge>{badge}</Badge>
      </div>
      <h3 className="font-serif text-2xl leading-tight text-ink sm:text-3xl">{title}</h3>
      <div className="mt-4 max-w-3xl text-base leading-relaxed text-stone-600">{children}</div>
    </div>
  );
}

export default function Practice() {
  return (
    <Section
      id="practice"
      index="03"
      eyebrow="Practical interaction tenets"
      title="Three tenets for running a hybrid workflow"
      lead="These tenets turn the framework into day-to-day interaction behaviour. Each one has a rule, a rationale grounded in the source PDF, and a tool you can use now."
    >
      <div className="space-y-24">
        {/* 3a Pre-Synaptic Specification */}
        <div>
          <SubHead id="pre-synaptic" tenet="Tenet II" badge="3a · Pre-Synaptic Specification" title="Frame the objective and boundaries before inference">
            <p>
              Structured interaction depends on process order. Human problem formulation and boundary setting should
              precede automated inference. Autoregressive next-token sampling over compressed distributions remains
              prone to hallucination. Comprehensive upfront specification constrains search entropy and mitigates
              task drift. It does not eliminate error, so the specification is a precondition for verification, not a
              replacement for it.
            </p>
          </SubHead>
          <ol className="mt-8 grid gap-3 md:grid-cols-3">
            {[
              "State the decision the output must support, not only the topic.",
              "Declare boundaries and explicit exclusions in the prompt itself.",
              "Write your unassisted hypothesis down before querying the model.",
            ].map((rule, i) => (
              <li key={rule} className="rounded-xl border border-stone-200 bg-white p-5">
                <span className="font-mono text-xs text-indigo-700">Rule {i + 1}</span>
                <p className="mt-2 text-sm font-medium leading-relaxed text-stone-800">{rule}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <SpecificationBuilder />
          </div>
        </div>

        {/* 3b Boundary Defense */}
        <div>
          <SubHead id="boundary" tenet="Tenet IV" badge="3b · Boundary Defense" title="Delegate mechanical compilation, safeguard critical thinking">
            <p>
              Hybrid workflows need deliberate boundaries. Indiscriminate reliance on automated inference risks cognitive
              complacency and the atrophy of domain skills. Computational parsing is assigned to silicon. Critical
              validation, counterfactual reasoning and normative judgment stay with the human, who practises them
              deliberately.
            </p>
          </SubHead>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Card className="border-indigo-200 bg-indigo-50/40">
              <Badge tone="silicon">Delegate to silicon</Badge>
              <h4 className="mt-3 font-serif text-xl text-ink">Mechanical compilation</h4>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-stone-700 marker:text-indigo-500">
                <li>Reformatting, bibliographic styling and boilerplate</li>
                <li>Retrieval, enumeration and first-pass clustering of material</li>
                <li>Drafting routine code, to be checked against known test cases</li>
                <li>Generating alternative framings for exploratory search</li>
              </ul>
            </Card>
            <Card className="border-amber-200 bg-amber-50/40">
              <Badge tone="carbon">Reserve for carbon</Badge>
              <h4 className="mt-3 font-serif text-xl text-ink">Unassisted critical thinking</h4>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-stone-700 marker:text-amber-600">
                <li>The independent first hypothesis, before any model output</li>
                <li>Credibility and provenance judgments on sources</li>
                <li>Counterfactual stress-tests of the conclusion</li>
                <li>Normative trade-offs and the final approval of claims</li>
              </ul>
            </Card>
          </div>
          <div className="mt-8">
            <h4 className="font-serif text-xl text-ink">Boundary triage</h4>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-600">
              Assign each task below and watch the boundary status. A critical-judgment task delegated to silicon is
              flagged as a breach.
            </p>
            <div className="mt-5">
              <BoundaryTriage />
            </div>
          </div>
        </div>

        {/* 3c Continuous In-Context Iteration */}
        <div>
          <SubHead id="iteration" tenet="Tenet III" badge="3c · Continuous In-Context Iteration" title="Treat the prompt loop as cognitive scaffolding">
            <p>
              The prompt loop is more than a retrieval channel. Following the extended-mind thesis (Clark &amp; Chalmers,
              1998), the external exchange becomes part of the reasoning system. Regular interaction with structured
              outputs reinforces formal logic decomposition and explicit hypothesis testing. Parameters remain static
              during inference, so every correction lives in the context window. Keep the record outside the model.
            </p>
          </SubHead>
          <div className="mt-8">
            <IterationLoop />
          </div>
        </div>
      </div>
    </Section>
  );
}
