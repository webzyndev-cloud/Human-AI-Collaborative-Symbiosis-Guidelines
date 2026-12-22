// Shared, source-grounded content for the Hybrid Cognitive Workflows portal.
// Framework concepts: Suhaimi (2026), "Bio-Silicon Synaptism", Zenodo, DOI 10.5281/zenodo.25536954.
// Empirical figures: Vaccaro, Almaatouq & Malone (2024), Nature Human Behaviour 8(12), 2293-2303.

export const PORTAL_TITLE =
  "Hybrid Cognitive Workflows: Human-AI Symbiosis in Complex Information Environments";

export const REF_TOKEN = "REF: 26270x2048rsa1988-H";
export const SOURCE_REF = "REF: 26270x2048rsa1988";

export const AUTHOR = "Faiz bin Suhaimi";
export const AUTHOR_AFFILIATION = "Independent Cognitive Cybernetics Researcher";
export const ORCID = "0009-0007-9023-5370";
export const ORCID_URL = "https://orcid.org/0009-0007-9023-5370";
export const DOI = "10.5281/zenodo.25536954";
export const DOI_URL = "https://doi.org/10.5281/zenodo.25536954";
export const SOURCE_TITLE =
  "Bio-Silicon Synaptism: An Ontological Framework for Human-AI Co-Evolution";

export const VACCARO_DOI_URL = "https://doi.org/10.1038/s41562-024-02024-1";

export const APA_CITATION = `Suhaimi, F. b. (2026). Bio-Silicon Synaptism: An ontological framework for human-AI co-evolution. Zenodo. ${DOI_URL}`;

export const BIBTEX_CITATION = `@misc{suhaimi2026biosilicon,
  title        = {Bio-Silicon Synaptism: An Ontological Framework for Human-AI Co-Evolution},
  author       = {Suhaimi, Faiz bin},
  year         = {2026},
  month        = dec,
  doi          = {10.5281/zenodo.25536954},
  publisher    = {Zenodo},
  orcid        = {${ORCID}},
  url          = {${DOI_URL}},
  note         = {${REF_TOKEN}}
}`;

export const NAV_ITEMS = [
  { id: "evidence", label: "01 Evidence" },
  { id: "tenets", label: "02 Tenets" },
  { id: "practice", label: "03 Practice" },
  { id: "architecture", label: "04 Architecture" },
  { id: "limitations", label: "05 Limits" },
  { id: "checklist", label: "06 Protocol" },
  { id: "citation", label: "Cite" },
];

export const STAT_STRIP = [
  { value: "106", label: "experimental studies synthesised" },
  { value: "370", label: "effect sizes analysed (2020 to mid-2023)" },
  { value: "58%", label: "of human-AI systems underperformed the better single agent (213 of 370)" },
  { value: "g = \u22120.23", label: "pooled human-AI synergy, 95% CI \u22120.39 to \u22120.07" },
];

export interface ForestRow {
  label: string;
  g: number;
  lo: number;
  hi: number;
  note?: string;
}

export const SYNERGY_ROWS: ForestRow[] = [
  { label: "Pooled, all effect sizes", g: -0.23, lo: -0.39, hi: -0.07 },
  { label: "Decision tasks (finite option set)", g: -0.27, lo: -0.44, hi: -0.1 },
  { label: "Creation tasks (open-ended output)", g: 0.19, lo: -0.09, hi: 0.48, note: "n.s." },
  { label: "Human alone outperformed AI alone", g: 0.46, lo: 0.28, hi: 0.66 },
  { label: "AI alone outperformed human alone", g: -0.54, lo: -0.71, hi: -0.37 },
];

export const AUGMENTATION_ROWS: ForestRow[] = [
  { label: "Pooled, human-AI vs. human alone", g: 0.64, lo: 0.53, hi: 0.74 },
  { label: "Where AI alone outperformed human alone", g: 0.74, lo: 0.63, hi: 0.85 },
];

export interface Tenet {
  no: string;
  name: string;
  summary: string;
  guideline: string;
  practical?: string;
}

export const TENETS: Tenet[] = [
  {
    no: "I",
    name: "Hybrid Co-Activation",
    summary:
      "Human domain intuition and automated retrieval evaluate an identical problem manifold concurrently, replacing passive task delegation with synchronous interactive iteration.",
    guideline: "Work the problem in parallel with the model. Do not hand off and wait.",
  },
  {
    no: "II",
    name: "Spike-Timing Alignment & Context Framing",
    summary:
      "Process order matters. Rigorous human problem formulation and boundary setting should precede automated inference.",
    guideline: "Frame objectives and constraints before the first inference.",
    practical: "Pre-Synaptic Specification",
  },
  {
    no: "III",
    name: "Bidirectional In-Context Dynamics",
    summary:
      "Model parameters stay static during inference (\u0394\u03b8 = 0). Adaptation is carried by transient in-context activations, and regular structured exchange scaffolds human formal reasoning.",
    guideline: "Treat every prompt turn as cognitive scaffolding, and keep the record outside the model.",
    practical: "Continuous In-Context Iteration",
  },
  {
    no: "IV",
    name: "Boundary Maintenance via Selective Automation",
    summary:
      "Computational parsing is assigned to silicon. Critical validation, counterfactual reasoning and normative judgment are deliberately exercised and maintained by carbon.",
    guideline: "Delegate the mechanical. Reserve the judgment.",
    practical: "Boundary Defense",
  },
  {
    no: "V",
    name: "Emergent Collaborative Assemblies Under Conditioned Constraints",
    summary:
      "Collaborative superiority is not inevitable. Gains are plausible under specific configurations, particularly high-entropy exploratory analysis with expert human oversight.",
    guideline: "Earn collaborative gains by design. Measure them rather than assume them.",
  },
];

export interface MitigationRow {
  failure: string;
  countermeasure: string;
  tenet: string;
}

export const MITIGATION_ROWS: MitigationRow[] = [
  {
    failure: "Communication overhead between partners (Tenet V)",
    countermeasure:
      "Pre-synaptic specification: objectives and boundaries are shared before inference, so both partners work on one problem manifold.",
    tenet: "II, I",
  },
  {
    failure: "Misplaced trust in model output (Tenet V)",
    countermeasure:
      "Boundary defense: verification, counterfactual testing and final claims stay with the human evaluator.",
    tenet: "IV",
  },
  {
    failure: "Mutual error amplification across turns (Tenet V)",
    countermeasure:
      "Continuous in-context iteration with explicit checkpoints, so errors are caught inside the loop rather than inherited by the next turn.",
    tenet: "III",
  },
  {
    failure: "Performance loss when AI outperforms the human alone (Vaccaro et al., 2024)",
    countermeasure:
      "Human role is defined as fit-for-purpose evaluator under stated constraints, not a pass-through for model output.",
    tenet: "V, IV",
  },
];

export const SPEC_FIELDS = [
  { key: "objective", label: "Objective", hint: "What must be learned, produced or decided?" },
  { key: "decision", label: "Decision supported", hint: "Who acts on the output, and what do they do with it?" },
  { key: "boundaries", label: "Boundary constraints", hint: "Scope, time window, formats, permitted sources." },
  { key: "exclusions", label: "Explicit exclusions", hint: "Claims, sources or framings the output must not use." },
  { key: "priors", label: "Prior human hypothesis", hint: "Your unassisted first view, written before querying." },
  { key: "criteria", label: "Acceptance criteria", hint: "How will you know the output is good enough?" },
  { key: "verification", label: "Carbon-only verification plan", hint: "What will you check by hand, without the model?" },
] as const;

export type SpecKey = (typeof SPEC_FIELDS)[number]["key"];

export interface TriageTask {
  id: string;
  task: string;
  suggested: "silicon" | "carbon";
  critical: boolean;
  rationale: string;
}

export const TRIAGE_TASKS: TriageTask[] = [
  {
    id: "t1",
    task: "Reformat a reference list to a journal style",
    suggested: "silicon",
    critical: false,
    rationale: "Mechanical compilation, verifiable by inspection.",
  },
  {
    id: "t2",
    task: "Draft boilerplate analysis code",
    suggested: "silicon",
    critical: false,
    rationale: "Mechanical. Verify output against a known test case.",
  },
  {
    id: "t3",
    task: "Cluster 60 documents by theme",
    suggested: "silicon",
    critical: false,
    rationale: "High-dimensional retrieval. Spot-check a random sample.",
  },
  {
    id: "t4",
    task: "Generate alternative framings to explore",
    suggested: "silicon",
    critical: false,
    rationale: "Exploratory search. Keep human validation of every framing.",
  },
  {
    id: "t5",
    task: "Form an initial hypothesis before querying the model",
    suggested: "carbon",
    critical: true,
    rationale: "Unassisted first pass preserves independent judgment.",
  },
  {
    id: "t6",
    task: "Judge the credibility and provenance of key sources",
    suggested: "carbon",
    critical: true,
    rationale: "Requires situated stakes and evaluation (evaluative module).",
  },
  {
    id: "t7",
    task: "Stress-test the conclusion with counterfactuals",
    suggested: "carbon",
    critical: true,
    rationale: "Counterfactual reasoning is reserved for the human (Tenet IV).",
  },
  {
    id: "t8",
    task: "Decide trade-offs involving values or ethics",
    suggested: "carbon",
    critical: true,
    rationale: "Normative judgment is not delegable.",
  },
  {
    id: "t9",
    task: "Approve claims before they reach stakeholders",
    suggested: "carbon",
    critical: true,
    rationale: "Final accountability remains with the human.",
  },
];

export const LOOP_STAGES = [
  {
    name: "Frame",
    substrate: "Carbon",
    action:
      "State the objective, boundary constraints and acceptance criteria before inference. This is the pre-synaptic step.",
    tenet: "Tenet II",
  },
  {
    name: "Generate",
    substrate: "Silicon",
    action:
      "Run inference against the framed brief. Request candidates, structured drafts or retrieved material, not verdicts.",
    tenet: "Tenet III",
  },
  {
    name: "Evaluate",
    substrate: "Carbon",
    action:
      "Check each output against the criteria and sources. Mark explicitly which claims were independently verified.",
    tenet: "Tenet IV",
  },
  {
    name: "Revise",
    substrate: "Both",
    action:
      "Feed corrections back into the same context. Weights are unchanged (\u0394\u03b8 = 0), so the correction lives only in the context window.",
    tenet: "Tenet III",
  },
  {
    name: "Externalise",
    substrate: "Carbon",
    action:
      "Record decisions, corrections and rejected outputs outside the model. This log is the durable memory of the workflow.",
    tenet: "Clark & Chalmers, 1998",
  },
];

export const TAXONOMY_ROWS = [
  {
    attribute: "Physical substrate",
    carbon: "Lipid membranes, ionic channels, chemical synapses",
    silicon: "Silicon FinFET/GAAFET electronic logic gates",
    coupled: "Coupled bi-directional human-machine loop",
  },
  {
    attribute: "Power profile",
    carbon: "~20 W (metabolic glucose supply)",
    silicon: "~300 to 1,200+ W per discrete accelerator module",
    coupled: "Asymmetric coupling: low-power steering, scaled matrix compute",
  },
  {
    attribute: "Transmission dynamics",
    carbon: "Conduction 0.5 to 120 m/s; synaptic delay ~1 to 5 ms",
    silicon: "Signal velocity: a fraction of c across electronic interconnects",
    coupled: "Synchronised exchange, paced by biological cognition",
  },
  {
    attribute: "Vulnerability profile",
    carbon: "Attention fatigue, working-memory bottlenecks",
    silicon: "Stochastic hallucinations, context compression limits",
    coupled: "Coordination friction, domain skill atrophy",
  },
  {
    attribute: "Operational adaptation",
    carbon: "Structural plasticity (LTP/LTD), neurogenesis",
    silicon: "Inference KV-cache dynamic updates (weights fixed, \u0394\u03b8 = 0)",
    coupled: "In-context scaffolding: task mental models \u2194 prompt context",
  },
  {
    attribute: "Primary role",
    carbon: "Normative framing, goal setting, validation",
    silicon: "High-dimensional syntactic extraction and search",
    coupled: "Distributed functional cognitive system",
  },
];

export const RESEARCH_QUESTIONS = [
  {
    id: "RQ1",
    question:
      "Does synchronous iterative collaboration outperform passive automated delegation and unassisted baselines on objective task accuracy?",
  },
  {
    id: "RQ2",
    question:
      "Does comprehensive pre-synaptic specification reduce task drift and error rates relative to unstructured prompting?",
  },
  {
    id: "RQ3",
    question:
      "Does boundary defense preserve error-detection rates and biological skill retention relative to passive delegation over time?",
  },
  {
    id: "RQ4",
    question:
      "Under which task configurations, particularly high-entropy exploratory analysis with expert oversight, do collaborative assemblies exceed the best solo agent?",
  },
];

export const LIMITATIONS = [
  "The framework is conceptual and has not been subjected to controlled empirical trials (source PDF, Section 6).",
  "The Hebbian and STDP mapping is an organising cybernetic analogy, not a demonstrated equivalence across biological and semiconductor physics.",
  "Human-AI collaboration does not universally guarantee synergy and can introduce coordination loss or cognitive complacency (Vaccaro et al., 2024).",
  "The meta-analytic evidence is subject to possible publication bias and to variation in study designs.",
  "Evidence on predetermined delegation of separate subtasks is thin: only 3 of more than 100 experiments, with a pooled synergy of g = 0.22 that is not statistically significant (95% CI \u22120.42 to 0.87).",
];

export const CHECKLIST = [
  {
    phase: "Before inference",
    tag: "Pre-synaptic",
    items: [
      "Objective and decision supported are written down",
      "Boundary constraints and explicit exclusions are declared",
      "An unassisted first hypothesis is recorded",
      "Acceptance criteria are defined before querying",
      "A carbon-only verification plan is committed",
    ],
  },
  {
    phase: "During iteration",
    tag: "In-context",
    items: [
      "Each output is checked against criteria, not only for plausibility",
      "Corrections are fed back into the same context",
      "No reserved-judgment task has been delegated",
      "Rejected outputs and reasons are logged outside the model",
    ],
  },
  {
    phase: "After delivery",
    tag: "Retention",
    items: [
      "Claims verified by hand are distinguished from claims accepted on trust",
      "Errors caught by the human evaluator are recorded",
      "An unassisted task is periodically practised to check skill retention",
    ],
  },
];

export const REFERENCES = [
  "Bi, G. Q., & Poo, M. M. (1998). Synaptic modifications in cultured hippocampal neurons: Dependence on spike timing, synaptic strength, and postsynaptic cell type. Journal of Neuroscience, 18(24), 10464\u201310472.",
  "Clark, A., & Chalmers, D. (1998). The extended mind. Analysis, 58(1), 7\u201319.",
  "Gazzaniga, M. S. (2000). Cerebral specialization and interhemispheric communication: Does the corpus callosum enable the human condition? Brain, 123(7), 1293\u20131326.",
  "Hebb, D. O. (1949). The organization of behavior: A neuropsychological theory. John Wiley & Sons.",
  "Licklider, J. C. R. (1960). Man-computer symbiosis. IRE Transactions on Human Factors in Electronics, (1), 4\u201311.",
  "Markram, H., L\u00fcbke, J., Frotscher, M., & Sakmann, B. (1997). Regulation of synaptic efficacy by coincidence of postsynaptic APs and EPSPs. Science, 275(5297), 213\u2013215.",
  "Shatz, C. J. (1992). The developing brain. Scientific American, 267(3), 60\u201367.",
  "Sperry, R. W. (1968). Hemisphere deconnection and unity in conscious awareness. American Psychologist, 23(10), 723\u2013733.",
  "Suhaimi, F. b. (2026). Bio-Silicon Synaptism: An ontological framework for human-AI co-evolution. Zenodo. https://doi.org/10.5281/zenodo.25536954",
  "Turrigiano, G. G., Leslie, K. R., Desai, N. S., Rutherford, L. C., & Nelson, S. B. (1998). Activity-dependent scaling of quantal amplitude in neocortical neurons. Nature, 391(6670), 892\u2013896.",
  "Vaccaro, M., Almaatouq, A., & Malone, T. (2024). When combinations of humans and AI are useful: A systematic review and meta-analysis. Nature Human Behaviour, 8(12), 2293\u20132303. https://doi.org/10.1038/s41562-024-02024-1",
  "Wiener, N. (1948). Cybernetics: Or control and communication in the animal and the machine. MIT Press.",
];
