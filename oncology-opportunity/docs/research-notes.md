# Research record — Oncology Opportunity

## Scope

Ethan approved an application plus a downloadable report, with an oncology opportunity focus, a visible source-call-to-build first step, mock Medisolv inputs with cited public research, and filter-and-prioritize interactions. The requested delivery window is December 15, 2026 at 12:00 EST.

## Public sources consulted

All pages below were fetched on December 14, 2026. The application stores the resulting facts as deterministic content; it does not make live requests to these services.

### CMS — Enhancing Oncology Model

URL: https://www.cms.gov/priorities/innovation/innovation-models/enhancing-oncology-model

Facts used:

- EOM is a nationwide voluntary payment model for oncology practices caring for Medicare beneficiaries receiving systemic chemotherapy for seven specified cancers.
- The model began July 1, 2023. A second cohort was added July 1, 2025. Both cohorts end June 30, 2030.
- EOM uses two-sided risk and six-month episodes of care.
- The model page lists 23 physician group practices and one commercial payer, more than 2,000 practitioners, and more than 300 sites of care as current participants.
- Required activities include quality, clinical, and sociodemographic data submission, electronic patient-reported outcomes, health-related social-needs screening, and use of data for continuous quality improvement.

### CMS — Second EOM evaluation

URL: https://www.cms.gov/priorities/innovation/data-and-reports/2026/eom-second-eval-rpt-aag

The page released the second annual evaluation on November 24, 2026. The evaluation covers performance periods 1–3 (July 2023–December 2024), with net-spending impacts for PP1.

Facts used:

- The evaluation reached 44 oncology practices, 561 sites of care, and 39,301 patients.
- Seventy percent of practices had prior Oncology Care Model experience.
- EOM reduced total per-episode spending by $1,010 and systemic cancer-therapy spending by $908 in PP1–PP3.
- PP1 gross savings were estimated at $18.9M. Incentive payments exceeded savings, producing an estimated $13.2M net loss to Medicare that was not statistically significant.
- The evaluation did not find measurable improvement in the targeted quality domains, acute-care utilization, or end-of-life outcomes in PP1–PP3.

The current-participant count on the model page and the evaluation cohort count describe different populations and dates. The app labels them separately rather than combining them.

### CMS — Oncology Care Model

URL: https://www.cms.gov/priorities/innovation/innovation-models/oncology-care

Fact used: OCM ran from July 1, 2016 through June 30, 2022, and EOM builds on its design.

### eCQI Resource Center — CMS130v13

URL: https://ecqi.healthit.gov/ecqm/ec/2025/cms0130v13

Facts used: Colorectal Cancer Screening is CMS eCQM ID CMS130v13 and MIPS Quality ID 113. The measure steward is NCQA. It is a proportion process measure covering appropriate screening for adults aged 45–75.

### Medisolv product pages

URLs:

- https://www.medisolv.com/solutions
- https://medisolv.com/modeliq

Facts used: Medisolv's published portfolio includes eCQM reporting, abstracted measures, MIPS and ACO APP reporting, QualityIQ, ModelIQ, clinical registries, and PRO-PM Plus. ModelIQ is described as connecting quality and cost to understand financial risk and improve performance.

### Source call

URL: https://app.fireflies.ai/view/01M9DST46D8DDVSCJ6GJEJHRHJ

The December 11, 2026 call with Pradeep Veeraballe is the source of the product request. The app quotes the request and shows the extracted requirements as the first workspace step.

## Illustrative inputs

Three customer/competitive signals are explicitly marked **Illustrative signal** in the data and UI. They show how internal evidence would attach to a roadmap decision. They are not represented as actual Medisolv customer data, Jira data, Gong data, or production metrics.

## Build verification

- `npm run build` — passed on Next.js 16.5.1.
- `npm audit --audit-level=moderate` — zero vulnerabilities after the Next.js upgrade.
- Reference validation — all 16 signal source links, opportunity links, and scoring presets passed.
- Browser checks — overview render, evidence search and input-type filters, roadmap preset re-ranking, source view, and HTML report download passed.
