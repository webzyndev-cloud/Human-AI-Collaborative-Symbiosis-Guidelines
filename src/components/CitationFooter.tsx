import {
  APA_CITATION,
  AUTHOR,
  AUTHOR_AFFILIATION,
  BIBTEX_CITATION,
  DOI,
  DOI_URL,
  ORCID,
  ORCID_URL,
  REFERENCES,
  REF_TOKEN,
  SOURCE_REF,
  SOURCE_TITLE,
} from "../data/content";
import { Badge, Card, CopyButton, Section } from "./ui";

export default function CitationFooter() {
  return (
    <Section
      id="citation"
      index="07"
      eyebrow="Attribution & citation"
      title="Primary source and how to cite this portal"
      lead="The conceptual framework, its tenets and the Section 6 research agenda originate in the work below. This portal is an applied guideline set built on that framework."
    >
      <Card as="article" className="relative overflow-hidden border-indigo-200 bg-gradient-to-br from-white via-white to-indigo-50/50 p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone="silicon">Primary citation</Badge>
          <Badge>Zenodo · Open Science</Badge>
        </div>
        <p className="mt-5 font-serif text-2xl leading-snug text-ink sm:text-3xl">{SOURCE_TITLE}</p>
        <p className="mt-3 text-base text-stone-700">
          <span className="font-semibold text-ink">{AUTHOR}</span>, {AUTHOR_AFFILIATION}
        </p>

        <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">ORCID</dt>
            <dd className="mt-1">
              <a
                href={ORCID_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-indigo-800 underline-offset-4 hover:underline"
              >
                {ORCID_URL}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">Permanent DOI</dt>
            <dd className="mt-1 break-all">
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
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">Canonical web token</dt>
            <dd className="mt-1 font-mono text-stone-900">{REF_TOKEN}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-500">Source record standard</dt>
            <dd className="mt-1 font-mono text-stone-700">{SOURCE_REF}</dd>
          </div>
        </dl>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-stone-500">APA 7</p>
              <CopyButton text={APA_CITATION} label="Copy APA" />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-stone-800">
              Suhaimi, F. b. (2026). <em>Bio-Silicon Synaptism: An ontological framework for human-AI co-evolution</em>.
              Zenodo.{" "}
              <a href={DOI_URL} target="_blank" rel="noopener noreferrer" className="break-all text-indigo-800 underline-offset-4 hover:underline">
                {DOI_URL}
              </a>
            </p>
          </div>
          <div className="rounded-xl border border-stone-800 bg-stone-950 p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-stone-400">BibTeX</p>
              <CopyButton text={BIBTEX_CITATION} label="Copy BibTeX" />
            </div>
            <pre className="mt-3 overflow-x-auto whitespace-pre font-mono text-[11.5px] leading-relaxed text-stone-200">
              {BIBTEX_CITATION}
            </pre>
          </div>
        </div>
        <p className="mt-6 font-mono text-xs text-stone-500">DOI {DOI} · ORCID {ORCID}</p>
      </Card>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card>
          <h3 className="font-serif text-xl text-ink">References cited</h3>
          <ol className="mt-4 list-none space-y-3 text-xs leading-relaxed text-stone-600">
            {REFERENCES.map((ref) => (
              <li key={ref} className="pl-6 -indent-6">
                {ref}
              </li>
            ))}
          </ol>
        </Card>
        <Card className="border-amber-200 bg-amber-50/50">
          <h3 className="font-serif text-xl text-ink">Citation note</h3>
          <p className="mt-3 text-sm leading-relaxed text-stone-700">
            The reference list in the source PDF gives a different title, authorship and page range for Vaccaro et al.
            (2024). This portal cites the published record in <em>Nature Human Behaviour</em> (volume 8, pages
            2293–2303). The statistics on Section 01 are taken from that record. Please verify against the DOI before
            reuse.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-stone-700">
            This portal is an applied interpretation of a conceptual framework. It does not report new experimental
            results, and it does not describe the biological hardware systems that share the "bio-silicon" terminology.
          </p>
        </Card>
      </div>
    </Section>
  );
}
