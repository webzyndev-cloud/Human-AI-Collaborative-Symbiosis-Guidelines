import { useMemo, useState } from "react";
import { TRIAGE_TASKS, type TriageTask } from "../data/content";
import { Badge, Card } from "./ui";

type Assignment = "silicon" | "carbon";

export default function BoundaryTriage() {
  const [assign, setAssign] = useState<Record<string, Assignment>>(() =>
    Object.fromEntries(TRIAGE_TASKS.map((t) => [t.id, t.suggested]))
  );

  const stats = useMemo(() => {
    const delegated = TRIAGE_TASKS.filter((t) => assign[t.id] === "silicon");
    const reserved = TRIAGE_TASKS.filter((t) => assign[t.id] === "carbon");
    const breaches = delegated.filter((t) => t.critical);
    const reservedCritical = reserved.filter((t) => t.critical).length;
    return {
      delegated,
      reserved,
      breaches,
      reservedCritical,
      ratio: delegated.length / TRIAGE_TASKS.length,
    };
  }, [assign]);

  const setTask = (task: TriageTask, value: Assignment) =>
    setAssign((prev) => ({ ...prev, [task.id]: value }));

  const status = (() => {
    if (stats.breaches.length > 0) {
      return {
        tone: "warn" as const,
        title: "Boundary breach",
        body: `${stats.breaches.length} critical-judgment task${stats.breaches.length > 1 ? "s are" : " is"} delegated to silicon. Restore unassisted carbon review before proceeding.`,
      };
    }
    if (stats.reservedCritical === 0) {
      return {
        tone: "warn" as const,
        title: "Complacency risk",
        body: "No critical-judgment task is reserved for the human. The workflow has no independent checkpoint.",
      };
    }
    if (stats.ratio > 0.7) {
      return {
        tone: "neutral" as const,
        title: "High delegation ratio",
        body: "Most tasks are delegated. Confirm that the reserved set still covers every judgment step.",
      };
    }
    return {
      tone: "coupled" as const,
      title: "Boundary intact",
      body: "Mechanical compilation is delegated, and judgment remains with the human evaluator.",
    };
  })();

  const statusStyles = {
    warn: "border-rose-200 bg-rose-50 text-rose-900",
    neutral: "border-stone-200 bg-stone-50 text-stone-800",
    coupled: "border-teal-200 bg-teal-50 text-teal-900",
  } as const;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-stretch">
        <div className={`rounded-2xl border p-5 ${statusStyles[status.tone]}`} role="status" aria-live="polite">
          <p className="font-serif text-lg">{status.title}</p>
          <p className="mt-1 text-sm leading-relaxed opacity-90">{status.body}</p>
        </div>
        <div className="flex items-center gap-6 rounded-2xl border border-stone-200 bg-white px-6 py-5 shadow-sm shadow-stone-900/[0.03]">
          <div>
            <p className="font-serif text-3xl text-indigo-800">{stats.delegated.length}</p>
            <p className="font-mono text-[11px] uppercase tracking-wide text-stone-500">To silicon</p>
          </div>
          <div className="h-10 w-px bg-stone-200" />
          <div>
            <p className="font-serif text-3xl text-amber-800">{stats.reserved.length}</p>
            <p className="font-mono text-[11px] uppercase tracking-wide text-stone-500">Reserved</p>
          </div>
        </div>
      </div>

      <Card className="p-0 sm:p-0">
        <ul className="divide-y divide-stone-100">
          {TRIAGE_TASKS.map((task) => {
            const current = assign[task.id];
            const isBreach = current === "silicon" && task.critical;
            return (
              <li
                key={task.id}
                className={`flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7 ${isBreach ? "bg-rose-50/60" : ""}`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-stone-900">{task.task}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-stone-500">
                    {task.critical ? (
                      <span className="font-mono text-[10px] uppercase tracking-wide text-rose-700">Critical judgment · </span>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-wide text-indigo-700">Mechanical · </span>
                    )}
                    {task.rationale}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1 rounded-lg bg-stone-100 p-1" role="group" aria-label={`Assignment for: ${task.task}`}>
                  <button
                    type="button"
                    aria-pressed={current === "silicon"}
                    onClick={() => setTask(task, "silicon")}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${current === "silicon" ? "bg-indigo-700 text-white shadow-sm" : "text-stone-600 hover:text-stone-900"}`}
                  >
                    Silicon
                  </button>
                  <button
                    type="button"
                    aria-pressed={current === "carbon"}
                    onClick={() => setTask(task, "carbon")}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${current === "carbon" ? "bg-amber-700 text-white shadow-sm" : "text-stone-600 hover:text-stone-900"}`}
                  >
                    Carbon
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </Card>

      <div className="flex flex-wrap items-center gap-2 text-sm text-stone-600">
        <Badge tone="silicon">Silicon: compile and retrieve</Badge>
        <Badge tone="carbon">Carbon: judge and validate</Badge>
        <span className="text-xs">Suggested defaults follow Tenet IV. You may reassign any task.</span>
      </div>
    </div>
  );
}
