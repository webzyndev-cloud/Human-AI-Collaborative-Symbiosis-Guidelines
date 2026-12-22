import { TAXONOMY_ROWS } from "../data/content";
import { Badge, Card, Section } from "./ui";

const evaluative = {
  title: "Evaluative module",
  subtitle: "Situated human operator",
  tone: "carbon" as const,
  items: [
    "Normative teleology and goals",
    "Qualitative context evaluation",
    "Critical empirical verification",
    "Problem scoping and ethics",
  ],
  role: "Defines salience, formulates the research question, identifies ethical constraints and validates factual integrity.",
};

const generative = {
  title: "Generative module",
  subtitle: "Inference accelerator model",
  tone: "silicon" as const,
  items: [
    "High-dimensional vector search",
    "Syntactic pattern traversal",
    "In-context candidate synthesis",
    "Scalable matrix evaluation",
  ],
  role: "Navigates latent spaces and generates structural variants across large contexts, acting as an associative retrieval module.",
};

interface ModuleData {
  title: string;
  subtitle: string;
  tone: "carbon" | "silicon";
  items: string[];
  role: string;
}

function ModuleCard({ m }: { m: ModuleData }) {
  return (
    <Card as="article" className="flex flex-col">
      <Badge tone={m.tone}>{m.subtitle}</Badge>
      <h3 className="mt-4 font-serif text-2xl text-ink">{m.title}</h3>
      <ul className="mt-4 space-y-2 text-sm text-stone-700">
        {m.items.map((item) => (
          <li key={item} className="flex gap-2.5">
            <span
              aria-hidden
              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${m.tone === "carbon" ? "bg-amber-600" : "bg-indigo-600"}`}
            />
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-auto pt-5 text-sm leading-relaxed text-stone-600">{m.role}</p>
    </Card>
  );
}

function Conduit() {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className="flex w-full flex-col items-center rounded-2xl border border-teal-200 bg-teal-50 px-6 py-6 text-center">
        <span className="font-mono text-[11px] uppercase tracking-wider text-teal-800">Communicative conduit</span>
        <p className="mt-2 font-serif text-lg leading-snug text-teal-950">Prompt and response feedback loop</p>
        <p className="mt-2 text-xs leading-relaxed text-teal-800">
          Coordinates feedback between human intent and automated retrieval.
        </p>
      </div>
      <div aria-hidden className="h-8 w-px bg-gradient-to-b from-amber-400 via-teal-400 to-indigo-400 lg:h-px lg:w-16 lg:bg-gradient-to-r" />
    </div>
  );
}

export default function CorpusCallosum() {
  return (
    <Section
      id="architecture"
      index="04"
      eyebrow="Architecture & substrates"
      title="The Synthetic Corpus Callosum"
      lead={
        <>
          An engineering metaphor for dividing labour between human evaluative agency and automated synthesis. In
          mammalian neuroanatomy the corpus callosum is a dense cross-hemispheric tract (Sperry, 1968; Gazzaniga,
          2000). Here it names the communicative conduit. The metaphor structures the division of labour and does not
          claim anything about lateralised brain function.
        </>
      }
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_minmax(0,0.8fr)_1fr] lg:items-stretch">
        <ModuleCard m={evaluative} />
        <Conduit />
        <ModuleCard m={generative} />
      </div>

      <div className="mt-16">
        <div className="max-w-3xl">
          <h3 className="font-serif text-2xl text-ink">Substrate taxonomy</h3>
          <p className="mt-3 text-base leading-relaxed text-stone-600">
            Table 1 of the source framework compares the carbon and silicon modalities and their coupled system. The
            power and latency figures are the framework's own reference values and are not measured in this portal.
          </p>
        </div>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm shadow-stone-900/[0.03]">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <caption className="sr-only">Computational taxonomy across carbon, silicon and coupled substrates</caption>
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50 font-mono text-[11px] uppercase tracking-wider">
                <th scope="col" className="px-5 py-3 font-medium text-stone-500">Attribute</th>
                <th scope="col" className="px-5 py-3 font-medium text-amber-800">Carbon (human mind)</th>
                <th scope="col" className="px-5 py-3 font-medium text-indigo-800">Silicon (inference accelerator)</th>
                <th scope="col" className="px-5 py-3 font-medium text-teal-800">Bio-Silicon coupled system</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {TAXONOMY_ROWS.map((row) => (
                <tr key={row.attribute} className="align-top">
                  <th scope="row" className="px-5 py-4 font-medium text-ink">
                    {row.attribute}
                  </th>
                  <td className="px-5 py-4 leading-relaxed text-stone-700">{row.carbon}</td>
                  <td className="px-5 py-4 leading-relaxed text-stone-700">{row.silicon}</td>
                  <td className="px-5 py-4 leading-relaxed text-stone-700">{row.coupled}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  );
}
