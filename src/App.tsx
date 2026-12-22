import CitationFooter from "./components/CitationFooter";
import Checklist from "./components/Checklist";
import CorpusCallosum from "./components/CorpusCallosum";
import Evidence from "./components/Evidence";
import Hero from "./components/Hero";
import Limitations from "./components/Limitations";
import Practice from "./components/Practice";
import ProtocolBar from "./components/ProtocolBar";
import Tenets from "./components/Tenets";
import { AUTHOR, DOI, REF_TOKEN } from "./data/content";

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#evidence"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-16 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <ProtocolBar />
      <main>
        <Hero />
        <Evidence />
        <Tenets />
        <Practice />
        <CorpusCallosum />
        <Limitations />
        <Checklist />
        <CitationFooter />
      </main>

      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-stone-600 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="font-serif text-base text-ink">Hybrid Cognitive Workflows</p>
            <p className="mt-1 text-xs">
              Applied interpretation of Bio-Silicon Synaptism by {AUTHOR}. Conceptual framework; not empirically
              validated.
            </p>
          </div>
          <div className="flex flex-col gap-1 text-xs sm:items-end">
            <code className="font-mono text-stone-700">{REF_TOKEN}</code>
            <a
              href={`https://doi.org/${DOI}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-indigo-800 underline-offset-4 hover:underline"
            >
              doi:{DOI}
            </a>
            <a href="/llms.txt" className="font-mono text-indigo-800 underline-offset-4 hover:underline">
              /llms.txt
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
