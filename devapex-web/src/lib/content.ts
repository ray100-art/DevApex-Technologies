export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: "code" | "wrench" | "workflow" | "brain" | "shield" | "server" | "palette" | "graduation";
  headline: string;
  intro: string;
  problems: string[];
  deliverables: { title: string; body: string }[];
  packages: { name: string; price: string; summary: string; includes: string[] }[];
  stack: string[];
  faqs: { q: string; a: string }[];
  /** Shown on the service page when some work is delivered with specialist partners. */
  partnerNote?: string;
};

// Eight practice areas. Prices are starting points ("from") for planning
// conversations, not quotes. Slugs of the original four services are unchanged.
export const services: Service[] = [
  {
    slug: "software-development",
    name: "Software & Web Development",
    short: "Custom web systems, mobile apps, websites, ERP and POS, built around how your organisation actually works.",
    icon: "code",
    headline: "Systems that replace spreadsheets, paperwork and guesswork",
    intro:
      "We design and build web platforms, mobile apps, business websites and integrations for Kenyan organisations. Every build starts from your real process, integrates M-Pesa and KRA eTIMS where money moves, and is handed over with documentation and training.",
    problems: [
      "Records live in Excel files, notebooks and WhatsApp chats",
      "M-Pesa payments are matched to customers by hand at month end",
      "Off-the-shelf software forces you to change how you work",
      "Your systems do not talk to each other, so staff type the same data twice",
    ],
    deliverables: [
      { title: "Custom web platforms", body: "Management systems, portals and dashboards with role-based access for your team." },
      { title: "Mobile apps", body: "Android and cross-platform apps for staff, members or customers, including offline use." },
      { title: "Business websites & e-commerce", body: "Fast, search-friendly websites and online stores you can update yourself." },
      { title: "M-Pesa, eTIMS & integrations", body: "Daraja STK Push and C2B, KRA eTIMS invoicing, bank and SMS APIs, and links between your existing systems." },
      { title: "ERP & point of sale", body: "Setup and customisation of ERP (such as Odoo) and POS systems for stock, sales and accounts." },
      { title: "USSD & SMS services", body: "USSD menus and bulk or two-way SMS for customers and members without smartphones." },
    ],
    packages: [
      { name: "Website", price: "From KES 60,000", summary: "A professional site that brings in enquiries.", includes: ["Up to 8 pages", "Mobile-first design", "Enquiry form and WhatsApp", "Basic SEO and analytics"] },
      { name: "Business system", price: "From KES 250,000", summary: "A custom system for one core process.", includes: ["Discovery workshop", "Web app with user roles", "M-Pesa integration", "Training and 30 days support"] },
      { name: "Platform", price: "Custom quote", summary: "Multi-module platforms and mobile apps.", includes: ["Product strategy", "Web and mobile apps", "Integrations and APIs", "Ongoing support plan"] },
    ],
    stack: ["Java / Spring Boot", "Python / FastAPI", "React", "Next.js", "TypeScript", "PostgreSQL", "MySQL", "Android", "M-Pesa Daraja", "KRA eTIMS", "Odoo", "Docker"],
    faqs: [
      { q: "Who owns the code?", a: "You do. On final payment, ownership of the custom code and your data transfers to you, as written in the contract." },
      { q: "How long does a typical system take?", a: "A focused business system usually takes 6 to 10 weeks from signed scope to launch. We agree a timeline after the discovery workshop." },
      { q: "Should we build custom software or buy an existing product?", a: "If a ready product fits most of your process, we will recommend it and set it up. We build custom only where it clearly pays off." },
    ],
  },
  {
    slug: "software-maintenance",
    name: "Software Maintenance & Support",
    short: "Monthly care for your websites and systems: fixes, updates, security patches, hosting and monitoring.",
    icon: "wrench",
    headline: "Keep your systems running long after launch day",
    intro:
      "Software needs looking after. We keep your websites and business systems secure, updated and online, fix problems within agreed response times, and take over systems whose original developer is no longer around.",
    problems: [
      "The developer who built your system has left and nobody can change it",
      "Your website goes down and you only find out from customers",
      "Small bugs pile up because every fix needs a new negotiation",
      "Nobody has updated the software or its security in years",
    ],
    deliverables: [
      { title: "Bug fixes & small changes", body: "A monthly allowance of support hours for fixes and improvements, with agreed response times." },
      { title: "Updates & security patches", body: "Framework, plugin and server updates applied and tested, so known vulnerabilities are closed." },
      { title: "Hosting & monitoring", body: "Reliable hosting, uptime checks, SSL renewal and daily backups, with alerts when something breaks." },
      { title: "System takeover", body: "A technical audit of a system someone else built, then documentation and a plan to stabilise it." },
    ],
    packages: [
      { name: "Website care", price: "From KES 5,000 / month", summary: "For business websites and small apps.", includes: ["Hosting and SSL", "Monthly updates", "Daily backups", "Uptime monitoring"] },
      { name: "System support", price: "From KES 15,000 / month", summary: "For business systems your team relies on.", includes: ["Support hours each month", "Agreed response times", "Security patches", "Monthly health report"] },
      { name: "Takeover audit", price: "From KES 20,000", summary: "For systems built by someone else.", includes: ["Code and server review", "Risk report", "Documentation", "Stabilisation plan"] },
    ],
    stack: ["Linux servers", "Docker", "GitHub Actions", "Uptime monitoring", "Automated backups", "Cloudflare", "Java", "Python", "PHP", "JavaScript"],
    faqs: [
      { q: "Can you support a system you did not build?", a: "Yes. We start with a takeover audit so we understand the code and the risks before committing to response times." },
      { q: "What happens if we need more hours in a month?", a: "Extra work is quoted in writing before it starts, at the same hourly rate as your plan. No surprise invoices." },
    ],
  },
  {
    slug: "workflow-automation",
    name: "Workflow Automation & Integration",
    short: "Automate repetitive work: approvals, reports, invoices, WhatsApp chatbots and apps that talk to each other.",
    icon: "workflow",
    headline: "Let software do the repetitive work your team does every day",
    intro:
      "Copying data between systems, chasing approvals and building the same report every week costs hours. We map those tasks and automate them with reliable workflows, chatbots and integrations, so your team can focus on work that needs people.",
    problems: [
      "Staff copy data from emails and forms into spreadsheets by hand",
      "Approvals stall in inboxes and WhatsApp groups",
      "The same weekly report is rebuilt from scratch every time",
      "Customers wait for answers to questions a chatbot could handle",
    ],
    deliverables: [
      { title: "Workflow automation", body: "Automated steps between forms, email, spreadsheets, M-Pesa and your systems, with error alerts." },
      { title: "WhatsApp & web chatbots", body: "Assistants that answer common questions, take orders or bookings, and hand over to a person when needed." },
      { title: "Approvals & documents", body: "Digital approval flows, automatic invoices, receipts and letters generated from your data." },
      { title: "Scheduled reports", body: "Reports and summaries compiled and sent automatically to the right people every day or week." },
    ],
    packages: [
      { name: "Single workflow", price: "From KES 15,000", summary: "Automate one repetitive task end to end.", includes: ["Process mapping", "Automated workflow", "Error alerts", "Handover guide"] },
      { name: "Chatbot", price: "From KES 35,000", summary: "A WhatsApp or website assistant.", includes: ["Conversation design", "FAQ and order handling", "Handover to staff", "30 days tuning"] },
      { name: "Automation programme", price: "Custom quote", summary: "Automate several processes across teams.", includes: ["Automation audit", "Prioritised roadmap", "Integrations", "Monitoring and support"] },
    ],
    stack: ["n8n", "Zapier", "Power Automate", "WhatsApp Business API", "Google Apps Script", "Webhooks & REST APIs", "LLMs"],
    faqs: [
      { q: "Are there running costs after setup?", a: "Sometimes. Automation tools and the WhatsApp Business API can have monthly or per-message fees from the provider. We tell you these in the quote and choose the cheapest option that is reliable." },
      { q: "What happens when an automation fails?", a: "Every workflow we build sends an alert when a step fails, and logs what happened so it can be fixed and rerun." },
    ],
  },
  {
    slug: "ai-data-solutions",
    name: "Data & AI Solutions",
    short: "Data pipelines, dashboards and practical AI that turn the data you already have into decisions.",
    icon: "brain",
    headline: "Turn the data you already collect into decisions you can defend",
    intro:
      "Most organisations sit on years of records they never use. We digitise and connect that data with reliable pipelines, build dashboards your managers will actually open, and apply AI only where it measurably saves time or money.",
    problems: [
      "Reports take days to compile and are out of date when they arrive",
      "Data sits in different systems that do not talk to each other",
      "Years of records are still on paper files",
      "You suspect AI could help but do not know where to start safely",
    ],
    deliverables: [
      { title: "Data pipelines", body: "Automated collection and cleaning from your systems, M-Pesa statements, spreadsheets and APIs." },
      { title: "Data warehousing", body: "One organised store for data from all your systems, ready for reporting and analysis." },
      { title: "Dashboards & reporting", body: "Live dashboards for collections, sales, performance or operations, built on clean data." },
      { title: "Applied AI", body: "Prediction, computer vision and assistants, scoped to a measurable result." },
      { title: "Document AI", body: "Reading invoices, forms and IDs automatically so staff stop retyping them." },
      { title: "Records digitisation", body: "Scanning and capturing paper records into a searchable, backed-up system." },
    ],
    packages: [
      { name: "Readiness review", price: "From KES 40,000", summary: "Know where data and AI can pay off.", includes: ["Stakeholder interviews", "Data audit", "Prioritised use cases", "Written roadmap"] },
      { name: "Dashboard", price: "From KES 150,000", summary: "One reliable source of truth.", includes: ["Data pipeline and cleaning", "Interactive dashboard", "Automated refresh", "Team training"] },
      { name: "AI solution", price: "Custom quote", summary: "A model or assistant in production.", includes: ["Proof of concept", "Accuracy evaluation", "Integration", "Monitoring"] },
    ],
    stack: ["Python", "pandas", "SQL", "PostgreSQL", "Power BI", "LLMs via Groq", "Structured AI outputs", "Computer vision", "scikit-learn", "OCR"],
    faqs: [
      { q: "Do we need a lot of data to use AI?", a: "Not always. The readiness review tells you honestly whether your data is enough, and what to start collecting if it is not." },
      { q: "Is our data safe with you?", a: "We sign a data processing agreement, follow Kenya's Data Protection Act 2019, and only access the data a project needs." },
    ],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity & Data Protection",
    short: "Security assessments, Data Protection Act compliance, staff awareness training, backup and incident response.",
    icon: "shield",
    headline: "Protect your systems, your data and your reputation",
    intro:
      "Kenyan organisations face phishing, ransomware and M-Pesa fraud, and the Data Protection Act 2019 now carries real penalties. We find your weak points, fix the important ones first, help you comply with the law, and train your staff to spot attacks.",
    problems: [
      "Staff share passwords and nobody controls who can access what",
      "You are not sure whether you must register with the Data Commissioner",
      "There is no plan for what to do if you are hacked or lose data",
      "Phishing emails and fake M-Pesa messages keep reaching your team",
    ],
    deliverables: [
      { title: "Security assessment", body: "A review of your devices, network, accounts, websites and systems, with risks ranked by priority." },
      { title: "Vulnerability testing", body: "Scanning and penetration testing of your websites, apps and networks, with a fix list." },
      { title: "Data Protection compliance", body: "Help with Data Commissioner registration, impact assessments, privacy notices and data policies." },
      { title: "Security awareness training", body: "Practical sessions and phishing simulations that teach staff how attacks really look." },
      { title: "Backup & recovery", body: "Tested backups and a recovery plan so an attack or failure does not stop your work." },
      { title: "Incident response", body: "Help to contain an attack, recover systems and meet the legal duty to report data breaches." },
    ],
    packages: [
      { name: "Security health check", price: "From KES 20,000", summary: "Find your biggest risks quickly.", includes: ["Accounts and access review", "Device and network check", "Backup review", "Prioritised fix list"] },
      { name: "Data Protection compliance", price: "From KES 35,000", summary: "Meet the Data Protection Act 2019.", includes: ["Registration support", "Data inventory", "Policies and notices", "Staff briefing"] },
      { name: "Penetration test", price: "Custom quote", summary: "In-depth testing of an app or network.", includes: ["Agreed scope and rules", "Testing and evidence", "Report with fixes", "Retest after fixes"] },
    ],
    stack: ["OWASP testing guides", "Nmap", "Burp Suite", "Microsoft 365 security", "Google Workspace security", "Firewalls", "Endpoint protection", "Encrypted backups"],
    faqs: [
      { q: "Do we have to register with the Office of the Data Protection Commissioner?", a: "Most organisations that handle personal data above certain thresholds must register. We check your situation and handle the paperwork. Government fees are billed separately." },
      { q: "Will testing disrupt our systems?", a: "Testing follows written rules agreed with you in advance, and risky tests are scheduled outside working hours." },
    ],
    partnerNote: "Specialist work such as certified penetration testing is delivered with vetted security partners, with DevApex as your single point of contact.",
  },
  {
    slug: "it-support-networking",
    name: "Cloud & IT Infrastructure",
    short: "Networks, cloud, email, devices, CCTV and IT support, with a support line that answers.",
    icon: "server",
    headline: "IT that stays up, so your team can get on with their work",
    intro:
      "We set up and look after the networks, cloud services, email, devices and security cameras your organisation depends on. Clear monthly plans, documented systems and a named contact replace the scramble every time something breaks.",
    problems: [
      "The internet or network goes down and nobody knows why",
      "Files live on one computer, with no cloud copy or remote access",
      "There is no backup, or nobody has tested the backup",
      "Every IT problem means calling a different person",
    ],
    deliverables: [
      { title: "Network setup", body: "Structured cabling, Wi-Fi, firewalls and secure remote access for offices and schools." },
      { title: "Cloud & email", body: "Google Workspace or Microsoft 365 setup, migration and administration." },
      { title: "Cloud hosting & DevOps", body: "Moving systems to the cloud, hosting, automated deployments and cost control." },
      { title: "CCTV & access control", body: "Cameras, door access and biometric attendance, installed and supported." },
      { title: "Managed support", body: "Monthly support plans with response times, maintenance visits and an asset register." },
      { title: "Hardware sourcing", body: "Laptops, servers and network equipment specified, sourced and set up." },
    ],
    packages: [
      { name: "IT health check", price: "From KES 15,000", summary: "Find the risks before they cost you.", includes: ["Network and device review", "Backup check", "Written findings", "Prioritised fixes"] },
      { name: "Managed support", price: "From KES 20,000 / month", summary: "A dependable IT department on call.", includes: ["Remote and on-site support", "Agreed response times", "Monthly maintenance", "Asset register"] },
      { name: "Office setup", price: "Custom quote", summary: "New office, network upgrade or cloud move.", includes: ["Site survey", "Equipment sourcing", "Installation", "Documentation"] },
    ],
    stack: ["Cisco / MikroTik", "Ubiquiti", "Microsoft 365", "Google Workspace", "AWS / Azure", "Docker", "Linux", "Windows Server", "Hikvision CCTV"],
    faqs: [
      { q: "Do you support organisations outside Nairobi?", a: "Remote support works anywhere. On-site visits outside Nairobi are planned in advance and billed for travel." },
      { q: "Can you work with our existing equipment?", a: "Usually yes. The health check tells you what to keep, what to fix and what to replace." },
    ],
  },
  {
    slug: "creative-digital",
    name: "Creative & Digital Marketing",
    short: "Branding, graphic design, UI/UX, motion graphics, SEO and social media management.",
    icon: "palette",
    headline: "Look as professional as the work you do",
    intro:
      "Good design builds trust before anyone reads a word. We create brands, graphics, product designs and videos, then help you reach customers with search, social media and campaigns that are measured, not guessed.",
    problems: [
      "Your logo and materials look different everywhere they appear",
      "Social media pages are inactive or posted to without a plan",
      "Customers cannot find you on Google",
      "Your app or website works, but people find it confusing to use",
    ],
    deliverables: [
      { title: "Branding & identity", body: "Logos, colours, typography and brand guidelines that work on screen and in print." },
      { title: "Graphic design", body: "Social media graphics, posters, flyers, company profiles, reports and presentations." },
      { title: "UI/UX design", body: "Research, wireframes and clickable designs for websites and apps, tested with real users." },
      { title: "Motion graphics & video", body: "Animated explainers, product demos and short videos for social media." },
      { title: "SEO & digital marketing", body: "Google Business Profile, search optimisation and paid campaigns with clear reporting." },
      { title: "Social media management", body: "Content calendars, posting, community replies and monthly performance reports." },
    ],
    packages: [
      { name: "Logo & brand starter", price: "From KES 8,000", summary: "A professional identity to start with.", includes: ["Logo concepts", "Colour palette and fonts", "Social media kit", "Source files"] },
      { name: "Social media management", price: "From KES 15,000 / month", summary: "Consistent, planned posting.", includes: ["Monthly content calendar", "Designed posts", "Community replies", "Monthly report"] },
      { name: "Brand & campaign", price: "Custom quote", summary: "Full identity, website design or campaign.", includes: ["Brand strategy", "Design system", "Campaign assets", "Performance tracking"] },
    ],
    stack: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Canva", "After Effects", "Google Analytics", "Google Business Profile", "Meta Business Suite"],
    faqs: [
      { q: "Do we own the designs?", a: "Yes. On final payment you receive the source files and full rights to use the designs." },
      { q: "How many revisions are included?", a: "Each package includes two rounds of revisions. The number is written in the quote so there are no surprises." },
    ],
  },
  {
    slug: "training-consultancy",
    name: "Training & Consultancy",
    short: "Practical digital skills for your team, IT audits and independent advice before you invest in technology.",
    icon: "graduation",
    headline: "Make better technology decisions, and give your team the skills to use them",
    intro:
      "We train teams on the systems they use every day and advise leaders before they spend on technology. Training is hands-on and built around your tools; advice is independent and written down.",
    problems: [
      "You bought a system but staff still work around it",
      "Vendors give conflicting advice and you cannot judge who is right",
      "Your team needs data, Excel or digital skills to do their jobs well",
      "You are planning a digital project and want to avoid expensive mistakes",
    ],
    deliverables: [
      { title: "Team training", body: "Hands-on sessions on your systems, Excel and data skills, cybersecurity awareness and AI tools." },
      { title: "Public workshops", body: "Short practical courses for professionals, online or in Nairobi." },
      { title: "Technology advisory", body: "Independent advice on vendor selection, project scoping and digital strategy." },
      { title: "IT audits", body: "An independent review of your systems, spending and risks, with a written improvement plan." },
      { title: "Project oversight", body: "We sit on your side of the table during a vendor-led project to protect scope and quality." },
      { title: "Internships & bootcamps", body: "Structured, hands-on programmes that prepare young people for technology careers." },
    ],
    packages: [
      { name: "Workshop seat", price: "From KES 5,000", summary: "Practical skills in a half-day or one-day session.", includes: ["Hands-on exercises", "Course materials", "Certificate of attendance"] },
      { name: "Team training", price: "From KES 45,000", summary: "On-site training built around your tools.", includes: ["Needs assessment", "Custom materials", "Up to 20 participants", "Follow-up session"] },
      { name: "Advisory", price: "From KES 25,000", summary: "Independent advice before you commit.", includes: ["Requirements review", "Vendor comparison", "Written recommendation"] },
    ],
    stack: ["Microsoft Excel", "Power BI", "Google Workspace", "Cybersecurity basics", "Generative AI tools"],
    faqs: [
      { q: "Can training be done at our premises?", a: "Yes. Team training is usually delivered on-site; public workshops run online or at a Nairobi venue." },
      { q: "Do you give certificates?", a: "Every participant who completes a course receives a DevApex certificate of attendance." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export type CaseStudy = {
  slug: string;
  title: string;
  name: string;
  sector: string;
  kind: "Live" | "Working prototype" | "In development";
  summary: string;
  challenge: string[];
  solution: string[];
  engineering: string[];
  note?: string;
  stack: string[];
  services: string[];
  links: { label: string; href: string }[];
  /** Screenshot in /public/work, 1200x750. */
  image?: { src: string; alt: string };
  /** Shown instead of a screenshot when there is none yet. */
  panel?: { eyebrow: string; rows: { label: string; value: string }[] };
  /** Set when the source code is private, so no broken link is shown. */
  privateSource?: boolean;
  featured?: boolean;
};

// Self-initiated products built in-house by the DevApex founder. Every claim here
// is backed by the source code or the live system; nothing is presented as client work.
const gh = (repo: string) => `https://github.com/briandungu/${repo}`;

export const caseStudies: CaseStudy[] = [
  {
    slug: "parknairobi",
    name: "ParkNairobi",
    title: "ParkNairobi: smart parking with live bays and M-Pesa payments",
    sector: "Transport & smart cities",
    kind: "Live",
    featured: true,
    summary:
      "Drivers find a free bay on a live map, hold it for 15 minutes and pay with M-Pesa. Bay status comes from entry and exit sensor events and is pushed to every open map instantly, so nobody has to refresh.",
    challenge: [
      "In a busy town centre, drivers can circle for twenty minutes looking for a space that may not exist.",
      "Parking fees are paid to a clerk or by SMS code without a link to the actual bay, which is slow and hard to audit.",
      "Operators have no live view of occupancy across their parking areas.",
    ],
    solution: [
      "A map of parking lots and bays, coloured by status, that updates live as cars enter and leave.",
      "Booking: a driver holds a bay for 15 minutes, and an unpaid hold expires on its own.",
      "M-Pesa STK Push payment, with the phone prompt, the callback and status updates in the web app.",
      "A sensor endpoint that accepts entry and exit events, so real hardware can drive occupancy.",
      "An admin console for lots, bays, bookings and payments.",
    ],
    engineering: [
      "M-Pesa callbacks are idempotent: Safaricom can send the same result twice and the payment still settles once, and the amount is checked against the booking price.",
      "JWT authentication with driver and admin roles, checked on the WebSocket channel as well as the REST API, so nobody can listen in on admin updates.",
      "Eight Flyway migrations own the schema, and the whole stack runs from Docker Compose.",
    ],
    note: "The public demo runs without live Daraja credentials, so M-Pesa checkout is switched off there. It is hosted on free plans, so the first request after a quiet period can take up to a minute.",
    stack: ["Java 21", "Spring Boot 3", "MySQL", "Flyway", "Spring Security + JWT", "WebSocket (STOMP)", "M-Pesa Daraja", "Leaflet", "Docker"],
    services: ["software-development"],
    links: [
      { label: "Live demo", href: "https://parknairobi.netlify.app" },
      { label: "API code", href: gh("Park-Nairobi-Backend") },
      { label: "Web code", href: gh("Park-Nairobi-Frontend") },
    ],
    image: {
      src: "/work/parknairobi.webp",
      alt: "ParkNairobi driver dashboard: a map of Nairobi parking bays within a 5 km radius, with free, taken and reserved counts and a list of bays to book",
    },
  },
  {
    slug: "daktariassist",
    name: "DaktariAssist",
    title: "DaktariAssist: an AI second opinion for Kenyan clinicians",
    sector: "Healthcare · AI",
    kind: "Live",
    featured: true,
    summary:
      "A clinician enters a patient's symptoms, observations and, optionally, a proposed diagnosis. Tested rules calculate safety scores first, then an AI model reviews the case, suggests what else to rule out and which tests are available in Kenya, and answers follow-up questions. A chat mode handles problems that need no form at all.",
    challenge: [
      "A clinical officer at a rural dispensary often has nobody to ask for a second opinion.",
      "Conditions common in the region, such as malaria, typhoid and TB, can present alike.",
      "Generic AI chat tools give answers that are hard to act on and cannot be trusted when they fail.",
    ],
    solution: [
      "Rule-based scores: NEWS2, qSOFA, MEOWS in pregnancy and postpartum, IMCI danger signs for children, and checks on glucose, weight and MUAC.",
      "An AI review of the proposed diagnosis, with differentials, investigations and red flags, then a follow-up chat on the same case.",
      "A chat mode with no form: the clinician describes the patient and gets likely and dangerous causes, tests, first steps and when to refer.",
      "A guard that strips drug doses the model should not produce, and a check in the browser that stops names, phone and ID numbers from being sent.",
    ],
    engineering: [
      "The safety scores are deterministic Java with unit tests and run before the model is called, so clinicians still get alerts if the AI is slow or down.",
      "The model must answer in JSON that is parsed into validated, size-limited objects; nothing it writes is ever inserted as HTML.",
      "An evaluation script runs 20 Kenyan cases against the live server after every prompt change.",
      "A per-client rate limit protects the public demo from draining the API key.",
    ],
    note: "A decision-support prototype, not a medical device. It has not been clinically validated; clinical judgement always rests with the treating clinician.",
    stack: ["Java 21", "Spring Boot 4", "Groq (GPT-OSS 120B)", "Structured AI outputs", "JavaScript", "Docker", "GitHub Actions"],
    services: ["ai-data-solutions", "software-development"],
    links: [
      { label: "Live demo", href: "https://daktariassist.onrender.com" },
      { label: "Source code", href: gh("DaktariAssist") },
    ],
    image: {
      src: "/work/daktariassist.webp",
      alt: "DaktariAssist showing a NEWS2 score, safety alerts and an AI second opinion for a sample malaria case",
    },
  },
  {
    slug: "ticket-operations",
    name: "Ticket Operations",
    title: "Ticket Operations: support-desk automation on n8n",
    sector: "Workflow automation",
    kind: "Live",
    featured: true,
    summary:
      "Five n8n workflows that run a support desk on their own. Each new ticket is checked, marked urgent or standard and sent to the right team; deadlines are watched; alerts go to Slack, Microsoft Teams or a team inbox; and a shift report is compiled every morning.",
    challenge: [
      "Support teams rarely fail customers because a problem is hard. They fail in the gaps: a report lands in the wrong queue, an outage waits behind password resets, or a deadline passes unnoticed.",
      "The alert that should wake someone up can quietly fail to send.",
      "Automations must stay correct when a sender retries, a worker stops halfway or Slack is down for an hour.",
    ],
    solution: [
      "Intake through a secured webhook: outages, and anything affecting 10 or more people, go straight to incident response; billing, degraded service and everything else go to the right team.",
      "Lifecycle rules: agents acknowledge, resolve and reopen tickets, and invalid moves are refused.",
      "Deadlines: urgent tickets must be acknowledged within 15 minutes and resolved within 4 hours; standard ones within 2 and 24 hours.",
      "Per-team alerts by Slack, Microsoft Teams, webhook or a built-in inbox. A paused team's alerts are held, not dropped.",
      "A morning shift report of open and overdue tickets and alerts still waiting or failed.",
    ],
    engineering: [
      "A request sent twice creates one ticket, not two: every request carries an event ID saved together with the change.",
      "Alerts are written in the same database transaction as the ticket change (the outbox pattern), retried with growing delays, and set aside for a person after five failures instead of being lost.",
      "Business rules live in PostgreSQL, where they are tested on versions 13, 16 and 17 on every push; n8n handles triggers, routing and delivery.",
      "The app uses a least-privilege database role that cannot change where alerts go or replay failed ones.",
    ],
    note: "The interactive demo runs in your browser and follows the same rules as the real workflows. The full lifecycle was run end to end on n8n Cloud.",
    stack: ["n8n", "PostgreSQL", "PL/pgSQL", "JavaScript", "Docker Compose", "GitHub Actions", "Slack", "Microsoft Teams"],
    services: ["workflow-automation", "software-development"],
    links: [
      { label: "Try the demo", href: "https://briandungu.github.io/work/ticket-operations/#demo" },
      { label: "Source code", href: gh("n8n-ticket-operations") },
    ],
    image: {
      src: "/work/ticket-operations.webp",
      alt: "The notification delivery workflow in n8n after a real run: six alerts claimed, routed to the team inbox, a webhook and a paused queue, then settled",
    },
  },
  {
    slug: "sokoni",
    name: "Sokoni",
    title: "Sokoni: a shopping app for Android and the web",
    sector: "Retail & e-commerce · Mobile",
    kind: "Live",
    featured: true,
    summary:
      "A Kenyan shopping app built once in TypeScript and shipped to Android and the web. Shoppers browse 266 products across 14 categories, catch flash deals, check out, track orders, request returns and leave reviews. Store staff run stock, orders, returns, payments and sales reports from an admin console in the same app.",
    challenge: [
      "Small retailers need an app and a website, but cannot afford to build and maintain two separate products.",
      "Stock and order totals must be right even if someone tampers with the app.",
      "Abandoned checkouts should not lock stock away from other shoppers.",
    ],
    solution: [
      "Catalogue with categories, search, flash deals, product options and reviews.",
      "Cart that survives restarts, checkout to saved addresses, and order history with a status timeline and update alerts.",
      "Returns with tracked status, and a wishlist that remembers the price you saved at.",
      "Admin console: dashboard, product editor with photo upload, stock adjustments, order fulfilment, returns, payment settings and sales reports.",
      "M-Pesa STK Push through a server function that talks to Safaricom Daraja and confirms payments by callback.",
    ],
    engineering: [
      "Orders are placed by a database function that checks stock, prices and limits in one transaction, so the app cannot be tricked into a wrong total or an oversold item.",
      "Row-level security on every table: shoppers only see their own orders, addresses and reviews, and admin actions are checked inside the database.",
      "Every stock change is logged, and cancelled, returned or expired orders put stock back automatically.",
      "One Expo Router codebase serves Android and the web.",
    ],
    stack: ["React Native", "Expo Router", "TypeScript", "Supabase", "PostgreSQL", "Edge Functions", "M-Pesa Daraja"],
    services: ["software-development"],
    links: [
      { label: "Open the web app", href: "https://sokonikenya.netlify.app" },
      { label: "Download for Android", href: gh("SokoniApp/releases/latest/download/Sokoni.apk") },
      { label: "Source code", href: gh("SokoniApp") },
    ],
    image: { src: "/work/sokoni.webp", alt: "Sokoni shop home page with categories, flash deals and product cards" },
  },
  {
    slug: "trainsmart",
    name: "TrainSMART",
    title: "TrainSMART: a national registry for healthcare-worker training",
    sector: "Healthcare & public sector",
    kind: "Live",
    featured: true,
    summary:
      "A proposed replacement for an ageing national registry of HIV-programme training: sessions, attendance and test scores, a certificate approval pipeline, and a public page where anyone can check a certificate, including pre-2018 serials.",
    challenge: [
      "Health workers attend a lot of training, and each certificate matters for their next posting.",
      "The records lived in an old system that was slow, hard to report from, and had no public way to check whether a certificate was real.",
      "National, county and site officers need reporting without seeing data outside their scope.",
    ],
    solution: [
      "Training sessions with attendance and pre- and post-test scores, including bulk CSV import of participants.",
      "An approval pipeline: sessions are approved nationally, and certificates are issued and then signed before they count.",
      "A public verification page that also checks certificates issued before 2018, imported from the old records.",
      "Statistics and CSV exports, limited to the data each role may see.",
    ],
    engineering: [
      "Six roles from trainer to system admin; county and site limits are enforced by the API on every request, not by hiding buttons.",
      "Tokens in httpOnly cookies with CSRF protection, optional TOTP two-factor sign-in, rate limits and a full audit log.",
      "Eleven Alembic migrations, 28 automated tests, and indexes and caching sized for national use.",
    ],
    note: "An independent project and a proposal, not an official Ministry of Health or NASCOP system. The live site is a demo with sample data.",
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy 2", "Alembic", "React 19", "TypeScript", "TanStack Query", "Zod"],
    services: ["software-development", "ai-data-solutions", "cybersecurity"],
    links: [
      { label: "Live demo", href: "https://trainsmart-fronted.vercel.app" },
      { label: "API code", href: gh("trainsmart-backend") },
      { label: "Web code", href: gh("trainsmart-fronted") },
    ],
    image: { src: "/work/trainsmart.webp", alt: "TrainSMART public certificate verification page" },
  },
  {
    slug: "orchestrator",
    name: "Orchestrator",
    title: "Orchestrator: AI chat, agents and automations from your phone",
    sector: "AI agents · Android",
    kind: "Live",
    featured: true,
    summary:
      "One Android app for Claude, ChatGPT and Gemini on your own API keys. Chat and compare models side by side, import and search your chat history, and set up agents that use tools from MCP servers, work in teams and run on a schedule or from a webhook, with approvals and token budgets you control.",
    challenge: [
      "People and teams use several AI providers, each in a separate app with separate history.",
      "AI agents that act on their own need limits, approvals and an audit trail before anyone can trust them.",
      "API keys for these services are valuable and must never leak.",
    ],
    solution: [
      "Streaming chat with Claude, ChatGPT and Gemini, with stop, regenerate, edit and version history, and side-by-side comparison.",
      "ChatGPT and Claude exports imported from the downloaded zip, with full-text search across every chat.",
      "Agents that use MCP tools; tools marked \"ask first\" pause until you approve the exact call from your phone.",
      "Agent teams: a lead agent hands work to up to ten others, each with its own instructions, model and budget.",
      "Automations on weekday schedules or secret webhooks, which can be drafted from a plain-language description.",
    ],
    engineering: [
      "Runs are checkpointed with LangGraph, so they continue after a server restart without repeating finished tool calls.",
      "Each API key is encrypted with its own AES-256-GCM data key, wrapped by a versioned master key that never touches the database.",
      "Short-lived access tokens with rotating refresh tokens; reusing an old refresh token ends the whole session.",
      "474 API tests and 116 Android unit tests; GitHub Actions builds and signs the release APK.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Python", "FastAPI", "LangGraph", "MCP", "PostgreSQL", "Docker", "GitHub Actions"],
    services: ["ai-data-solutions", "workflow-automation", "software-development"],
    links: [
      { label: "Download for Android", href: gh("Orchestrator/releases/latest/download/Orchestrator.apk") },
      { label: "Source code", href: gh("Orchestrator") },
    ],
    panel: {
      eyebrow: "Android app · v1.0.0",
      rows: [
        { label: "Chat", value: "Claude, ChatGPT and Gemini on your own keys" },
        { label: "Agents", value: "MCP tools, approvals and token budgets" },
        { label: "Teams", value: "A lead agent hands work to up to ten others" },
        { label: "Automations", value: "Weekday schedules and secret webhooks" },
      ],
    },
  },
  {
    slug: "hotellux",
    name: "HotelLux Karen",
    title: "HotelLux Karen: a booking platform for a garden hotel",
    sector: "Hospitality",
    kind: "Live",
    summary:
      "A hotel website where guests check live availability, book rooms with an airport transfer, and find or cancel their booking later. Staff get a dashboard for arrivals, occupancy, bookings, rates and messages. Re-engineered from a PHP site into a typed React and Node.js platform.",
    challenge: [
      "Small hotels take bookings by phone, email and WhatsApp, which leads to double bookings and lost enquiries.",
      "Guests expect to see availability and prices and manage their booking themselves.",
      "Staff need one view of who is arriving, who is in-house and what the month looks like.",
    ],
    solution: [
      "Availability search by dates, guests and rooms, with prices in shillings or approximate dollars.",
      "Booking with no payment upfront, a booking reference, and an optional private transfer from JKIA.",
      "Self-service: guests find or cancel their booking with the reference and email.",
      "Staff dashboard: occupancy, arrivals, departures and revenue; confirm, check in, check out or cancel bookings; change rates and room availability; answer messages.",
    ],
    engineering: [
      "Bookings run in a write-locking transaction that checks every night of the stay, so a room can never be double-booked.",
      "Offers apply automatically: 15% off four or more nights, or 10% off when booked 30 days ahead, whichever is better.",
      "Passwords hashed with bcrypt, sessions in httpOnly cookies, parameterised queries, Zod validation and a strict Content-Security-Policy, with tests for availability, overbooking, offers and admin access.",
    ],
    note: "HotelLux Karen is a fictional hotel. The site works end to end but is a demo, and demo bookings are cleared when the free server restarts.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express 5", "Zod", "SQLite"],
    services: ["software-development", "creative-digital"],
    links: [{ label: "Live demo", href: "https://hotellux-karen.onrender.com" }],
    privateSource: true,
    image: { src: "/work/hotellux.webp", alt: "HotelLux Karen home page with a pool at dusk and an availability search bar" },
  },
  {
    slug: "drip-store",
    name: "DRIP",
    title: "DRIP: an online store with M-Pesa checkout",
    sector: "Retail & e-commerce",
    kind: "Live",
    summary:
      "A complete shop with 173 products across nine categories. Customers check out as guests, pay by M-Pesa or on delivery, and follow their order from a tracking link. Admins manage products, photos, orders and customers.",
    challenge: [
      "Small Kenyan retailers sell through Instagram and WhatsApp, with orders and payments tracked by hand.",
      "Customers expect to pay with M-Pesa or on delivery, not by card.",
    ],
    solution: [
      "Catalogue with categories, search, wishlist and cart, and product pages with several photos.",
      "Guest and account checkout, with M-Pesa STK Push or pay on delivery, and delivery options priced on the server.",
      "Order tracking by link, and emails when an order changes status.",
      "An admin area for products, photo uploads, stock, orders and customers.",
    ],
    engineering: [
      "The browser sends only product IDs and quantities; the server looks up prices, delivery fees and stock in one transaction, so a tampered request cannot change what someone pays.",
      "Emailed password resets and order updates, and sign-in that pauses after five wrong passwords.",
      "A sitemap built from the live catalogue, plus product structured data for search results.",
    ],
    stack: ["Java 17", "Spring Boot 3", "Spring Security", "JPA", "MySQL", "M-Pesa Daraja", "JavaScript"],
    services: ["software-development", "creative-digital"],
    links: [
      { label: "Live store", href: "https://dripkenya.netlify.app" },
      { label: "API code", href: gh("DRIP---ECOMMERCE-BACKEND") },
      { label: "Storefront code", href: gh("DRIP--ECOMMERCE-FRONTED") },
    ],
    image: { src: "/work/drip.webp", alt: "DRIP online store home page with fashion, electronics and shoe categories" },
  },
  {
    slug: "scoutbridge-ai",
    name: "ScoutBridge AI",
    title: "ScoutBridge AI: football scouting built on match evidence",
    sector: "Sports analytics · AI",
    kind: "In development",
    summary:
      "A scouting platform for players at every level, from Europe to the Kenya Premier League and college football. Every rating keeps the position, phase of play, pressure, sample size and confidence it came from, and links back to the clips that prove it.",
    challenge: [
      "A player in Kisumu can be as good as one in a European academy and never be seen.",
      "Scouts rely on highlight reels that show only the good moments.",
    ],
    solution: [
      "Invitation-only accounts for players, clubs, scouts and admins, each with their own dashboard.",
      "Player profiles with a pitch drawn to scale, a radar, match-by-match graphs and a proof reel.",
      "Scout reports that lock on submission and are kept in a permanent log, and can be shared with a club.",
      "Under-18s are hidden from scouts and other clubs until a parent's or guardian's consent is recorded.",
    ],
    engineering: [
      "Accounts, the API and all four dashboards are built. Footage-analysis models plug in next; until then, player analysis shows empty states, never invented numbers.",
      "Browser tests scan every screen against WCAG 2.1 AA accessibility rules.",
      "An admin console for leagues, seasons, fixtures, squads and transfers.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "Playwright", "Computer vision"],
    services: ["ai-data-solutions", "software-development"],
    links: [],
    privateSource: true,
    panel: {
      eyebrow: "Web platform · in development",
      rows: [
        { label: "Players", value: "Profiles, a radar and a proof reel" },
        { label: "Scouts", value: "Reports locked into a permanent log" },
        { label: "Clubs", value: "Reports shared by scouts" },
        { label: "Minors", value: "Hidden until a guardian consents" },
      ],
    },
  },
  {
    slug: "school-records",
    name: "School Record Management",
    title: "School Record Management: students, marks, attendance and fees",
    sector: "Education",
    kind: "Working prototype",
    summary:
      "A desktop system that runs a school's records in one place: students, staff, attendance, marks, report cards and fees, with admin and teacher logins. Version 2 moved fees to invoices and payments, with a database upgrade that runs in one transaction.",
    challenge: [
      "Many schools keep student records, results, attendance and fees in separate registers and spreadsheets.",
      "Fee balances and attendance are hard to check quickly when a parent asks.",
    ],
    solution: [
      "Student, staff and subject management with search.",
      "Attendance, marks and report cards per student.",
      "Fees as invoices and payments, so balances are always current.",
    ],
    engineering: [
      "Passwords hashed with BCrypt; database credentials read from the environment.",
      "Clean layering from view to controller, data-access objects and PostgreSQL.",
      "A version 2 database upgrade that runs in one transaction, with JUnit 5 tests.",
    ],
    stack: ["Java 21", "JavaFX 21", "PostgreSQL", "Maven", "JUnit 5"],
    services: ["software-development"],
    links: [],
    privateSource: true,
    panel: {
      eyebrow: "Desktop app · version 2",
      rows: [
        { label: "Students", value: "Records, attendance and report cards" },
        { label: "Marks", value: "Per subject, per student" },
        { label: "Fees", value: "Invoices and payments" },
        { label: "Logins", value: "Admin and teacher roles" },
      ],
    },
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

export const industries = [
  { name: "SACCOs & chamas", body: "Member, loan and contribution management with automatic M-Pesa reconciliation." },
  { name: "Schools", body: "Fee collection, arrears tracking, parent communication and performance dashboards." },
  { name: "Healthcare", body: "Training registries, clinical decision support, and records, stock and billing systems." },
  { name: "Transport & parking", body: "Live occupancy, bookings and cashless M-Pesa collection for parking operators and counties." },
  { name: "Retail & e-commerce", body: "Online stores, orders and stock with M-Pesa checkout." },
  { name: "Sports clubs & academies", body: "Player data, video analytics and talent profiles." },
];

export const process = [
  { step: "01", name: "Discover", time: "1 to 2 weeks", body: "A paid discovery workshop maps your process, your users and what success looks like. You receive a written scope, timeline and fixed price. The workshop fee is credited if you go ahead." },
  { step: "02", name: "Design", time: "1 to 2 weeks", body: "Clickable designs of the key screens, reviewed with the people who will use them, before any code is written." },
  { step: "03", name: "Build", time: "4 to 8 weeks", body: "Development in two-week sprints. You see working software at the end of every sprint, on a staging site you can test." },
  { step: "04", name: "Launch & support", time: "Ongoing", body: "Data migration, staff training and go-live, followed by a support plan with agreed response times." },
];

export const principles = [
  { title: "Fixed scope, fixed price", body: "You know what you are getting and what it costs before work starts. Changes are priced and agreed in writing." },
  { title: "You own your system", body: "Code, data and documentation are yours. No lock-in, no hostage situations." },
  { title: "Built for Kenya", body: "M-Pesa, KRA eTIMS, the Data Protection Act and patchy connectivity are designed in from day one." },
  { title: "Proof over promises", body: "We show working software every two weeks and measure results against the goals agreed at the start." },
];
