import type { ImageMetadata } from 'astro';
import publicSectorImg from '../assets/usecase-public-sector.png';
import financeImg from '../assets/usecase-finance.png';
import healthcareImg from '../assets/usecase-healthcare.png';
import higherEducationImg from '../assets/usecase-higher-education.png';
import bankingImg from '../assets/usecase-banking-regulatory-reporting.png';
import supplyChainImg from '../assets/usecase-supply-chain-visibility.png';
import energyImg from '../assets/usecase-energy-data-management.png';
import esgImg from '../assets/usecase-esg-reporting.png';
import consolidationImg from '../assets/usecase-financial-consolidation.png';
import customerImg from '../assets/usecase-customer-360.png';
import retailImg from '../assets/usecase-retail.png';
import manufacturingImg from '../assets/usecase-manufacturing.png';
import realEstateImg from '../assets/usecase-real-estate-data-analytics.png';

export interface UseCase {
  slug: string;
  /** Short industry name used in chips, filters and breadcrumbs. */
  sector: string;
  /** When true the use case is written but not published anywhere on the site. */
  hidden?: boolean;
  /** Shown even when the CMS has no published entry with this slug. A CMS entry replaces it. */
  local?: boolean;
  title: string;
  /** One-line summary for cards and the homepage carousel. */
  summary: string;
  /** Uppercase intro line on the deep-dive page. */
  sub: string;
  tags: string[];
  /** Homepage carousel bullets. */
  dataIn: string;
  aiDoes: string;
  teamGets: string;
  /** Local import (built-in data) or an absolute URL (from the CMS). */
  photo?: ImageMetadata | string;
  alt: string;
  /** What render to commission when there is no photo yet. */
  imageBrief: string;
  /** Listing tile colors. */
  tile: { bg: string; line: string; pebble: string };
  challenge: string;
  solution: string;
  points: { t: string; d: string }[];
  caps: { t: string; d: string }[];
  deep: string[];
  outcomes: { n: string; l: string }[];
}

const all: UseCase[] = [
  {
    slug: 'public-sector',
    sector: 'Public sector',
    title: 'Sovereign analytics for public services',
    summary: 'Bring agency data together in-country and give leaders trusted answers in plain language.',
    sub: 'How a government agency could bring its data together in-country and give leaders trusted answers in plain language.',
    tags: ['Public sector', 'Data sovereignty', 'AI assistant'],
    dataIn: 'case, finance, licensing and service records',
    aiDoes: 'answers leadership questions in plain language, with sources',
    teamGets: 'faster, evidence-based service planning',
    photo: publicSectorImg,
    alt: 'A domed government building resting on layered glass and server platforms, linked by a network of glowing nodes',
    imageBrief: 'government building in stacked mint and black layers',
    tile: { bg: '#070908', line: '#3A4542', pebble: '#00D2AA' },
    challenge:
      'Agencies hold data across many systems: case management, finance, licensing, sensors and spreadsheets. Leaders wait weeks for reports, analysts spend most of their time stitching data together, and sensitive citizen data must stay under national jurisdiction. Every new AI idea means another copy of the data and another security review.',
    solution: 'Datacairns gives the agency one sovereign platform for its data and AI, hosted in-country:',
    points: [
      { t: 'Connected sources', d: 'databases, files and line-of-business systems brought into one lakehouse, without replacing them.' },
      { t: 'Governed by default', d: 'access control, lineage and audit applied once and enforced everywhere.' },
      { t: 'Plain-language answers', d: 'leaders ask questions and get answers, charts and the logic behind them.' },
      { t: 'In-country AI', d: 'models and agents run next to the data, inside national borders.' },
    ],
    caps: [
      { t: 'Sovereign deployment', d: 'Runs in a national cloud or the agency’s own data center. Data never leaves the country.' },
      { t: 'Unified lakehouse', d: 'One copy of structured and unstructured data in open formats, shared by every team.' },
      { t: 'Catalog & governance', d: 'Role-based access, lineage and audit trails across every dataset and every AI answer.' },
      { t: 'AI assistant & agents', d: 'Plain-language questions, automated briefings and agents that act within policy.' },
    ],
    deep: [
      'A typical agency runs dozens of systems, each built for a single service. Questions that cut across them, such as how demand is shifting by region or where service times are slipping, need data from several at once. Today that means manual extracts, overnight spreadsheets and reports that are out of date by the time they reach leadership.',
      'With Datacairns, those sources land in a single governed lakehouse inside the country. Data is cleaned and modeled once, then reused by dashboards, analysts and AI alike. Because every answer carries its lineage, leaders can see exactly where a number came from and who is allowed to see it.',
      'The result is a shorter path from question to decision: service planning based on current data, faster responses to ministerial questions, and a foundation that new AI initiatives can build on without creating new copies of sensitive data.',
    ],
    outcomes: [
      { n: '10×', l: 'Faster time from question to answer' },
      { n: '25+', l: 'Source systems connected' },
      { n: '100%', l: 'Citizen data kept in-country' },
      { n: '40', l: 'Recurring reports automated' },
      { n: '300 hrs', l: 'Analyst time saved per month' },
      { n: '60%', l: 'Fewer duplicate data copies' },
    ],
  },
  {
    slug: 'finance',
    sector: 'Finance',
    title: 'Real-time fraud detection',
    summary: 'Catch suspicious activity as it happens and produce audit-ready reports on demand.',
    sub: 'How a bank could catch suspicious activity as it happens and produce audit-ready reports on demand.',
    tags: ['Finance', 'Real-time analytics', 'Governance'],
    dataIn: 'card, transfer, device and customer data, in real time',
    aiDoes: 'scores every transaction and drafts case summaries',
    teamGets: 'lower fraud losses and audit-ready reports',
    photo: financeImg,
    alt: 'A brushed-metal payment card behind a glowing security shield, circled by orbiting network lines',
    imageBrief: 'payment card with a shield',
    tile: { bg: '#E7EBEC', line: '#C1C6C8', pebble: '#00D2AA' },
    challenge:
      'Fraud patterns change weekly, but detection rules are updated slowly and run on data that is hours old. Investigators jump between systems to build a picture of each case, and regulators expect clear evidence of how every decision was made.',
    solution: 'Datacairns gives risk teams live, governed data and AI in one place:',
    points: [
      { t: 'Real-time scoring', d: 'transactions are scored as they arrive, using the latest customer and device data.' },
      { t: 'Models that keep learning', d: 'fraud models are retrained on confirmed cases as patterns change.' },
      { t: 'Investigator assistant', d: 'case summaries pull every relevant record into one view.' },
      { t: 'Audit-ready by design', d: 'every score and decision is traceable to the data and model behind it.' },
    ],
    caps: [
      { t: 'Streaming analytics', d: 'Scores transactions in real time, at the volume of a national payment network.' },
      { t: 'Feature store', d: 'Shared, governed customer and transaction features for every model.' },
      { t: 'Model governance', d: 'Versioning, monitoring and approval workflows for every model in production.' },
      { t: 'Regulatory reporting', d: 'Lineage and audit trails that produce evidence on demand.' },
    ],
    deep: [
      'Fraud teams are caught between speed and control. Rules need to change quickly as fraudsters adapt, but every change has to be explainable to auditors and regulators. Data spread across core banking, cards and digital channels makes both harder.',
      'With Datacairns, transaction, customer and device data arrive in one governed platform as they happen. Models score each payment in real time, and investigators get an AI-prepared case summary instead of a dozen open screens.',
      'Losses come down, good customers are blocked less often, and compliance teams can show exactly how each decision was reached.',
    ],
    outcomes: [
      { n: '35%', l: 'Lower fraud losses' },
      { n: '<50 ms', l: 'Time to score a transaction' },
      { n: '40%', l: 'Fewer false declines' },
      { n: '3×', l: 'Faster case investigation' },
      { n: '20', l: 'Models in governed production' },
      { n: '2 hrs', l: 'To produce an audit report' },
    ],
  },
  {
    slug: 'healthcare',
    sector: 'Healthcare',
    title: 'Governed research data',
    summary: 'Give researchers AI-ready data while patient privacy stays protected.',
    sub: 'How a health system could give researchers AI-ready data while patient privacy stays protected.',
    tags: ['Healthcare', 'Privacy', 'Research'],
    dataIn: 'clinical records, imaging and genomic data',
    aiDoes: 'prepares de-identified, research-ready datasets',
    teamGets: 'research that starts in weeks, not months',
    photo: healthcareImg,
    alt: 'A glossy white and teal DNA double helix on a turquoise background, linked by thin network lines',
    imageBrief: 'DNA strand in stacked layers',
    tile: { bg: '#00735C', line: '#00A887', pebble: '#FFFFFF' },
    challenge:
      'Clinical, imaging and genomic data sit in separate systems with different owners. Every research project starts with months of requests, extracts and privacy reviews, and data that leaves its source is hard to track or recall.',
    solution: 'Datacairns creates one governed research environment, without moving data out of control:',
    points: [
      { t: 'Unified research data', d: 'clinical records, imaging and genomics organized in one lakehouse.' },
      { t: 'Privacy built in', d: 'de-identification, consent rules and fine-grained access applied automatically.' },
      { t: 'Research workspaces', d: 'approved teams analyze data and train models without copying it out.' },
      { t: 'Full traceability', d: 'every query, dataset and model is logged for ethics and compliance review.' },
    ],
    caps: [
      { t: 'Multi-modal lakehouse', d: 'Structured records, images and genomic files in one governed store.' },
      { t: 'Privacy controls', d: 'De-identification, masking and consent-aware access policies.' },
      { t: 'Secure workspaces', d: 'Notebooks and AI tools that run inside the governed environment.' },
      { t: 'Audit & lineage', d: 'A complete record of who used which data, for what purpose.' },
    ],
    deep: [
      'Medical research depends on bringing different kinds of data together, but each source has its own owner, format and privacy rules. The result is long waits for data, duplicated extracts and limited visibility into how data is used once it leaves the source system.',
      'Datacairns keeps research data in one governed platform. Researchers work in secure workspaces where privacy rules travel with the data, and AI models are trained without data being copied to laptops or outside tools.',
      'Projects start sooner, data owners keep control, and ethics committees get a clear record of every use.',
    ],
    outcomes: [
      { n: '8 weeks', l: 'Faster access to research data' },
      { n: '12', l: 'Data sources unified' },
      { n: '30', l: 'Research projects supported' },
      { n: '100%', l: 'Data access fully audited' },
      { n: '15', l: 'Models trained in-environment' },
      { n: '90%', l: 'Fewer data extracts' },
    ],
  },
  {
    slug: 'higher-education',
    sector: 'Higher education',
    local: true,
    title: 'Higher education data warehouse',
    summary: 'Bring student, course, finance and research data together, and see how students and programs are really doing.',
    sub: 'How a university data warehouse could bring student, course, finance and research data together for student success analytics and faster reporting.',
    tags: ['Higher education', 'Student success', 'Accreditation reporting'],
    dataIn: 'student records, learning platform, admissions, finance and HR data',
    aiDoes: 'answers questions about enrollment, retention and results in plain language',
    teamGets: 'one trusted view of students, programs and budgets',
    photo: higherEducationImg,
    alt: 'A graduation cap on a stack of books, resting on layered glass and server platforms',
    imageBrief: 'university building or graduation cap in stacked mint and black layers',
    tile: { bg: '#070908', line: '#3A4542', pebble: '#00D2AA' },
    challenge:
      'Universities run on many separate systems: student information, the learning platform, admissions, finance, HR and research. Each faculty keeps its own spreadsheets, so simple questions about enrollment or retention get different answers. Accreditation and ranking submissions turn into months of manual data collection.',
    solution: 'Datacairns gives the university one governed data warehouse for all of its institutional data:',
    points: [
      { t: 'One student record', d: 'admissions, enrollment, course activity and results joined into a single history.' },
      { t: 'Student success analytics', d: 'advisors and faculties see attendance, progress and results together, so they can step in sooner.' },
      { t: 'Ready for accreditation', d: 'agreed definitions and a clear record of where each number came from.' },
      { t: 'Student privacy', d: 'access set by role and faculty, with an audit trail of who saw what.' },
    ],
    caps: [
      { t: 'Connected campus systems', d: 'Student information, learning platform, finance, HR and Excel files in one place.' },
      { t: 'Shared definitions', d: 'One agreed meaning for terms such as enrolled, retained and graduated.' },
      { t: 'Governance & privacy', d: 'Role-based access, lineage and audit trails for student and staff data.' },
      { t: 'AI assistant', d: 'Deans and planners ask questions in plain language and see the data behind each answer.' },
    ],
    deep: [
      'Most universities already have the data they need. The student information system knows who enrolled, the learning platform knows who is taking part, and finance knows what each program costs. The hard part is joining them, because each system uses its own codes, dates and definitions.',
      'With Datacairns, those systems feed one university data warehouse. Data is cleaned and modeled once around students, courses, programs and terms. Institutional research, faculties and leadership then work from the same numbers, and each group sees only the data it is allowed to see.',
      'Reports for accreditation bodies, ministries and rankings can be built from the same trusted tables each year instead of starting again. Teams spend less time collecting data and more time acting on it, from supporting students who are falling behind to planning which programs to grow.',
    ],
    outcomes: [],
  },
  {
    slug: 'banking-regulatory-reporting',
    sector: 'Banking',
    local: true,
    title: 'Regulatory reporting for banks',
    summary: 'Build regulatory reports from one banking data warehouse, with every figure traceable to its source.',
    sub: 'How a banking data warehouse could make regulatory reporting faster to prepare, easier to check and traceable to the source.',
    tags: ['Banking', 'Regulatory reporting', 'Compliance'],
    dataIn: 'core banking, lending, treasury, risk and general ledger data',
    aiDoes: 'explains what changed between reporting periods, with sources',
    teamGets: 'reports they can trace, check and defend',
    photo: bankingImg,
    alt: 'A bank building beside a report with charts and an approval check mark, on layered server platforms',
    imageBrief: 'bank building with stacked document layers in mint and black',
    tile: { bg: '#00D2AA', line: '#00A887', pebble: '#070908' },
    challenge:
      'Regulatory reports draw on core banking, lending, treasury, risk and finance systems that were never designed to agree with each other. Teams copy extracts into spreadsheets, reconcile them by hand and repeat the work every period. When a regulator asks where a number came from, finding the answer can take days.',
    solution: 'Datacairns gives risk, finance and compliance teams one governed source for every report:',
    points: [
      { t: 'One set of figures', d: 'risk, finance and compliance report from the same reconciled data.' },
      { t: 'Full traceability', d: 'lineage shows the path from a reported number back to the source system.' },
      { t: 'Repeatable reports', d: 'rules are defined once and reused every period.' },
      { t: 'In-country hosting', d: 'customer and transaction data can stay inside national borders.' },
    ],
    caps: [
      { t: 'Banking data model', d: 'Customers, accounts, transactions and exposures organized for reporting.' },
      { t: 'Data quality checks', d: 'Missing, late or conflicting data is found before it reaches a report.' },
      { t: 'Lineage & audit', d: 'A record of where data came from, how it changed and who used it.' },
      { t: 'Access control', d: 'Sensitive customer data limited by role, team and purpose.' },
    ],
    deep: [
      'Regulatory reporting is rarely hard because of the final template. It is hard because the numbers behind it come from systems with different customer IDs, product codes and cut-off times. Most of the effort goes into reconciling, and most of the risk sits in the spreadsheets where that happens.',
      'Datacairns brings those sources into one banking data warehouse. Data is matched, checked and modeled once, then reused across regulatory, risk and management reports. When a rule changes, the team updates it in one place.',
      'Compliance teams get more time to review and less to compile. Auditors and regulators can follow a figure from the report back to the original record, and new reporting requirements start from data that is already in order.',
    ],
    outcomes: [],
  },
  {
    slug: 'supply-chain-visibility',
    sector: 'Logistics',
    local: true,
    title: 'Supply chain visibility',
    summary: 'See orders, stock, shipments and suppliers in one place, and spot delays before customers do.',
    sub: 'How a logistics team could get supply chain visibility across orders, stock, shipments and suppliers from one trusted source.',
    tags: ['Logistics', 'Supply chain analytics', 'Inventory'],
    dataIn: 'orders, warehouse, transport, supplier and customs data',
    aiDoes: 'answers questions such as “which orders are late, and why?”',
    teamGets: 'earlier warning of delays and shortages',
    photo: supplyChainImg,
    alt: 'A container truck, stacked containers and a location pin on layered server platforms',
    imageBrief: 'truck and containers on stacked mint and black layers',
    tile: { bg: '#070908', line: '#3A4542', pebble: '#00D2AA' },
    challenge:
      'Orders sit in the ERP, stock in the warehouse system, shipments with carriers, and supplier updates in emails and Excel files. Nobody can see the whole journey, so teams learn about delays from customers and hold extra stock to feel safe.',
    solution: 'Datacairns joins every step of the supply chain in one data warehouse:',
    points: [
      { t: 'End-to-end view', d: 'follow an order from supplier to warehouse to customer.' },
      { t: 'Exceptions first', d: 'dashboards bring late shipments and low stock to the top.' },
      { t: 'Supplier performance', d: 'compare suppliers and carriers on lead time, quality and cost.' },
      { t: 'Plain-language answers', d: 'planners ask about stock and shipments without waiting for a report.' },
    ],
    caps: [
      { t: 'Any source', d: 'ERP, warehouse and transport systems, carrier files and spreadsheets.' },
      { t: 'Supply chain data model', d: 'Orders, items, locations and shipments linked by shared keys.' },
      { t: 'Dashboards', d: 'On-time delivery, stock cover, lead time and cost in one view.' },
      { t: 'Controlled sharing', d: 'Give partners the data they need without opening your systems.' },
    ],
    deep: [
      'Every system in a supply chain tells part of the story. The ERP knows what was ordered, the warehouse knows what arrived, and the carrier knows what is on the road. Visibility means joining those parts quickly enough to act on them.',
      'Datacairns loads data from each system and links it by order, item and location. Teams in purchasing, warehousing, transport and customer service then look at the same picture, and can move from a late delivery to the supplier or route behind it.',
      'With one view of the whole chain, teams can warn customers earlier, hold stock where it is needed and negotiate with suppliers using facts instead of impressions.',
    ],
    outcomes: [],
  },
  {
    slug: 'energy-data-management',
    sector: 'Energy & utilities',
    local: true,
    title: 'Energy data management',
    summary: 'Bring meter, asset and billing data together to understand consumption, losses and cost.',
    sub: 'How a utility or large energy user could manage meter, asset and billing data in one place to understand consumption, losses and cost.',
    tags: ['Energy', 'Utilities', 'Smart meters'],
    dataIn: 'smart meters, sensors, asset, billing and weather data',
    aiDoes: 'answers questions about consumption, cost and losses in plain language',
    teamGets: 'a clear view of use and cost by site, asset and customer',
    photo: energyImg,
    alt: 'Wind turbines, solar panels and an energy meter on layered server platforms',
    imageBrief: 'power lines and meter on stacked mint and black layers',
    tile: { bg: '#00D2AA', line: '#00A887', pebble: '#070908' },
    challenge:
      'Meters and sensors produce readings around the clock, while asset records, billing and contracts live in other systems. Analysts export files to compare them, gaps in the readings go unnoticed, and it is hard to say where energy is lost or why costs went up.',
    solution: 'Datacairns gives energy teams one governed home for operational and commercial data:',
    points: [
      { t: 'Meter to bill', d: 'readings, tariffs and invoices joined so differences stand out.' },
      { t: 'Clean readings', d: 'missing and unusual values are flagged before they affect reports.' },
      { t: 'Compare anything', d: 'consumption by site, asset, customer, hour or season.' },
      { t: 'In-country data', d: 'infrastructure data can stay under national jurisdiction.' },
    ],
    caps: [
      { t: 'High-volume history', d: 'Years of interval readings kept ready to query.' },
      { t: 'Asset context', d: 'Readings linked to the site, meter and equipment they came from.' },
      { t: 'Energy dashboards', d: 'Consumption, peak demand, losses and cost in one view.' },
      { t: 'Governance', d: 'Access by site, region and role, with a full audit trail.' },
    ],
    deep: [
      'Energy data is large, constant and often messy. A single site can produce readings every few minutes, and a meter that stops reporting looks the same as one with no demand unless someone checks. That makes good energy data management the starting point for any efficiency plan.',
      'Datacairns stores interval readings next to asset, billing and weather data, checks them as they arrive and models them by site and time. Operations, finance and sustainability teams then work from the same consumption figures.',
      'With trusted data in place, teams can find where energy is lost, check bills against real use, plan for peak demand and report emissions from the same source.',
    ],
    outcomes: [],
  },
  {
    slug: 'esg-reporting',
    sector: 'Sustainability',
    local: true,
    title: 'ESG reporting and data management',
    summary: 'Collect ESG data from every site and system once, and report it with evidence behind every number.',
    sub: 'How a sustainability team could manage ESG data in one place and prepare ESG reporting with evidence behind every number.',
    tags: ['ESG', 'Sustainability', 'Reporting'],
    dataIn: 'energy, travel, supplier, HR and finance data',
    aiDoes: 'answers questions about ESG metrics, with the source of each figure',
    teamGets: 'audit-ready ESG figures without the yearly scramble',
    photo: esgImg,
    alt: 'A green plant growing beside rising bars on layered server platforms',
    imageBrief: 'leaf resting on stacked mint and black layers',
    tile: { bg: '#070908', line: '#3A4542', pebble: '#00D2AA' },
    challenge:
      'ESG figures come from utility bills, travel systems, HR records, suppliers and site managers, usually by email and spreadsheet. The same data is collected again for each framework, methods change from year to year, and auditors ask for evidence that is hard to find.',
    solution: 'Datacairns turns ESG data management into a steady process instead of a yearly project:',
    points: [
      { t: 'Collect once', d: 'bring site, supplier and system data together and reuse it for each framework.' },
      { t: 'Evidence attached', d: 'every figure can be traced back to its source.' },
      { t: 'Consistent methods', d: 'calculations are defined once, so years can be compared.' },
      { t: 'Progress all year', d: 'track targets every month, not only at reporting time.' },
    ],
    caps: [
      { t: 'Any source', d: 'Utility files, Excel templates, HR, finance and supplier systems.' },
      { t: 'Metric library', d: 'Shared definitions for environmental, social and governance measures.' },
      { t: 'Lineage & audit', d: 'The path from a published figure back to the original record.' },
      { t: 'Dashboards', d: 'Progress against targets by site, business unit and year.' },
    ],
    deep: [
      'Most of the work in ESG reporting happens before anyone writes a report. Teams chase data from dozens of people, convert units, fill gaps and try to remember how last year’s number was calculated.',
      'Datacairns gives that work a permanent home. Data from each site and system is loaded on a schedule, checked and stored with its source. Calculations are kept with the data, so a change in method is visible and can be applied to earlier years.',
      'When it is time to report, the figures are already there with their evidence. The same data can support different frameworks, answer questions from investors and customers, and show leaders where action is making a difference.',
    ],
    outcomes: [],
  },
  {
    slug: 'financial-consolidation',
    sector: 'Corporate finance',
    local: true,
    title: 'Financial consolidation and reporting',
    summary: 'Bring the numbers from every entity and ERP together, and close the month from one version of the truth.',
    sub: 'How a group finance team could speed up financial consolidation and reporting across entities, ERPs and currencies.',
    tags: ['Finance teams', 'Consolidation', 'Management reporting'],
    dataIn: 'ledgers, budgets, bank and sales data from every entity',
    aiDoes: 'answers questions about variances in plain language, with the entries behind them',
    teamGets: 'one version of group results, with detail on demand',
    photo: consolidationImg,
    alt: 'Rising stacks of coins with a calculator and a chart on layered server platforms',
    imageBrief: 'coins and ledgers on stacked mint and black layers',
    tile: { bg: '#00D2AA', line: '#00A887', pebble: '#070908' },
    challenge:
      'Groups grow faster than their systems. Each entity has its own ERP, chart of accounts and currency, and head office joins them in large Excel files. The close takes too long, a late correction means starting again, and nobody is sure which file is final.',
    solution: 'Datacairns gives group finance one governed place for every entity’s numbers:',
    points: [
      { t: 'Every ERP together', d: 'load ledgers from different systems without replacing them.' },
      { t: 'One chart of accounts', d: 'local accounts mapped to the group structure once and reused.' },
      { t: 'From total to transaction', d: 'move from a group figure to the entries behind it.' },
      { t: 'Actuals and budget', d: 'compare results, budget and forecast in the same report.' },
    ],
    caps: [
      { t: 'Finance data model', d: 'Entities, accounts, periods and currencies in a shared structure.' },
      { t: 'Excel friendly', d: 'Load Excel files alongside ERP data, with checks on what comes in.' },
      { t: 'Controls', d: 'Role-based access, lineage and a record of every change.' },
      { t: 'Management reports', d: 'Group, entity and cost-center views from the same data.' },
    ],
    deep: [
      'Consolidation in spreadsheets works until it does not. Each new entity adds another file, another mapping and another person who knows how it works. The process ends up depending on a few people and a lot of late nights.',
      'Datacairns loads each entity’s ledger into one data warehouse and maps it to the group chart of accounts. Mappings and rules are stored centrally, so when a local correction arrives the group numbers can be refreshed instead of rebuilt.',
      'Finance keeps its existing ERPs and gains a single place to report from. Leaders see group results sooner, can ask why a number moved, and get an answer that leads back to the ledger.',
    ],
    outcomes: [],
  },
  {
    slug: 'customer-360',
    sector: 'Sales & marketing',
    local: true,
    title: 'Customer 360',
    summary: 'Join sales, service, marketing and billing data into one complete view of each customer.',
    sub: 'How sales, marketing and service teams could share one customer 360 view built on trusted, governed data.',
    tags: ['Customer 360', 'CRM', 'Customer data'],
    dataIn: 'CRM, sales, support, billing, web and marketing data',
    aiDoes: 'answers questions about customers and segments in plain language',
    teamGets: 'one customer view that every team trusts',
    photo: customerImg,
    alt: 'A person figure circled by sales, support, payment and marketing icons, on layered server platforms',
    imageBrief: 'person icon surrounded by connected pebbles in mint and black',
    tile: { bg: '#070908', line: '#3A4542', pebble: '#00D2AA' },
    challenge:
      'Sales looks at the CRM, support at tickets, finance at invoices and marketing at campaign lists. The same customer appears under different names in each one, so teams contact people at the wrong moment and nobody can say who the best customers are.',
    solution: 'Datacairns brings every customer record together in one customer 360 platform:',
    points: [
      { t: 'One profile', d: 'duplicate records matched and joined into a single customer.' },
      { t: 'Full history', d: 'purchases, tickets, invoices and campaigns on one timeline.' },
      { t: 'Better segments', d: 'group customers by what they really buy and need.' },
      { t: 'Consent respected', d: 'privacy choices stored with the profile and applied to its use.' },
    ],
    caps: [
      { t: 'Connected systems', d: 'CRM, ERP, support, e-commerce and marketing tools.' },
      { t: 'Customer matching', d: 'Rules that link records for the same person or company.' },
      { t: 'Customer dashboards', d: 'Value, activity and open issues by customer and segment.' },
      { t: 'Privacy controls', d: 'Access to personal data limited by role and purpose.' },
    ],
    deep: [
      'A customer 360 view sounds simple: everything you know about a customer in one place. In practice the details are scattered, spelled differently and owned by different teams, which is why many projects stop at a dashboard nobody trusts.',
      'Datacairns starts with the data. Records from each system are loaded, matched and joined into one profile in the data warehouse, with clear rules for which source wins when they disagree. Teams keep the tools they use and share the same facts underneath.',
      'Sales sees open support issues before a call, marketing stops promoting what a customer already owns, and leaders can see which customers are growing and which are going quiet.',
    ],
    outcomes: [],
  },
  {
    slug: 'retail',
    sector: 'Retail',
    local: true,
    title: 'Retail demand forecasting',
    summary: 'Give planners clean sales, stock and promotion history in one place, the foundation every good forecast needs.',
    sub: 'How a retail data warehouse could give planners the clean sales, stock and promotion history that retail demand forecasting depends on.',
    tags: ['Retail', 'Demand planning', 'Inventory'],
    dataIn: 'store, e-commerce, stock, promotion and loyalty data',
    aiDoes: 'answers questions about sales, margin and stock in plain language',
    teamGets: 'forecasts that start from the same trusted numbers',
    photo: retailImg,
    alt: 'Shopping bags and gift boxes on layered server platforms',
    imageBrief: 'shopping bag or storefront in stacked mint and black layers',
    tile: { bg: '#00D2AA', line: '#00A887', pebble: '#070908' },
    challenge:
      'Store sales, e-commerce, stock and promotions live in separate systems. Forecasts are built in spreadsheets from partial data, so shelves end up over- or under-stocked and every team argues from its own numbers.',
    solution: 'Datacairns brings every channel into one retail data warehouse:',
    points: [
      { t: 'Every channel together', d: 'store, online and loyalty sales in one history by product and day.' },
      { t: 'Promotions in context', d: 'see which peaks came from an offer and which were real demand.' },
      { t: 'Stock next to sales', d: 'separate low demand from an empty shelf.' },
      { t: 'Plain-language answers', d: 'merchandisers ask about sales, margin and stock without waiting for a report.' },
    ],
    caps: [
      { t: 'Retail data model', d: 'Products, stores, days, prices and promotions linked together.' },
      { t: 'Planning dashboards', d: 'Sales trends, stock cover and sell-through by store and product.' },
      { t: 'Forecast ready', d: 'Clean history for your planners and the forecasting tools they use.' },
      { t: 'Customer data governance', d: 'Consent-aware access to customer data, controlled by role.' },
    ],
    deep: [
      'A forecast is only as good as the history behind it. If a product sold nothing last week, was there no demand, or was the shelf empty? Without sales, stock and promotions side by side, a planner cannot tell, and neither can a forecasting tool.',
      'With Datacairns, sales, stock, price and promotion data land in one retail data warehouse, cleaned and organized by product, store and day. Planning, merchandising and supply chain teams all start from the same history.',
      'Planners spend less time preparing data and more time on judgment. Forecasts can be compared with what really happened, and the same trusted base is ready for more advanced forecasting models when the business wants them.',
    ],
    outcomes: [],
  },
  {
    slug: 'manufacturing',
    sector: 'Manufacturing',
    local: true,
    title: 'Predictive maintenance',
    summary: 'Join machine, maintenance and production data so engineers can see trouble building before a breakdown.',
    sub: 'How a manufacturing data warehouse could join machine, maintenance and production data as the base for predictive maintenance.',
    tags: ['Manufacturing', 'Maintenance', 'Machine data'],
    dataIn: 'machine sensors, maintenance, production and quality records',
    aiDoes: 'answers questions about machines, faults and downtime in plain language',
    teamGets: 'maintenance planned on condition, not only on the calendar',
    photo: manufacturingImg,
    alt: 'A robotic arm lifting a box from a conveyor beside two gears, on layered server platforms',
    imageBrief: 'robotic arm or machine part with flowing sensor signals',
    tile: { bg: '#070908', line: '#3A4542', pebble: '#00D2AA' },
    challenge:
      'Machines and sensors generate constant data, but it sits in separate plant systems. Maintenance runs on fixed schedules or starts after something breaks, and engineers struggle to combine machine readings with maintenance history, production plans and quality records.',
    solution: 'Datacairns connects the factory floor to one manufacturing data warehouse:',
    points: [
      { t: 'Machine data in context', d: 'sensor readings next to maintenance, production and quality records.' },
      { t: 'Spot the drift', d: 'compare each machine with its own history and with similar machines.' },
      { t: 'Know the cause', d: 'link downtime and scrap to the machine, part and shift.' },
      { t: 'Ready for prediction', d: 'the labeled history that predictive models need, collected from day one.' },
    ],
    caps: [
      { t: 'Plant connections', d: 'Sensor, maintenance, ERP and quality data from every line.' },
      { t: 'Machine history', d: 'Years of readings kept with the failures and repairs that followed.' },
      { t: 'Maintenance dashboards', d: 'Downtime, faults and repair time by machine and site.' },
      { t: 'Plant-level governance', d: 'Access to plant data controlled by site, line and role.' },
    ],
    deep: [
      'Most factories already collect the signals that warn of a breakdown. The difficulty is that vibration, temperature and cycle-time readings live in one system, while maintenance history and production plans live in others. Without all of them together, it is hard to tell a harmless spike from the start of a failure.',
      'Datacairns brings machine data into the same warehouse as maintenance, production and quality records. Engineers can see what a machine looked like in the weeks before past failures and watch for the same pattern today.',
      'That is the first step of any predictive maintenance program. It helps teams plan repairs around the condition of the equipment now, and it builds the clean, labeled history that predictive models learn from.',
    ],
    outcomes: [],
  },
  {
    slug: 'real-estate-data-analytics',
    sector: 'Real estate',
    local: true,
    title: 'Real estate data analytics',
    summary: 'See occupancy, leases, income and costs across every property in one place.',
    sub: 'How a developer or property manager could use real estate data analytics to see occupancy, leases, income and costs across every property.',
    tags: ['Real estate', 'Property management', 'Portfolio reporting'],
    dataIn: 'leases, sales, maintenance, finance and market data',
    aiDoes: 'answers questions about occupancy, leases and income in plain language',
    teamGets: 'one view of performance across the portfolio',
    photo: realEstateImg,
    alt: 'Office towers and a house with trees on layered server platforms',
    imageBrief: 'towers on stacked mint and black layers',
    tile: { bg: '#00D2AA', line: '#00A887', pebble: '#070908' },
    challenge:
      'Leasing, sales, facilities and finance each use a different system, and many buildings still report by spreadsheet. Portfolio reports take weeks, lease renewals are missed, and it is hard to compare one property with another.',
    solution: 'Datacairns gives property teams one real estate data analytics platform:',
    points: [
      { t: 'Whole portfolio', d: 'every building, unit and lease in one consistent structure.' },
      { t: 'Income and cost', d: 'rent, service charges and maintenance side by side for each property.' },
      { t: 'Renewals in sight', d: 'see which leases end soon and what they are worth.' },
      { t: 'Market context', d: 'compare your prices and occupancy with outside market data.' },
    ],
    caps: [
      { t: 'Any source', d: 'Property management, CRM, finance and facilities systems, plus Excel.' },
      { t: 'Property data model', d: 'Buildings, units, tenants and leases linked together.' },
      { t: 'Portfolio dashboards', d: 'Occupancy, collections, yield and cost by property and region.' },
      { t: 'Governance', d: 'Tenant and financial data limited by role, with an audit trail.' },
    ],
    deep: [
      'Property companies hold detailed data about every unit, but rarely in one place. Leasing tracks tenants, facilities tracks repairs and finance tracks payments, often with different names for the same building.',
      'Datacairns brings those systems together around a shared list of properties, units and leases. Reports that once needed files from every building manager can come from one source, and leaders can move from the whole portfolio down to a single unit.',
      'With clear numbers, teams can act on vacant units sooner, plan maintenance budgets from real costs and decide which properties to invest in, improve or sell.',
    ],
    outcomes: [],
  },
];

/** Built-in use cases, used when the CMS is not configured or cannot be reached. */
export const fallbackUseCases = all.filter((u) => !u.hidden);

export const useCaseHref = (u: UseCase) => `/use-cases/${u.slug}/`;
