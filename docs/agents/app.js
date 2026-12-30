const copy = {
  en: {
    back: 'Portfolio', eyebrow: 'INSPECTABLE AI WORKFLOWS · PUBLIC LAB',
    title: 'A control room for<br /><em>the agents I build.</em>',
    intro: 'Four small systems, shown with their tools, decisions, evidence, and limits. This is a portfolio lab—not a claim that they run inside a real company.',
    systemsLabel: 'SYSTEMS', publicLabel: 'PUBLIC DEMOS', claimsLabel: 'HIDDEN CLAIMS',
    workspaceKicker: 'AGENT REGISTRY', workspaceTitle: 'Select a system.<br /><em>Follow one run.</em>', registryLabel: 'REGISTERED SYSTEMS',
    purposeLabel: 'PURPOSE', boundaryLabel: 'BOUNDARY', openDemo: 'Open project', inspectCode: 'Inspect code',
    traceLabel: 'EXAMPLE EXECUTION', runTitle: 'Trace the decision', runButton: 'Replay example',
    signalsKicker: 'EVIDENCE, NOT DECORATION', signalsTitle: 'What makes these<br /><em>inspectable.</em>',
    signalOneTitle: 'Visible routes', signalOneText: 'The support workflow shows whether it answered, abstained, or sent a question to a person.',
    signalTwoTitle: 'Linked evidence', signalTwoText: 'Document-search results point back to the exact public PDF pages behind them.',
    signalThreeTitle: 'Failure fixtures', signalThreeText: 'The trace evaluator includes intentional failures instead of showing only successful runs.',
    signalFourTitle: 'Explicit boundaries', signalFourText: 'Every system states what is live, deterministic, local, model-assisted, or still planned.',
    architectureKicker: 'SYSTEM MAP', architectureTitle: 'Different tools.<br /><em>One operating model.</em>',
    mapInput: 'REQUEST', mapInputNote: 'bounded input', mapRoute: 'route & state', mapEvidence: 'evidence first', mapOptional: 'optional answer',
    mapOutput: 'OBSERVED RESULT', mapOutputNote: 'trace, citation, or handoff', mapAudit: 'EVALUATION', mapAuditNote: 'tests & contract checks',
    connected: 'CONNECTED', verified: 'VERIFIED', planned: 'PLANNED · NOT BUILT',
    n8nText: 'A locally executed workflow calls the Support Agent API.', ciText: 'Trace Inspector checks, container builds, and security scanning run in CI.', powerText: 'A future connector exercise; not presented as current experience.',
    productionKicker: 'FROM PROTOTYPE TO PRODUCTION', productionTitle: 'The dashboard is the easy part.<br /><em>Operations are the work.</em>',
    productionOne: 'Authentication, access control, and secret management', productionTwo: 'Rate limits, queues, retries, and idempotent actions',
    productionThree: 'Monitoring, service objectives, alerts, and tested rollback', productionFour: 'Representative evaluations and human approval for risky actions',
    footerTitle: 'Agent Operations Hub', footerText: 'Built as an honest map of working demos, local prototypes, and next experiments.', backPortfolio: 'Back to portfolio',
    ready: 'READY', complete: 'COMPLETE', publicDemo: 'PUBLIC DEMO', liveApi: 'LIVE API', liveService: 'LIVE SERVICE', localTool: 'LOCAL TOOL', result: 'OBSERVED RESULT'
  },
  de: {
    back: 'Portfolio', eyebrow: 'NACHVOLLZIEHBARE KI-WORKFLOWS · ÖFFENTLICHES LABOR',
    title: 'Ein Kontrollraum für<br /><em>meine Agenten.</em>',
    intro: 'Vier kleine Systeme mit ihren Werkzeugen, Entscheidungen, Belegen und Grenzen. Dies ist ein Portfolio-Labor – keine Behauptung, dass sie in einem echten Unternehmen laufen.',
    systemsLabel: 'SYSTEME', publicLabel: 'ÖFFENTLICHE DEMOS', claimsLabel: 'VERSTECKTE BEHAUPTUNGEN',
    workspaceKicker: 'AGENTENREGISTER', workspaceTitle: 'System auswählen.<br /><em>Einen Lauf verfolgen.</em>', registryLabel: 'REGISTRIERTE SYSTEME',
    purposeLabel: 'ZWECK', boundaryLabel: 'GRENZE', openDemo: 'Projekt öffnen', inspectCode: 'Code ansehen',
    traceLabel: 'BEISPIELAUSFÜHRUNG', runTitle: 'Entscheidung verfolgen', runButton: 'Beispiel wiederholen',
    signalsKicker: 'BELEGE STATT DEKORATION', signalsTitle: 'Warum diese Systeme<br /><em>nachvollziehbar sind.</em>',
    signalOneTitle: 'Sichtbare Wege', signalOneText: 'Der Support-Workflow zeigt, ob er antwortet, ablehnt oder eine Frage an einen Menschen übergibt.',
    signalTwoTitle: 'Verlinkte Belege', signalTwoText: 'Ergebnisse der Dokumentensuche führen zu den genauen Seiten der öffentlichen PDFs.',
    signalThreeTitle: 'Fehlerbeispiele', signalThreeText: 'Der Trace-Evaluator enthält absichtliche Fehler und zeigt nicht nur erfolgreiche Abläufe.',
    signalFourTitle: 'Klare Grenzen', signalFourText: 'Jedes System erklärt, was live, regelbasiert, lokal, modellgestützt oder noch geplant ist.',
    architectureKicker: 'SYSTEMÜBERSICHT', architectureTitle: 'Verschiedene Werkzeuge.<br /><em>Ein Betriebsmodell.</em>',
    mapInput: 'ANFRAGE', mapInputNote: 'begrenzte Eingabe', mapRoute: 'Route & Zustand', mapEvidence: 'Belege zuerst', mapOptional: 'optionale Antwort',
    mapOutput: 'BEOBACHTETES ERGEBNIS', mapOutputNote: 'Trace, Quelle oder Übergabe', mapAudit: 'EVALUATION', mapAuditNote: 'Tests & Vertragsprüfungen',
    connected: 'VERBUNDEN', verified: 'VERIFIZIERT', planned: 'GEPLANT · NICHT GEBAUT',
    n8nText: 'Ein lokal ausgeführter Workflow ruft die Support-Agent-API auf.', ciText: 'Trace-Inspector-Prüfungen, Container-Builds und Security-Scans laufen in CI.', powerText: 'Eine zukünftige Integrationsübung; nicht als bestehende Erfahrung dargestellt.',
    productionKicker: 'VOM PROTOTYP ZUR PRODUKTION', productionTitle: 'Das Dashboard ist der einfache Teil.<br /><em>Der Betrieb ist die Arbeit.</em>',
    productionOne: 'Authentifizierung, Zugriffskontrolle und Secret Management', productionTwo: 'Rate Limits, Warteschlangen, Wiederholungen und idempotente Aktionen',
    productionThree: 'Monitoring, Serviceziele, Alarme und getesteter Rollback', productionFour: 'Repräsentative Evaluation und menschliche Freigabe riskanter Aktionen',
    footerTitle: 'Agent Operations Hub', footerText: 'Eine ehrliche Übersicht über funktionierende Demos, lokale Prototypen und nächste Experimente.', backPortfolio: 'Zurück zum Portfolio',
    ready: 'BEREIT', complete: 'FERTIG', publicDemo: 'ÖFFENTLICHE DEMO', liveApi: 'LIVE-API', liveService: 'LIVE-DIENST', localTool: 'LOKALES TOOL', result: 'BEOBACHTETES ERGEBNIS'
  }
};

const agents = [
  {
    id: 'SYS-01', key: 'evidence', state: 'public', name: {en: 'Evidence Analyst', de: 'Evidence Analyst'}, statusKey: 'publicDemo',
    summary: {en: 'Searches two public NIST AI publications and returns passages linked to the exact PDF pages.', de: 'Durchsucht zwei öffentliche NIST-Publikationen zu KI und verlinkt Fundstellen auf die genauen PDF-Seiten.'},
    purpose: {en: 'Put inspectable evidence before an optional generated answer.', de: 'Nachvollziehbare Belege vor eine optionale generierte Antwort stellen.'},
    boundary: {en: 'Browser search is BM25. Gemini is optional; citation presence does not prove every claim.', de: 'Die Browsersuche nutzt BM25. Gemini ist optional; eine Quellenangabe beweist nicht jede Aussage.'},
    tools: ['BM25', 'Python', 'Gemini optional', 'Evaluation'], demo: '../evidence/index.html', code: 'https://github.com/Om7203/evidence-desk',
    prompt: {en: 'What does NIST say about confabulation?', de: 'Was sagt NIST über Konfabulation?'},
    trace: {en: ['Validate question', 'Rank passages', 'Deduplicate pages', 'Return linked evidence'], de: ['Frage validieren', 'Textstellen bewerten', 'Seiten deduplizieren', 'Verlinkte Belege ausgeben']},
    result: {en: 'Returns ranked NIST passages with direct PDF-page links; the public demo can optionally request a cited answer.', de: 'Gibt bewertete NIST-Textstellen mit direkten PDF-Seitenlinks zurück; optional ist eine Antwort mit Quellen möglich.'}
  },
  {
    id: 'SYS-02', key: 'support', state: 'public', name: {en: 'Support Triage', de: 'Support Triage'}, statusKey: 'publicDemo',
    summary: {en: 'Routes fictional shop questions to a cited answer, human handoff, or explicit abstention.', de: 'Leitet Fragen zu einem fiktiven Shop an eine belegte Antwort, einen Menschen oder eine klare Nichtantwort weiter.'},
    purpose: {en: 'Make routing behavior and human escalation easy to inspect.', de: 'Routing und Übergabe an Menschen leicht nachvollziehbar machen.'},
    boundary: {en: 'The public demo uses deterministic browser rules. No customer data, live model, or ticket system.', de: 'Die öffentliche Demo nutzt feste Browserregeln. Keine Kundendaten, kein Live-Modell und kein Ticketsystem.'},
    tools: ['LangGraph', 'n8n', 'Node.js', 'Fixed evals'], demo: '../lab/index.html', code: 'https://github.com/Om7203/support-agent-lab',
    prompt: {en: 'My card was charged twice.', de: 'Meine Karte wurde doppelt belastet.'},
    trace: {en: ['Validate input', 'Search sample policy', 'Classify risk', 'Route to human'], de: ['Eingabe validieren', 'Beispielrichtlinie suchen', 'Risiko einordnen', 'An Menschen übergeben']},
    result: {en: 'Routes the payment issue to a person instead of inventing an account-specific answer.', de: 'Leitet das Zahlungsproblem an einen Menschen weiter, statt eine kontobezogene Antwort zu erfinden.'}
  },
  {
    id: 'SYS-03', key: 'guide', state: 'public', name: {en: 'Portfolio Guide', de: 'Portfolio Guide'}, statusKey: 'liveApi',
    summary: {en: 'Answers bounded questions about this portfolio using a small public fact set and links to supporting pages.', de: 'Beantwortet begrenzte Fragen zu diesem Portfolio anhand öffentlicher Fakten und verlinkt die dazugehörigen Seiten.'},
    purpose: {en: 'Help visitors navigate work samples without replacing the underlying evidence.', de: 'Besuchern helfen, Arbeitsproben zu finden, ohne die zugrunde liegenden Belege zu ersetzen.'},
    boundary: {en: 'Uses Gemini through a server endpoint. It knows only the curated public portfolio facts.', de: 'Nutzt Gemini über einen Server-Endpunkt und kennt nur kuratierte öffentliche Portfolio-Fakten.'},
    tools: ['JavaScript', 'Vercel API', 'Gemini', 'Cited facts'], demo: '../ask/index.html', code: 'https://github.com/Om7203/om-vaghasiya-portfolio/tree/main/chat-api',
    prompt: {en: 'Which project shows agent evaluation work?', de: 'Welches Projekt zeigt Arbeit zur Agentenevaluation?'},
    trace: {en: ['Validate request', 'Retrieve public facts', 'Generate bounded answer', 'Attach portfolio links'], de: ['Anfrage validieren', 'Öffentliche Fakten abrufen', 'Begrenzte Antwort erzeugen', 'Portfolio-Links anfügen']},
    result: {en: 'Points to the relevant project and the portfolio evidence behind the answer.', de: 'Verweist auf das relevante Projekt und die Portfolio-Belege hinter der Antwort.'}
  },
  {
    id: 'SYS-04', key: 'trace', state: 'public', name: {en: 'Trace Auditor', de: 'Trace Auditor'}, statusKey: 'liveService',
    summary: {en: 'Evaluates structured agent traces for tool choice, arguments, approvals, evidence references, and outcomes.', de: 'Prüft strukturierte Agenten-Traces auf Werkzeugwahl, Argumente, Freigaben, Belegreferenzen und Ergebnisse.'},
    purpose: {en: 'Keep agent failures visible, repeatable, and independent of a model vendor.', de: 'Agentenfehler sichtbar, wiederholbar und unabhängig vom Modellanbieter halten.'},
    boundary: {en: 'Checks explicit contracts, not general intelligence, safety, or semantic answer quality.', de: 'Prüft explizite Verträge, nicht allgemeine Intelligenz, Sicherheit oder semantische Antwortqualität.'},
    tools: ['Node.js', 'JSON Schema', 'Cloudflare Workers', 'GitHub Actions'], demo: 'https://agent-trace-inspector.omvaghasiya2003.workers.dev/', code: 'https://github.com/Om7203/agent-trace-inspector',
    prompt: {en: 'Did this run use an approved tool and support its final claim?', de: 'Hat dieser Lauf ein freigegebenes Werkzeug genutzt und seine Aussage belegt?'},
    trace: {en: ['Load trace contract', 'Validate tool calls', 'Check approval boundary', 'Verify evidence paths'], de: ['Trace-Vertrag laden', 'Tool-Aufrufe validieren', 'Freigabegrenze prüfen', 'Belegpfade verifizieren']},
    result: {en: 'Produces check-level pass and failure reasons over 16 transparent fixture traces.', de: 'Erzeugt Prüfergebnisse und Fehlergründe für 16 transparente Beispiel-Traces.'}
  }
];

let language = localStorage.getItem('portfolio-language') || 'en';
let selectedIndex = 0;
let replayToken = 0;

const elements = {
  list: document.querySelector('#agent-list'), id: document.querySelector('#agent-id'), name: document.querySelector('#agent-name'),
  status: document.querySelector('#agent-status'), summary: document.querySelector('#agent-summary'), purpose: document.querySelector('#agent-purpose'),
  boundary: document.querySelector('#agent-boundary'), tools: document.querySelector('#agent-tools'), demo: document.querySelector('#agent-demo'),
  code: document.querySelector('#agent-code'), prompt: document.querySelector('#run-prompt'), trace: document.querySelector('#trace-list'),
  result: document.querySelector('#run-result'), runState: document.querySelector('#run-state'), runButton: document.querySelector('#run-button')
};

function renderRegistry() {
  elements.list.replaceChildren(...agents.map((agent, index) => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = `agent-select${index === selectedIndex ? ' is-active' : ''}`;
    button.setAttribute('aria-pressed', String(index === selectedIndex));
    button.innerHTML = `<span class="agent-select-index">${String(index + 1).padStart(2, '0')}</span><span class="agent-select-name">${agent.name[language]}</span><span class="agent-select-state ${agent.state === 'local' ? 'local' : ''}" aria-hidden="true"></span>`;
    button.addEventListener('click', () => { selectedIndex = index; renderAgent(); });
    return button;
  }));
}

function renderAgent() {
  replayToken += 1;
  const agent = agents[selectedIndex];
  renderRegistry();
  elements.id.textContent = agent.id;
  elements.name.textContent = agent.name[language];
  elements.status.textContent = copy[language][agent.statusKey];
  elements.status.classList.toggle('local', agent.state === 'local');
  elements.summary.textContent = agent.summary[language];
  elements.purpose.textContent = agent.purpose[language];
  elements.boundary.textContent = agent.boundary[language];
  elements.tools.replaceChildren(...agent.tools.map((tool) => { const tag = document.createElement('span'); tag.textContent = tool; return tag; }));
  elements.demo.href = agent.demo;
  elements.code.href = agent.code;
  elements.prompt.textContent = agent.prompt[language];
  elements.trace.replaceChildren(...agent.trace[language].map((step, index) => { const item = document.createElement('li'); item.innerHTML = `<span>${String(index + 1).padStart(2, '0')}</span><span>${step}</span>`; return item; }));
  elements.result.innerHTML = `<strong>${copy[language].ready}</strong>${agent.result[language]}`;
  elements.runState.textContent = copy[language].ready;
}

function replayTrace() {
  replayToken += 1;
  const currentReplay = replayToken;
  const items = [...elements.trace.children];
  items.forEach((item) => item.classList.remove('is-complete'));
  elements.runState.textContent = 'RUNNING';
  elements.result.innerHTML = `<strong>${copy[language].ready}</strong>…`;
  items.forEach((item, index) => window.setTimeout(() => {
    if (currentReplay !== replayToken) return;
    item.classList.add('is-complete');
    if (index === items.length - 1) {
      elements.runState.textContent = copy[language].complete;
      elements.result.innerHTML = `<strong>${copy[language].result}</strong>${agents[selectedIndex].result[language]}`;
    }
  }, 180 * (index + 1)));
}

function applyLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.querySelectorAll('[data-copy]').forEach((element) => { element.innerHTML = copy[language][element.dataset.copy]; });
  document.querySelectorAll('[data-language]').forEach((button) => { const active = button.dataset.language === language; button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active)); });
  localStorage.setItem('portfolio-language', language);
  renderAgent();
}

elements.runButton.addEventListener('click', replayTrace);
document.querySelectorAll('[data-language]').forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.language)));
applyLanguage(language);
