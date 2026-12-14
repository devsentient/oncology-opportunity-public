export type Source = {
  id: string;
  title: string;
  publisher: string;
  published: string;
  url: string;
  accessed: string;
  note: string;
};

export type Signal = {
  id: string;
  title: string;
  sourceId: string;
  sourceLabel: string;
  theme: 'Regulatory' | 'Customer' | 'Market' | 'Competitive' | 'Product';
  kind: 'Public evidence' | 'Illustrative signal';
  date: string;
  excerpt: string;
  implication: string;
  linkedOpportunities: string[];
  confidence: 'High' | 'Medium' | 'Illustrative';
};

export type Opportunity = {
  id: string;
  name: string;
  short: string;
  description: string;
  owner: string;
  horizon: 'Near term' | 'Mid term' | 'Long term';
  impact: number;
  confidence: number;
  effort: number;
  strategicFit: number;
  evidence: string[];
  rationale: string;
  nextStep: string;
};

export const sources: Source[] = [
  {
    id: 'cms-eom',
    title: 'EOM (Enhancing Oncology Model)',
    publisher: 'Centers for Medicare & Medicaid Services',
    published: 'Model page, accessed 2026-12-14',
    url: 'https://www.cms.gov/priorities/innovation/innovation-models/enhancing-oncology-model',
    accessed: '2026-12-14',
    note: 'Model design, cohorts, participant counts, and required data reporting.',
  },
  {
    id: 'cms-eom-eval',
    title: 'Enhancing Oncology Model: Evaluation of Performance Periods 1-3 (July 2023 - December 2024), Findings at a Glance',
    publisher: 'Centers for Medicare & Medicaid Services',
    published: 'Released 2026-11-24',
    url: 'https://www.cms.gov/priorities/innovation/data-and-reports/2026/eom-second-eval-rpt-aag',
    accessed: '2026-12-14',
    note: 'Second annual evaluation. Source of spending, reach, and quality findings.',
  },
  {
    id: 'cms-ocm',
    title: 'Oncology Care Model',
    publisher: 'Centers for Medicare & Medicaid Services',
    published: 'Model page, accessed 2026-12-14',
    url: 'https://www.cms.gov/priorities/innovation/innovation-models/oncology-care',
    accessed: '2026-12-14',
    note: 'OCM ran July 1, 2016 to June 30, 2022. EOM builds on its design.',
  },
  {
    id: 'ecqi-cms130',
    title: 'Colorectal Cancer Screening (CMS130v13)',
    publisher: 'eCQI Resource Center, HealthIT.gov',
    published: '2025 Reporting/Performance Period',
    url: 'https://ecqi.healthit.gov/ecqm/ec/2025/cms0130v13',
    accessed: '2026-12-14',
    note: 'CMS eCQM ID CMS130v13; MIPS Quality ID 113; steward NCQA; proportion process measure.',
  },
  {
    id: 'medisolv-solutions',
    title: 'Medisolv Quality Solutions',
    publisher: 'Medisolv',
    published: 'Product page, accessed 2026-12-14',
    url: 'https://www.medisolv.com/solutions',
    accessed: '2026-12-14',
    note: 'Current product portfolio: eCQM, MIPS, ACO APP, QualityIQ, ModelIQ, registries, PRO-PM Plus.',
  },
  {
    id: 'medisolv-modeliq',
    title: 'ModelIQ: CMS Payment Model Intelligence for Hospitals',
    publisher: 'Medisolv',
    published: 'Product page, accessed 2026-12-14',
    url: 'https://medisolv.com/modeliq',
    accessed: '2026-12-14',
    note: 'Connects quality and cost to understand financial risk and improve performance.',
  },
  {
    id: 'call-transcript',
    title: 'Pradeep (Medisolv) & Shakudo call',
    publisher: 'Fireflies transcript',
    published: '2026-12-11',
    url: 'https://app.fireflies.ai/view/01M9DST46D8DDVSCJ6GJEJHRHJ',
    accessed: '2026-12-14',
    note: 'Source of the product request. Customer statements are quoted from the call.',
  },
];

export const signals: Signal[] = [
  {
    id: 'sig-01',
    title: 'EOM runs to June 30, 2030 across two cohorts',
    sourceId: 'cms-eom',
    sourceLabel: 'CMS, EOM model page',
    theme: 'Regulatory',
    kind: 'Public evidence',
    date: 'Accessed 2026-12-14',
    excerpt: 'The model began on July 1, 2023 and added a second cohort on July 1, 2025. The first and second cohorts will run for seven and five years, respectively, both ending June 30, 2030.',
    implication: 'Oncology quality and cost measurement is a multi-year requirement, not a one-off program. Reporting infrastructure has a durable buyer.',
    linkedOpportunities: ['opp-eom-pack', 'opp-benchmark'],
    confidence: 'High',
  },
  {
    id: 'sig-02',
    title: 'EOM covers seven cancers under two-sided risk',
    sourceId: 'cms-eom',
    sourceLabel: 'CMS, EOM model page',
    theme: 'Regulatory',
    kind: 'Public evidence',
    date: 'Accessed 2026-12-14',
    excerpt: 'A nationwide voluntary payment model for Medicare beneficiaries receiving systemic chemotherapy for seven specific cancers: high-risk breast, lung, chronic leukemia, small intestine/colorectal, lymphoma, multiple myeloma, and high-risk prostate.',
    implication: 'Episode definitions and cancer-type stratification are the core data model. Generic hospital eCQM tooling does not cover this shape.',
    linkedOpportunities: ['opp-eom-pack', 'opp-benchmark'],
    confidence: 'High',
  },
  {
    id: 'sig-03',
    title: 'EOM requires quality, clinical, and sociodemographic data submission',
    sourceId: 'cms-eom',
    sourceLabel: 'CMS, EOM model page',
    theme: 'Regulatory',
    kind: 'Public evidence',
    date: 'Accessed 2026-12-14',
    excerpt: 'Practices are required to submit data on quality measures, clinical and sociodemographic data. CMS provides regular reports to model participants on spending, utilization, and quality performance, as well as associated claims data.',
    implication: 'The submission payload is broader than eCQMs. Clinical and sociodemographic capture is a distinct workstream.',
    linkedOpportunities: ['opp-eom-pack', 'opp-epro'],
    confidence: 'High',
  },
  {
    id: 'sig-04',
    title: 'ePROs and health-related social needs screening are new EOM activities',
    sourceId: 'cms-eom',
    sourceLabel: 'CMS, EOM model page',
    theme: 'Regulatory',
    kind: 'Public evidence',
    date: 'Accessed 2026-12-14',
    excerpt: 'Key changes include cancer type-specific benchmarking, stronger financial accountability, and new care transformation activities such as collection of electronic patient-reported outcomes (ePROs) and screening for health-related social needs (HRSNs).',
    implication: 'Adjacent to the existing PRO-PM Plus product. A natural extension rather than a new category.',
    linkedOpportunities: ['opp-epro', 'opp-eom-pack'],
    confidence: 'High',
  },
  {
    id: 'sig-05',
    title: 'EOM reduced per-episode spending by $1,010 in PP1-PP3',
    sourceId: 'cms-eom-eval',
    sourceLabel: 'CMS, second EOM evaluation (Nov 24, 2026)',
    theme: 'Market',
    kind: 'Public evidence',
    date: 'Released 2026-11-24',
    excerpt: 'In PP1-PP3, EOM reduced total spending per episode relative to the comparison group, driven by decreased spending on systemic cancer therapy: $1,010 total per-episode spending and $908 systemic cancer therapy spending.',
    implication: 'Cost performance is measurable and moving. Quality-plus-cost analytics is where the value story lives.',
    linkedOpportunities: ['opp-benchmark', 'opp-eom-pack'],
    confidence: 'High',
  },
  {
    id: 'sig-06',
    title: 'EOM reached 44 practices, 561 sites, 39,301 patients in PP1-PP3',
    sourceId: 'cms-eom-eval',
    sourceLabel: 'CMS, second EOM evaluation (Nov 24, 2026)',
    theme: 'Market',
    kind: 'Public evidence',
    date: 'Released 2026-11-24',
    excerpt: 'In the first three performance periods (PP1-PP3), EOM reached 44 oncology practices, 561 sites of care, and 39,301 patients. 70% of practices had OCM experience.',
    implication: 'The evaluated population is bounded. Model participants alone are a niche; the larger market is practices preparing for similar models.',
    linkedOpportunities: ['opp-benchmark'],
    confidence: 'High',
  },
  {
    id: 'sig-07',
    title: 'Gross savings were offset by incentive payments in PP1',
    sourceId: 'cms-eom-eval',
    sourceLabel: 'CMS, second EOM evaluation (Nov 24, 2026)',
    theme: 'Market',
    kind: 'Public evidence',
    date: 'Released 2026-11-24',
    excerpt: 'The evaluation estimated $18.9M in gross savings (total spending reduction) in PP1, but estimates include the possibility of spending increases and reductions (range: $2.5M increase to $40.4M reduction). Incentive payments exceeded savings, resulting in a non-statistically significant estimated net loss to Medicare of $13.2M.',
    implication: 'Buyers need to model their own net position, not just gross savings. A what-if reconciliation view is a concrete product gap.',
    linkedOpportunities: ['opp-benchmark'],
    confidence: 'High',
  },
  {
    id: 'sig-08',
    title: 'EOM has not yet produced measurable quality improvement',
    sourceId: 'cms-eom-eval',
    sourceLabel: 'CMS, second EOM evaluation (Nov 24, 2026)',
    theme: 'Market',
    kind: 'Public evidence',
    date: 'Released 2026-11-24',
    excerpt: 'In PP1-PP3, EOM did not reduce acute care utilization due to cancer therapy-related symptoms and complications relative to the comparison group, and has not yet led to measurable improvements in end-of-life care outcomes such as hospice use.',
    implication: 'Cost moved before quality did. A product that closes the quality gap has a clearer claim than another cost dashboard.',
    linkedOpportunities: ['opp-epro', 'opp-eom-pack'],
    confidence: 'High',
  },
  {
    id: 'sig-09',
    title: 'Oncology eCQMs are preventive-screening measures, not treatment measures',
    sourceId: 'ecqi-cms130',
    sourceLabel: 'eCQI Resource Center',
    theme: 'Regulatory',
    kind: 'Public evidence',
    date: '2025 Reporting/Performance Period',
    excerpt: 'CMS130v13 Colorectal Cancer Screening: percentage of adults 45-75 years of age who had appropriate screening for colorectal cancer. MIPS Quality ID 113; measure steward NCQA; proportion process measure.',
    implication: 'The eCQM library covers screening. Treatment-episode quality in EOM is a different measure set and a different data problem.',
    linkedOpportunities: ['opp-eom-pack'],
    confidence: 'High',
  },
  {
    id: 'sig-10',
    title: 'Medisolv already sells quality-plus-cost intelligence',
    sourceId: 'medisolv-modeliq',
    sourceLabel: 'Medisolv, ModelIQ product page',
    theme: 'Product',
    kind: 'Public evidence',
    date: 'Accessed 2026-12-14',
    excerpt: 'ModelIQ: connect quality and cost to understand financial risk and improve performance. QualityIQ: understand your entire health system\'s performance in a single view.',
    implication: 'The oncology opportunity extends an existing product motion. Positioning should be "ModelIQ for oncology episodes," not a standalone brand.',
    linkedOpportunities: ['opp-benchmark', 'opp-eom-pack'],
    confidence: 'High',
  },
  {
    id: 'sig-11',
    title: 'Medisolv portfolio already touches the required inputs',
    sourceId: 'medisolv-solutions',
    sourceLabel: 'Medisolv, Quality Solutions',
    theme: 'Product',
    kind: 'Public evidence',
    date: 'Accessed 2026-12-14',
    excerpt: 'Current portfolio includes eCQM Reporting, MIPS Reporting, ACO APP Reporting, QualityIQ, ModelIQ, Clinical Registries, and PRO-PM Plus for automated patient follow-up and documentation.',
    implication: 'The build is orchestration across existing assets. The gap is episode-level packaging, not net-new data capture.',
    linkedOpportunities: ['opp-eom-pack', 'opp-epro'],
    confidence: 'High',
  },
  {
    id: 'sig-12',
    title: 'Oncology expansion came from repeated customer conversations',
    sourceId: 'call-transcript',
    sourceLabel: 'Pradeep Veeraballe, CTO, Dec 11 call',
    theme: 'Customer',
    kind: 'Public evidence',
    date: '2026-12-11',
    excerpt: '"Oncology is something we are getting into right now. And oncology came from multiple different calls talking to multiple different customers... what is there in the market that is missing that we need to tap into? ... Now all of that is actually feeding into our roadmap."',
    implication: 'The demand signal is real and customer-led. The opportunity framing should start from customer evidence, not from a market-size estimate.',
    linkedOpportunities: ['opp-eom-pack', 'opp-signal'],
    confidence: 'High',
  },
  {
    id: 'sig-13',
    title: 'Customer evidence reaches the roadmap manually today',
    sourceId: 'call-transcript',
    sourceLabel: 'Pradeep Veeraballe, CTO, Dec 11 call',
    theme: 'Customer',
    kind: 'Public evidence',
    date: '2026-12-11',
    excerpt: '"That had to be, like for example, manually done... That could come from a lot of sales calls or customer success teams in their weekly calls... they say this is the gap. Now all of that is actually feeding into our roadmap."',
    implication: 'The prioritization layer is as valuable as the research. Evidence must stay attached to each roadmap item.',
    linkedOpportunities: ['opp-signal'],
    confidence: 'High',
  },
  {
    id: 'sig-14',
    title: 'Illustrative: five accounts ask for episode-level cost and quality in one view',
    sourceId: 'call-transcript',
    sourceLabel: 'Illustrative customer signal',
    theme: 'Customer',
    kind: 'Illustrative signal',
    date: 'Illustrative, not observed',
    excerpt: 'Illustrative signal for product evaluation: five oncology accounts describe reconciling CMS feedback reports with internal quality data by hand, and ask for a single episode-level view.',
    implication: 'Supports the benchmarking opportunity. Replace with real CRM and call evidence before any investment decision.',
    linkedOpportunities: ['opp-benchmark'],
    confidence: 'Illustrative',
  },
  {
    id: 'sig-15',
    title: 'Illustrative: ePRO completion is the most common operational blocker',
    sourceId: 'call-transcript',
    sourceLabel: 'Illustrative customer signal',
    theme: 'Customer',
    kind: 'Illustrative signal',
    date: 'Illustrative, not observed',
    excerpt: 'Illustrative signal for product evaluation: practices report that patient-reported outcome completion rates fall after the first treatment cycle, which limits the usability of the data for quality reporting.',
    implication: 'Supports an ePRO follow-up workstream tied to PRO-PM Plus. Needs validation against real completion data.',
    linkedOpportunities: ['opp-epro'],
    confidence: 'Illustrative',
  },
  {
    id: 'sig-16',
    title: 'Illustrative: buyers compare against general oncology analytics vendors',
    sourceId: 'call-transcript',
    sourceLabel: 'Illustrative competitive signal',
    theme: 'Competitive',
    kind: 'Illustrative signal',
    date: 'Illustrative, not observed',
    excerpt: 'Illustrative signal for product evaluation: buyers describe evaluating general oncology analytics and care-management platforms, and none of those evaluations mention CMS quality reporting as a strength.',
    implication: 'Differentiation should be regulatory reporting plus cost, not another oncology analytics dashboard. Requires a structured competitive review before use.',
    linkedOpportunities: ['opp-eom-pack', 'opp-benchmark'],
    confidence: 'Illustrative',
  },
];

export const opportunities: Opportunity[] = [
  {
    id: 'opp-eom-pack',
    name: 'Oncology episode reporting pack',
    short: 'EOM-ready submission and reconciliation',
    description: 'Package episode attribution, cancer-type stratification, quality and clinical data submission, and CMS feedback reconciliation into one oncology workflow.',
    owner: 'Quality Reporting',
    horizon: 'Near term',
    impact: 9,
    confidence: 8,
    effort: 6,
    strategicFit: 10,
    evidence: ['sig-01', 'sig-02', 'sig-03', 'sig-09', 'sig-11', 'sig-12'],
    rationale: 'Directly extends the core eCQM reporting franchise into the EOM data shape. Regulatory pull is explicit and dated.',
    nextStep: 'Map the EOM submission specification against current eCQM and registry data models. Name the gaps field by field.',
  },
  {
    id: 'opp-benchmark',
    name: 'Oncology cost and quality benchmarking',
    short: 'ModelIQ for oncology episodes',
    description: 'Combine episode spending, systemic therapy cost, and quality outcomes in one view, with a what-if reconciliation against incentive payments.',
    owner: 'ModelIQ',
    horizon: 'Near term',
    impact: 8,
    confidence: 7,
    effort: 5,
    strategicFit: 9,
    evidence: ['sig-05', 'sig-06', 'sig-07', 'sig-10', 'sig-14'],
    rationale: 'CMS showed gross savings offset by incentive payments. Buyers need to see their net position, not only gross cost reduction.',
    nextStep: 'Prototype the net-position view with one practice\'s CMS feedback report and test it with two ModelIQ customers.',
  },
  {
    id: 'opp-epro',
    name: 'ePRO and HRSN capture for oncology',
    short: 'Extend PRO-PM Plus to EOM activities',
    description: 'Collect electronic patient-reported outcomes and health-related social needs screening across the episode, with follow-up automation to protect completion rates.',
    owner: 'PRO-PM Plus',
    horizon: 'Mid term',
    impact: 7,
    confidence: 6,
    effort: 4,
    strategicFit: 8,
    evidence: ['sig-04', 'sig-08', 'sig-11', 'sig-15'],
    rationale: 'EOM names ePROs and HRSN screening as new activities, and quality has not improved yet. Adjacent to an existing product.',
    nextStep: 'Validate completion-rate drop-off with real PRO-PM Plus data before sizing the build.',
  },
  {
    id: 'opp-signal',
    name: 'Customer signal to roadmap traceability',
    short: 'Evidence attached to every priority',
    description: 'Keep the source call, account, and evidence excerpt attached to each roadmap candidate so prioritization is auditable and repeatable.',
    owner: 'Product Operations',
    horizon: 'Near term',
    impact: 6,
    confidence: 9,
    effort: 2,
    strategicFit: 7,
    evidence: ['sig-12', 'sig-13'],
    rationale: 'Pradeep described the manual path from sales and customer-success calls into the roadmap. Lowest effort, immediate internal value.',
    nextStep: 'Instrument the existing intake so every roadmap candidate carries at least one linked customer excerpt.',
  },
];

export const weightPresets = [
  { id: 'balanced', label: 'Balanced', impact: 35, confidence: 25, effort: 15, strategicFit: 25, note: 'Default view. Weighs value and evidence together.' },
  { id: 'regulatory', label: 'Regulatory pull', impact: 25, confidence: 20, effort: 10, strategicFit: 45, note: 'Prioritizes fit with the core reporting franchise.' },
  { id: 'speed', label: 'Speed to value', impact: 25, confidence: 20, effort: 40, strategicFit: 15, note: 'Prioritizes low-effort, fast-validation work.' },
  { id: 'evidence', label: 'Evidence first', impact: 20, confidence: 50, effort: 10, strategicFit: 20, note: 'Prioritizes the best-evidenced opportunities.' },
] as const;

export type Weights = { impact: number; confidence: number; effort: number; strategicFit: number };

export function scoreOpportunity(opp: Opportunity, w: Weights): number {
  const total = w.impact + w.confidence + w.effort + w.strategicFit;
  if (total === 0) return 0;
  const effortScore = 11 - opp.effort;
  const raw = (opp.impact * w.impact + opp.confidence * w.confidence + effortScore * w.effort + opp.strategicFit * w.strategicFit) / total;
  return Math.round(raw * 10) / 10;
}

export const callRequest = {
  speaker: 'Pradeep Veeraballe, CTO, Medisolv',
  date: 'December 11, 2026',
  duration: '52 minutes',
  quote: 'For the demo, use Medisolv use cases... what are the gaps for Medisolv? What is the market addressable opportunities for Medisolv... ultimately that research would depend on our custom data, which is again, where is our product roadmap, how should that influence the product roadmap?',
  extracted: [
    { label: 'Research the opportunity', detail: 'Market gaps, addressable opportunities, customers, competitors, and CMS regulatory or quality-measurement changes.' },
    { label: 'Anchor on oncology', detail: 'Oncology is the active expansion area Pradeep named, and it came from repeated customer conversations.' },
    { label: 'Connect to the roadmap', detail: 'Research must end in prioritization, not stop at a market summary.' },
    { label: 'Keep the evidence attached', detail: 'Customer calls and internal tools are the intended sources. Public and mock data stand in for this build.' },
  ],
};
