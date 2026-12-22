import { useState, type ReactNode } from "react";
import { cn } from "../utils/cn";

export function Section({
  id,
  index,
  eyebrow,
  title,
  lead,
  children,
  className,
}: {
  id: string;
  index?: string;
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("scroll-mt-24 border-t border-stone-200 py-16 sm:py-20", className)}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-stone-500">
            {index ? <span className="mr-2 text-indigo-700">{index}</span> : null}
            {eyebrow}
          </p>
          <h2
            id={`${id}-title`}
            className="mt-3 font-serif text-3xl leading-tight tracking-tight text-ink sm:text-4xl"
          >
            {title}
          </h2>
          {lead ? (
            <div className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">{lead}</div>
          ) : null}
        </header>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export function Card({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "aside";
}) {
  return (
    <Tag
      className={cn(
        "rounded-2xl border border-stone-200 bg-white p-6 shadow-sm shadow-stone-900/[0.03] sm:p-7",
        className
      )}
    >
      {children}
    </Tag>
  );
}

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "carbon" | "silicon" | "coupled" | "warn";
}) {
  const tones: Record<string, string> = {
    neutral: "bg-stone-100 text-stone-700 ring-stone-200",
    carbon: "bg-amber-50 text-amber-800 ring-amber-200",
    silicon: "bg-indigo-50 text-indigo-800 ring-indigo-200",
    coupled: "bg-teal-50 text-teal-800 ring-teal-200",
    warn: "bg-rose-50 text-rose-800 ring-rose-200",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wide ring-1 ring-inset",
        tones[tone]
      )}
    >
      {children}
    </span>
  );
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setState("done");
    } catch {
      setState("error");
    }
    window.setTimeout(() => setState("idle"), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-indigo-700"
    >
      {state === "done" ? "Copied" : state === "error" ? "Copy failed" : label}
    </button>
  );
}
