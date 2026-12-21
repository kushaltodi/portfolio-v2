export const projects = [
  {
    id: 'multi-agent-platform',
    area: 'Applied AI',
    title: 'Multi-agent platform',
    summary: 'AI agents across four apps reduced first-line support workload by about 35%.',
    problem: 'Users needed help across four different applications. First-line support teams handled requests that AI agents could address.',
    contribution: 'I built a reusable multi-agent system and integrated it into four existing applications.',
    architecture: 'Tracking, business intelligence, analytics, and support applications each connect to a shared layer of AI agents.',
    results: [
      { value: '10,000+', label: 'daily active users across integrated platforms' },
      { value: '~35%', label: 'reduction in L1 support workload' },
    ],
  },
  {
    id: 'invoice-processing',
    area: 'Document automation',
    title: 'Invoice processing pipeline',
    summary: 'Extracts structured data from over 2,500 invoice pages a day.',
    problem: 'Teams manually copied data from invoices that could run to more than 50 pages.',
    contribution: 'I built the backend pipelines that extract fields from long invoices.',
    architecture: 'The backend accepts multi-page documents and converts the invoice contents into structured records for downstream systems.',
    results: [
      { value: '2,500+', label: 'invoice pages processed per day' },
      { value: '50+', label: 'pages in long invoices' },
    ],
  },
  {
    id: 'workflow-orchestration',
    area: 'Agentic workflows',
    title: 'AI workflow orchestrator',
    summary: 'Interprets email requests, checks attachments, and triggers actions through APIs.',
    problem: 'Each incoming email required someone to interpret the request, check the attached documents, and decide what to do next.',
    contribution: 'I designed and built the platform that connects incoming email to business applications through AI agents.',
    architecture: 'The system classifies email intent and validates documents. A router selects the appropriate skill, which can call business APIs to carry out the request.',
    resultNote: 'The platform connects email intake to API actions. No measured time savings are available.',
  },
  {
    id: 'analytics-layer',
    area: 'Data engineering',
    title: 'Unified analytics layer',
    summary: 'Made over 10 million legacy records queryable for reports and dashboards.',
    problem: 'Legacy transactional SQL data was difficult to query for reports and dashboards.',
    contribution: 'I designed and built the normalization and analytics layer over the existing transactional records.',
    architecture: 'A normalization layer transforms legacy SQL records into queryable data models for reports and dashboards.',
    results: [
      { value: '10M+', label: 'transactional records in scope' },
    ],
    resultNote: 'Legacy data became queryable for reports and dashboards.',
  },
];

export const technicalStack = [
  { area: 'AI engineering', tools: ['Agent orchestration', 'LLMs', 'RAG', 'MCP'] },
  { area: 'Frontend', tools: ['React', 'TypeScript', 'JavaScript', 'Angular', 'Next.js'] },
  { area: 'Backend & data', tools: ['Python', 'C# / .NET Core', 'Node.js', 'REST / OpenAPI', 'Worker Services', 'RabbitMQ', 'PostgreSQL', 'SQL Server', 'Redis', 'MongoDB'] },
  { area: 'Infrastructure', tools: ['Docker', 'Kubernetes', 'Helm', 'CI/CD', 'Git'] },
];
