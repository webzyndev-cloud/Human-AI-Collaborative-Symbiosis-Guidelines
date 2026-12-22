import { NAV_ITEMS, REF_TOKEN } from "../data/content";

export default function ProtocolBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/95 text-stone-300 backdrop-blur supports-[backdrop-filter]:bg-ink/85">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300 ring-1 ring-inset ring-emerald-400/30">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Workflow Protocol
          </span>
          <code className="select-all font-mono text-xs text-stone-400">{REF_TOKEN}</code>
        </div>
        <nav aria-label="Portal sections" className="-mx-1 flex gap-0.5 overflow-x-auto text-xs">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="whitespace-nowrap rounded px-2 py-1 text-stone-300 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
