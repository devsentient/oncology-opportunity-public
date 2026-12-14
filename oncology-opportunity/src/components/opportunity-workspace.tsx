'use client';

import { useMemo, useState } from 'react';
import {
  callRequest,
  opportunities,
  scoreOpportunity,
  signals,
  sources,
  weightPresets,
  type Opportunity,
  type Signal,
  type Weights,
} from '@/lib/data';

type Theme = Signal['theme'];
type View = 'overview' | 'evidence' | 'roadmap' | 'sources';
type KindFilter = 'All' | 'Public evidence' | 'Illustrative signal';

const initialWeights: Weights = { impact: 35, confidence: 25, effort: 15, strategicFit: 25 };
const weightLabels: Record<keyof Weights, string> = {
  impact: 'Impact',
  confidence: 'Evidence confidence',
  effort: 'Speed to value',
  strategicFit: 'Strategic fit',
};
const themeLabels: Record<Theme, string> = {
  Regulatory: 'Regulatory',
  Customer: 'Customer',
  Market: 'Market',
  Competitive: 'Competitive',
  Product: 'Product',
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  })[character] ?? character);
}

function reportHtml(ranked: Opportunity[], weights: Weights): string {
  const scoreRows = ranked.map((opportunity, index) => `
    <tr><td>${index + 1}</td><td><strong>${escapeHtml(opportunity.name)}</strong><br><span>${escapeHtml(opportunity.short)}</span></td><td>${scoreOpportunity(opportunity, weights).toFixed(1)}</td><td>${escapeHtml(opportunity.horizon)}</td></tr>`).join('');
  const signalRows = signals.map((signal) => `
    <article class="signal"><p class="eyebrow">${escapeHtml(signal.theme)} · ${escapeHtml(signal.kind)}</p><h3>${escapeHtml(signal.title)}</h3><p>${escapeHtml(signal.excerpt)}</p><p><strong>Implication:</strong> ${escapeHtml(signal.implication)}</p><p class="muted">${escapeHtml(signal.sourceLabel)} · ${escapeHtml(signal.date)}</p></article>`).join('');
  const sourceRows = sources.map((source) => `
    <li><strong>${escapeHtml(source.title)}</strong><br><span>${escapeHtml(source.publisher)} · ${escapeHtml(source.published)}</span><br><a href="${escapeHtml(source.url)}">${escapeHtml(source.url)}</a><p>${escapeHtml(source.note)}</p></li>`).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Oncology Opportunity | Medisolv</title><style>
    :root{font-family:Arial,Helvetica,sans-serif;color:#172b3a;background:#f5f7fa}body{max-width:1080px;margin:0 auto;padding:48px 32px;line-height:1.55}h1{font-size:38px;line-height:1.1;margin:8px 0 16px}h2{margin-top:40px;border-bottom:2px solid #16a394;padding-bottom:8px}h3{margin:8px 0}p{margin:8px 0}.eyebrow{font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#527080;font-weight:700}.muted,span{color:#607786}.hero{border-top:6px solid #16a394;border-bottom:1px solid #d6e0e5;padding:24px 0 28px}.callout{background:#eaf6f3;border-left:4px solid #16a394;padding:16px 20px;margin:20px 0}table{border-collapse:collapse;width:100%;background:white}th,td{text-align:left;border-bottom:1px solid #dce4e8;padding:12px 10px;vertical-align:top}th{background:#eaf0f3}.signal{background:white;border:1px solid #dce4e8;border-radius:8px;padding:16px;margin:12px 0;page-break-inside:avoid}li{margin:0 0 18px}a{color:#087d75;word-break:break-word}.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}.small{font-size:13px}@media print{body{padding:0;background:white}.signal{break-inside:avoid}h2{break-before:page}a{color:#172b3a}}
  </style></head><body>
    <header class="hero"><p class="eyebrow">Medisolv · Product strategy workspace</p><h1>Oncology opportunity</h1><p>Market intelligence and product-roadmap prioritization for the oncology expansion area.</p><p class="muted">Research current to December 14, 2026 · Prepared from public sources and clearly marked illustrative signals.</p></header>
    <section class="callout"><p class="eyebrow">Source call → build request</p><p><strong>${escapeHtml(callRequest.speaker)}</strong> · ${escapeHtml(callRequest.date)}</p><p>“${escapeHtml(callRequest.quote)}”</p></section>
    <h2>Executive readout</h2><p>Oncology is a credible adjacent expansion area for Medisolv. CMS's Enhancing Oncology Model creates a dated reporting and data requirement, while the second evaluation shows that cost reduction alone does not prove quality improvement or net savings. The strongest first move is an oncology episode reporting pack, paired with cost-and-quality benchmarking.</p>
    <div class="grid"><div class="callout"><strong>44 practices · 561 sites · 39,301 patients</strong><p class="small">Reach reported in the second EOM evaluation for performance periods 1–3.</p></div><div class="callout"><strong>$1,010 lower total episode spending</strong><p class="small">Gross spending reduction reported for PP1–PP3; quality improvement was not yet measurable.</p></div></div>
    <h2>Prioritized roadmap</h2><p class="small">Weights: impact ${weights.impact}, confidence ${weights.confidence}, speed ${weights.effort}, strategic fit ${weights.strategicFit}. Scores are relative and use 11 − effort for speed.</p><table><thead><tr><th>Rank</th><th>Opportunity</th><th>Score</th><th>Horizon</th></tr></thead><tbody>${scoreRows}</tbody></table>
    ${ranked.map((opportunity) => `<article class="signal"><h3>${escapeHtml(opportunity.name)}</h3><p>${escapeHtml(opportunity.description)}</p><p><strong>Why now:</strong> ${escapeHtml(opportunity.rationale)}</p><p><strong>Next step:</strong> ${escapeHtml(opportunity.nextStep)}</p></article>`).join('')}
    <h2>Evidence library</h2>${signalRows}
    <h2>Sources and assumptions</h2><p>Public sources are listed below. Signals marked “Illustrative signal” are not Medisolv production data. They are included to show how customer and competitive evidence would attach to a roadmap decision. This workspace does not connect to Medisolv production systems.</p><ol>${sourceRows}</ol>
    <p class="muted small">Generated by the Oncology Opportunity workspace. Open this file in a browser and choose Print → Save as PDF for a PDF copy.</p>
  </body></html>`;
}

function sourceFor(signal: Signal) {
  return sources.find((source) => source.id === signal.sourceId);
}

function SignalCard({ signal, compact = false }: { signal: Signal; compact?: boolean }) {
  const source = sourceFor(signal);
  return (
    <article className={`signal-card ${compact ? 'signal-card-compact' : ''}`}>
      <div className="signal-meta"><span className={`theme-tag theme-${signal.theme.toLowerCase()}`}>{themeLabels[signal.theme]}</span><span className={`kind-tag ${signal.kind === 'Illustrative signal' ? 'kind-illustrative' : 'kind-public'}`}>{signal.kind}</span></div>
      <h3>{signal.title}</h3>
      <p className="signal-excerpt">{signal.excerpt}</p>
      {!compact && <p className="signal-implication"><span>Why it matters</span>{signal.implication}</p>}
      <div className="signal-footer"><span>{signal.sourceLabel} · {signal.date}</span>{source && <a href={source.url} target="_blank" rel="noreferrer">Open source ↗</a>}</div>
      {!compact && <div className="linked-opps">{signal.linkedOpportunities.map((id) => <span key={id}>{opportunities.find((opportunity) => opportunity.id === id)?.name ?? id}</span>)}</div>}
    </article>
  );
}

function ScoreBar({ label, value, inverted = false }: { label: string; value: number; inverted?: boolean }) {
  const display = inverted ? 11 - value : value;
  return <div className="score-bar"><div><span>{label}</span><strong>{display}/10</strong></div><div className="bar-track"><span style={{ width: `${display * 10}%` }} /></div></div>;
}

export default function OpportunityWorkspace() {
  const [view, setView] = useState<View>('overview');
  const [theme, setTheme] = useState<'All' | Theme>('All');
  const [kind, setKind] = useState<KindFilter>('All');
  const [query, setQuery] = useState('');
  const [weights, setWeights] = useState<Weights>(initialWeights);
  const [presetId, setPresetId] = useState('balanced');
  const [selectedId, setSelectedId] = useState(opportunities[0].id);
  const [downloaded, setDownloaded] = useState(false);

  const ranked = useMemo(() => [...opportunities].sort((a, b) => scoreOpportunity(b, weights) - scoreOpportunity(a, weights)), [weights]);
  const selected = opportunities.find((opportunity) => opportunity.id === selectedId) ?? ranked[0];
  const filteredSignals = useMemo(() => signals.filter((signal) => {
    const matchesTheme = theme === 'All' || signal.theme === theme;
    const matchesKind = kind === 'All' || signal.kind === kind;
    const haystack = `${signal.title} ${signal.excerpt} ${signal.implication} ${signal.sourceLabel}`.toLowerCase();
    return matchesTheme && matchesKind && haystack.includes(query.toLowerCase());
  }), [theme, kind, query]);
  const publicCount = signals.filter((signal) => signal.kind === 'Public evidence').length;
  const illustrativeCount = signals.length - publicCount;
  const activePreset = weightPresets.find((preset) => preset.id === presetId);

  function choosePreset(id: string) {
    const preset = weightPresets.find((item) => item.id === id);
    if (!preset) return;
    setPresetId(id);
    setWeights({ impact: preset.impact, confidence: preset.confidence, effort: preset.effort, strategicFit: preset.strategicFit });
  }

  function updateWeight(key: keyof Weights, value: number) {
    setPresetId('custom');
    setWeights((current) => ({ ...current, [key]: value }));
  }

  function downloadReport() {
    const blob = new Blob([reportHtml(ranked, weights)], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'medisolv-oncology-opportunity-report.html';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3500);
  }

  function printReport() {
    const reportWindow = window.open('', '_blank', 'noopener,noreferrer');
    if (!reportWindow) return;
    reportWindow.document.write(reportHtml(ranked, weights));
    reportWindow.document.close();
    reportWindow.focus();
    window.setTimeout(() => reportWindow.print(), 250);
  }

  const navItems: { id: View; label: string; detail: string; icon: string }[] = [
    { id: 'overview', label: 'Overview', detail: 'The opportunity at a glance', icon: '◈' },
    { id: 'evidence', label: 'Evidence library', detail: `${signals.length} research signals`, icon: '▤' },
    { id: 'roadmap', label: 'Roadmap priorities', detail: 'Rank the next moves', icon: '↗' },
    { id: 'sources', label: 'Sources & assumptions', detail: 'Trace every input', icon: '⌁' },
  ];

  return (
    <div className="workspace">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">M</div><div><strong>medisolv</strong><span>strategy workspace</span></div></div>
        <div className="workspace-label"><span className="status-dot" />Oncology practice</div>
        <nav className="main-nav" aria-label="Workspace navigation">
          <p className="nav-heading">WORKSPACE</p>
          {navItems.map((item) => <button key={item.id} className={`nav-item ${view === item.id ? 'nav-item-active' : ''}`} onClick={() => setView(item.id)}><span className="nav-icon">{item.icon}</span><span><strong>{item.label}</strong><small>{item.detail}</small></span></button>)}
        </nav>
        <div className="sidebar-bottom"><div className="sidebar-note"><span className="note-icon">i</span><p>Public research is cited.<br />Illustrative signals are marked.</p></div><div className="profile"><div className="avatar">EB</div><div><strong>Ethan Brooke</strong><span>Workspace owner</span></div></div></div>
      </aside>

      <main className="main-area">
        <header className="topbar"><div className="breadcrumb"><span>Medisolv</span><b>/</b><strong>Oncology opportunity</strong></div><div className="top-actions"><span className="as-of">Research current to 14 Dec 2026</span><button className="button button-secondary" onClick={printReport}>Print / PDF</button><button className="button button-primary" onClick={downloadReport}>{downloaded ? 'Report downloaded ✓' : 'Download report ↓'}</button></div></header>

        {view === 'overview' && <div className="page-content">
          <section className="page-heading"><div><p className="eyebrow accent">ONCOLOGY PRACTICE · DECISION WORKSPACE</p><h1>Oncology opportunity</h1><p className="lede">Turn market signals into the next product move.</p></div><div className="heading-badge"><span className="status-dot" />Active expansion area<strong>Oncology</strong></div></section>

          <section className="intake-card"><div className="intake-main"><div className="step-label"><span className="step-number">01</span><span>SOURCE CALL → BUILD REQUEST</span></div><blockquote>“{callRequest.quote}”</blockquote><div className="call-attribution"><div className="avatar avatar-teal">PV</div><div><strong>{callRequest.speaker}</strong><span>{callRequest.date} · {callRequest.duration} · Source call transcript</span></div></div></div><div className="requirements"><p className="eyebrow">EXTRACTED REQUIREMENTS</p>{callRequest.extracted.map((item, index) => <div className="requirement" key={item.label}><span>0{index + 1}</span><div><strong>{item.label}</strong><p>{item.detail}</p></div></div>)}<button className="text-button" onClick={() => setView('evidence')}>Trace the evidence <span>→</span></button></div></section>

          <section className="metric-grid"><div className="metric-card"><span className="metric-label">EVIDENCE SIGNALS</span><strong>{signals.length}</strong><span className="metric-foot">{publicCount} public · {illustrativeCount} illustrative</span></div><div className="metric-card"><span className="metric-label">CITED SOURCES</span><strong>{sources.length}</strong><span className="metric-foot">CMS · eCQI · Medisolv</span></div><div className="metric-card"><span className="metric-label">ROADMAP CANDIDATES</span><strong>{opportunities.length}</strong><span className="metric-foot">Weighted and evidence-linked</span></div><div className="metric-card metric-highlight"><span className="metric-label">LATEST EOM READOUT</span><strong>$1,010</strong><span className="metric-foot">Lower total episode spending · PP1–PP3</span></div></section>

          <div className="overview-grid"><section className="panel priority-panel"><div className="panel-heading"><div><p className="eyebrow">THE NEXT MOVE</p><h2>Priority queue</h2></div><button className="text-button" onClick={() => setView('roadmap')}>Open roadmap <span>→</span></button></div><p className="panel-subtitle">Ranked with the balanced weighting. Change the weights to test a different strategy.</p><div className="priority-list">{ranked.slice(0, 3).map((opportunity, index) => <button className="priority-row" key={opportunity.id} onClick={() => { setSelectedId(opportunity.id); setView('roadmap'); }}><span className={`rank rank-${index + 1}`}>{String(index + 1).padStart(2, '0')}</span><span className="priority-copy"><strong>{opportunity.name}</strong><small>{opportunity.short}</small></span><span className="priority-score">{scoreOpportunity(opportunity, weights).toFixed(1)}<small>/ 10</small></span><span className="row-arrow">↗</span></button>)}</div></section><section className="panel market-panel"><div className="panel-heading"><div><p className="eyebrow">REGULATORY SIGNAL</p><h2>What changed</h2></div><span className="live-pill"><span className="status-dot" />New</span></div><div className="market-feature"><span className="theme-tag theme-regulatory">EOM · second evaluation</span><h3>Gross savings are not the same as net savings.</h3><p>CMS reported $18.9M gross savings in PP1, offset by incentive payments. The estimated net loss to Medicare was $13.2M and was not statistically significant.</p><a href={sources.find((source) => source.id === 'cms-eom-eval')?.url} target="_blank" rel="noreferrer" className="source-link">Read the CMS evaluation ↗</a></div><div className="market-mini"><strong>44</strong><span>oncology practices<br />in the evaluation</span><strong>39,301</strong><span>patients<br />reached</span></div></section></div>

          <section className="panel bottom-callout"><div className="callout-icon">↗</div><div><p className="eyebrow">THE PRODUCT QUESTION</p><h2>Can Medisolv make oncology performance legible?</h2><p>Pradeep’s ask points beyond reporting compliance. The opportunity is to connect episode cost, quality, and customer evidence so a product team can decide what to build next.</p></div><button className="button button-secondary" onClick={() => setView('roadmap')}>Explore the options →</button></section>
        </div>}

        {view === 'evidence' && <div className="page-content"><section className="page-heading"><div><p className="eyebrow accent">RESEARCH / TRACEABLE INPUTS</p><h1>Evidence library</h1><p className="lede">Every priority starts with a signal you can inspect.</p></div><div className="heading-stat"><strong>{filteredSignals.length}</strong><span>of {signals.length} signals shown</span></div></section><div className="filter-bar"><label className="search-field"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search signals, sources, implications…" aria-label="Search evidence" /></label><label className="select-field"><span>Theme</span><select value={theme} onChange={(event) => setTheme(event.target.value as 'All' | Theme)}><option value="All">All themes</option>{Object.keys(themeLabels).map((item) => <option key={item} value={item}>{item}</option>)}</select></label><label className="select-field"><span>Input type</span><select value={kind} onChange={(event) => setKind(event.target.value as KindFilter)}><option value="All">All inputs</option><option value="Public evidence">Public sources</option><option value="Illustrative signal">Illustrative signals</option></select></label></div><div className="evidence-layout"><div className="evidence-list">{filteredSignals.map((signal) => <SignalCard key={signal.id} signal={signal} />)}{filteredSignals.length === 0 && <div className="empty-state"><strong>No signals match those filters.</strong><p>Try a broader search or reset the input type.</p><button className="text-button" onClick={() => { setQuery(''); setTheme('All'); setKind('All'); }}>Reset filters →</button></div>}</div><aside className="evidence-rail"><div className="panel rail-panel"><p className="eyebrow">EVIDENCE MIX</p><div className="mix-number"><strong>{publicCount}</strong><span>public source<br />signals</span></div><div className="mix-track"><span style={{ width: `${(publicCount / signals.length) * 100}%` }} /></div><div className="mix-legend"><span><i className="legend-dot dot-public" />Public source <b>{publicCount}</b></span><span><i className="legend-dot dot-illustrative" />Illustrative <b>{illustrativeCount}</b></span></div></div><div className="panel rail-panel"><p className="eyebrow">READ THE SIGNAL</p><h3>Evidence is not a verdict.</h3><p>Public facts describe the market. Illustrative signals show where customer evidence would attach. Both stay visible so a roadmap decision can be challenged.</p><button className="text-button" onClick={() => setView('sources')}>Review assumptions →</button></div></aside></div></div>}

        {view === 'roadmap' && <div className="page-content"><section className="page-heading"><div><p className="eyebrow accent">PRODUCT STRATEGY / WEIGHTED DECISION</p><h1>Roadmap priorities</h1><p className="lede">Adjust the weights. See which opportunity earns the next discovery sprint.</p></div><div className="heading-stat"><strong>{ranked[0] && scoreOpportunity(ranked[0], weights).toFixed(1)}</strong><span>top score / 10</span></div></section><section className="panel weighting-panel"><div className="panel-heading"><div><p className="eyebrow">PRIORITIZATION LENS</p><h2>{activePreset?.label ?? 'Custom weighting'}</h2></div><span className="weight-total">Relative weights · {weights.impact + weights.confidence + weights.effort + weights.strategicFit}</span></div><p className="panel-subtitle">{activePreset?.note ?? 'Custom weights. The score normalizes across the four lenses.'}</p><div className="preset-row">{weightPresets.map((preset) => <button key={preset.id} className={`preset-button ${presetId === preset.id ? 'preset-active' : ''}`} onClick={() => choosePreset(preset.id)}>{preset.label}</button>)}</div><div className="weight-sliders">{(Object.keys(weightLabels) as (keyof Weights)[]).map((key) => <label className="weight-slider" key={key}><span><strong>{weightLabels[key]}</strong><b>{weights[key]}</b></span><input type="range" min="0" max="60" step="5" value={weights[key]} onChange={(event) => updateWeight(key, Number(event.target.value))} /></label>)}</div></section><div className="roadmap-layout"><div className="ranked-list">{ranked.map((opportunity, index) => <button key={opportunity.id} className={`ranked-card ${selected.id === opportunity.id ? 'ranked-card-selected' : ''}`} onClick={() => setSelectedId(opportunity.id)}><div className="ranked-card-top"><span className={`rank rank-${index + 1}`}>{String(index + 1).padStart(2, '0')}</span><span className="ranked-score">{scoreOpportunity(opportunity, weights).toFixed(1)}<small>/ 10</small></span></div><h3>{opportunity.name}</h3><p>{opportunity.short}</p><div className="ranked-meta"><span>{opportunity.owner}</span><span>{opportunity.horizon}</span></div><div className="ranked-score-track"><span style={{ width: `${scoreOpportunity(opportunity, weights) * 10}%` }} /></div></button>)}</div><section className="panel opportunity-detail"><div className="detail-top"><span className="eyebrow">SELECTED OPPORTUNITY</span><span className="detail-score">{scoreOpportunity(selected, weights).toFixed(1)} / 10</span></div><h2>{selected.name}</h2><p className="detail-description">{selected.description}</p><div className="detail-tags"><span>{selected.owner}</span><span>{selected.horizon}</span><span>{selected.evidence.length} linked signals</span></div><div className="detail-scores"><ScoreBar label="Impact" value={selected.impact} /><ScoreBar label="Evidence confidence" value={selected.confidence} /><ScoreBar label="Speed to value" value={selected.effort} inverted /><ScoreBar label="Strategic fit" value={selected.strategicFit} /></div><div className="detail-section"><p className="eyebrow">WHY THIS RANKS HERE</p><p>{selected.rationale}</p></div><div className="next-step"><p className="eyebrow">RECOMMENDED NEXT STEP</p><strong>{selected.nextStep}</strong></div><div className="detail-evidence"><p className="eyebrow">LINKED EVIDENCE</p>{selected.evidence.slice(0, 3).map((id) => { const signal = signals.find((item) => item.id === id); return signal ? <div className="detail-evidence-row" key={id}><span className={`legend-dot ${signal.kind === 'Public evidence' ? 'dot-public' : 'dot-illustrative'}`} /><span>{signal.title}</span></div> : null; })}<button className="text-button" onClick={() => setView('evidence')}>Inspect all evidence →</button></div></section></div><p className="method-note">Scoring method: impact, confidence, speed, and strategic fit are scored out of 10. Speed uses 11 − effort, so lower-effort work scores higher. Weights are relative and do not need to total 100.</p></div>}

        {view === 'sources' && <div className="page-content"><section className="page-heading"><div><p className="eyebrow accent">GOVERNANCE / PROVENANCE</p><h1>Sources & assumptions</h1><p className="lede">A clear boundary between what is sourced and what is illustrative.</p></div><button className="button button-primary" onClick={downloadReport}>Download full report ↓</button></section><div className="provenance-banner"><div className="provenance-icon">i</div><div><strong>Research you can defend in the room.</strong><p>Public sources are cited with publisher and date. Signals marked “Illustrative signal” are placeholders for customer, competitive, or internal data. They are not Medisolv production data.</p></div></div><div className="source-grid">{sources.map((source) => <article className="source-card" key={source.id}><div className="source-card-top"><span className={`kind-tag ${source.id === 'call-transcript' ? 'kind-illustrative' : 'kind-public'}`}>{source.id === 'call-transcript' ? 'Source call' : 'Public source'}</span><span className="source-date">{source.published}</span></div><h3>{source.title}</h3><p className="source-publisher">{source.publisher}</p><p>{source.note}</p><a href={source.url} target="_blank" rel="noreferrer" className="source-link">Open source ↗</a></article>)}</div><div className="sources-bottom"><section className="panel"><p className="eyebrow">DATA BOUNDARY</p><h2>What this workspace contains</h2><ul className="check-list"><li>Bundled excerpt and requirements from the December 11 source call.</li><li>Public CMS, eCQI, and Medisolv research fetched on December 14, 2026.</li><li>Illustrative customer and competitive signals for roadmap modeling.</li><li>No live connection to Jira, Gong, Fireflies, or Medisolv production systems.</li></ul></section><section className="panel"><p className="eyebrow">REPORT EXPORT</p><h2>Take the readout with you</h2><p>The report includes the executive readout, current ranking, full evidence library, and source list. Open the HTML file in a browser and choose Print → Save as PDF.</p><div className="report-actions"><button className="button button-primary" onClick={downloadReport}>Download HTML report ↓</button><button className="button button-secondary" onClick={printReport}>Print / save PDF</button></div></section></div></div>}

        <footer className="app-footer"><span>Oncology opportunity · Medisolv strategy workspace</span><span>Public research cited · Illustrative signals marked</span></footer>
      </main>
    </div>
  );
}
