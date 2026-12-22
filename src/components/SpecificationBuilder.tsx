import { useMemo, useState } from "react";
import { REF_TOKEN, SPEC_FIELDS, type SpecKey } from "../data/content";
import { Badge, Card, CopyButton } from "./ui";

type SpecState = Record<SpecKey, string>;

const EMPTY: SpecState = {
  objective: "",
  decision: "",
  boundaries: "",
  exclusions: "",
  priors: "",
  criteria: "",
  verification: "",
};

const EXAMPLE: SpecState = {
  objective: "Assess whether three vendor incident reports support a claim of recurring root cause.",
  decision: "Whether to escalate the vendor review to the security committee this quarter.",
  boundaries: "Reports dated 2024 to 2026 only. Summaries of at most 300 words. Cite report section numbers.",
  exclusions: "Do not use vendor marketing material. Do not infer intent. Do not assume the cause is software.",
  priors: "I suspect a configuration change, not a code defect, based on the change log I skimmed.",
  criteria: "Each claim links to a report section. Contradictions between reports are listed, not smoothed over.",
  verification: "Re-read the root-cause sections of all three reports. Check the change-log dates by hand.",
};

export default function SpecificationBuilder() {
  const [spec, setSpec] = useState<SpecState>(EMPTY);

  const filled = SPEC_FIELDS.filter((f) => spec[f.key].trim().length > 0).length;
  const ready = filled === SPEC_FIELDS.length;

  const brief = useMemo(() => {
    const val = (k: SpecKey) => spec[k].trim() || "[NOT SPECIFIED]";
    const lines = [
      `PRE-SYNAPTIC BRIEF · ${REF_TOKEN}`,
      "",
      ...SPEC_FIELDS.map((f) => `${f.label.toUpperCase()}: ${val(f.key)}`),
    ];
    return lines.join("\n");
  }, [spec]);

  const update = (key: SpecKey, value: string) => setSpec((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl text-ink">Specification builder</h3>
            <p className="mt-1 text-sm text-stone-600">Complete the brief before any inference runs.</p>
          </div>
          <button
            type="button"
            onClick={() => setSpec(EXAMPLE)}
            className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
          >
            Load example
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {SPEC_FIELDS.map((field) => {
            const id = `spec-${field.key}`;
            const isFilled = spec[field.key].trim().length > 0;
            return (
              <div key={field.key}>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor={id} className="text-sm font-semibold text-stone-800">
                    {field.label}
                  </label>
                  <span
                    className={`font-mono text-[11px] uppercase tracking-wide ${isFilled ? "text-teal-700" : "text-stone-400"}`}
                  >
                    {isFilled ? "set" : "empty"}
                  </span>
                </div>
                <textarea
                  id={id}
                  rows={2}
                  value={spec[field.key]}
                  onChange={(e) => update(field.key, e.target.value)}
                  placeholder={field.hint}
                  className="mt-1.5 w-full resize-y rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                />
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="flex flex-col bg-stone-950 text-stone-200 ring-1 ring-stone-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <p className="font-mono text-xs uppercase tracking-wider text-stone-400">Generated brief</p>
            {ready ? <Badge tone="coupled">Ready for inference</Badge> : <Badge tone="warn">Hold inference</Badge>}
          </div>
          <CopyButton text={brief} label="Copy brief" />
        </div>

        <pre className="mt-5 flex-1 overflow-x-auto whitespace-pre-wrap break-words rounded-xl bg-black/40 p-5 font-mono text-[12.5px] leading-relaxed text-stone-200">
          {brief}
        </pre>

        <div className="mt-5">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wide text-stone-400">
            <span>Specification completeness</span>
            <span>
              {filled} / {SPEC_FIELDS.length}
            </span>
          </div>
          <div
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-stone-800"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={SPEC_FIELDS.length}
            aria-valuenow={filled}
            aria-label="Specification completeness"
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ${ready ? "bg-teal-400" : "bg-amber-400"}`}
              style={{ width: `${(filled / SPEC_FIELDS.length) * 100}%` }}
            />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-stone-400">
            {ready
              ? "All seven fields are set. Inference may proceed within the declared boundaries."
              : "Incomplete specifications invite next-token drift. Fill the remaining fields before querying the model."}
          </p>
        </div>
      </Card>
    </div>
  );
}
