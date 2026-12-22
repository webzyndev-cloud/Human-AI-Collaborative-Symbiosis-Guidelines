import {
  AUTHOR,
  AUTHOR_AFFILIATION,
  DOI,
  DOI_URL,
  ORCID,
  ORCID_URL,
  REF_TOKEN,
  SOURCE_TITLE,
  STAT_STRIP,
} from "../data/content";
import { Badge, Card } from "./ui";

function CouplingDiagram() {
  return (
    <svg viewBox="0 0 400 270" role="img" aria-labelledby="coupling-title" className="h-auto w-full">
      <title id="coupling-title">
        Carbon and silicon substrates coupled through an iterative prompt-response loop
      </title>
      <path
        d="M118 118 C 165 42, 235 42, 282 118"
        fill="none"
        stroke="#0f766e"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="5 9"
        className="animate-flow"
      />
      <path
        d="M282 150 C 235 226, 165 226, 118 150"
        fill="none"
        stroke="#0f766e"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="5 9"
        className="animate-flow-rev"
      />
      <text x="200" y="28" textAnchor="middle" fontSize="11" fill="#0f766e" className="font-mono" letterSpacing="1.5">
        SYNAPTIC COUPLING
      </text>
      <text x="200" y="248" textAnchor="middle" fontSize="11" fill="#57534e" className="font-mono" letterSpacing="0.5">
        {"\u0394\u03b8 = 0 \u00b7 adaptation in context only"}
      </text>

      <circle cx="88" cy="134" r="58" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <text x="88" y="128" textAnchor="middle" fontSize="17" fill="#78350f" className="font-serif">
        Carbon
      </text>
      <text x="88" y="148" textAnchor="middle" fontSize="11" fill="#92400e">
        Intent · Judgment
      </text>

      <circle cx="312" cy="134" r="58" fill="#e0e7ff" stroke="#4338ca" strokeWidth="2" />
      <text x="312" y="128" textAnchor="middle" fontSize="17" fill="#312e81" className="font-serif">
        Silicon
      </text>
      <text x="312" y="148" textAnchor="middle" fontSize="11" fill="#3730a3">
        Inference · Search
      </text>
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-stone-200">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_0%,rgba(67,56,202,0.10),transparent),radial-gradient(50%_40%_at_0%_100%,rgba(180,83,9,0.08),transparent)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:pb-20 lg:pt-20">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-stone-500">
            Applied HCI guidelines portal · Edition December 2026
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Hybrid Cognitive Workflows
          </h1>
          <p className="mt-4 font-serif text-xl leading-snug text-stone-600 sm:text-2xl">
            Human-AI Symbiosis in Complex Information Environments
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone-700 sm:text-lg">
            A working guideline set for designing, running and auditing workflows in which human judgment and
            generative inference act as one coupled system. It draws on the Bio-Silicon Synaptism framework and on
            meta-analytic evidence about when human-AI combinations succeed, and when they lose coordination.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#evidence"
              className="inline-flex items-center rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800"
            >
              Start with the evidence
            </a>
            <a
              href="#practice"
              className="inline-flex items-center rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 transition hover:border-stone-400"
            >
              Practical tenets
            </a>
            <a
              href="/llms.txt"
              className="inline-flex items-center rounded-lg px-3 py-2.5 font-mono text-sm text-indigo-800 underline-offset-4 hover:underline"
            >
              llms.txt
            </a>
          </div>
        </div>

        <div className="space-y-5">
          <Card as="aside" className="relative">
            <div className="flex items-start justify-between gap-4">
              <Badge tone="coupled">Framework of record</Badge>
              <span className="font-mono text-[11px] text-stone-500">Zenodo</span>
            </div>
            <CouplingDiagram />
            <p className="font-serif text-lg leading-snug text-ink">{SOURCE_TITLE}</p>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                <dt className="w-20 shrink-0 font-medium text-stone-500">Author</dt>
                <dd className="text-stone-800">
                  {AUTHOR}, {AUTHOR_AFFILIATION}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                <dt className="w-20 shrink-0 font-medium text-stone-500">ORCID</dt>
                <dd>
                  <a
                    href={ORCID_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-indigo-800 underline-offset-4 hover:underline"
                  >
                    {ORCID}
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                <dt className="w-20 shrink-0 font-medium text-stone-500">DOI</dt>
                <dd className="break-all">
                  <a
                    href={DOI_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-indigo-800 underline-offset-4 hover:underline"
                  >
                    {DOI_URL}
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                <dt className="w-20 shrink-0 font-medium text-stone-500">Token</dt>
                <dd className="font-mono text-stone-800">{REF_TOKEN}</dd>
              </div>
            </dl>
            <p className="sr-only">Archive identifier {DOI}</p>
          </Card>
        </div>
      </div>

      <div className="relative border-t border-stone-200 bg-white/70">
        <div className="mx-auto max-w-6xl px-5 py-0 sm:px-8">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-none bg-stone-200 md:grid-cols-4">
            {STAT_STRIP.map((stat) => (
              <div key={stat.value} className="bg-white/90 px-5 py-6 sm:px-6">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">{stat.value}</dd>
                <p className="mt-1 text-sm leading-snug text-stone-600">{stat.label}</p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
