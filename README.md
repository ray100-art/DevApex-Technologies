# DevApex Technologies

**Website and business system for DevApex Technologies, a software company in Nairobi.**

[![Build](https://github.com/briandungu/DevApex-Technologies/actions/workflows/build.yml/badge.svg)](https://github.com/briandungu/DevApex-Technologies/actions/workflows/build.yml)
[![Live site](https://img.shields.io/badge/Live-devapextechnologies.netlify.app-00C7B7?logo=netlify&logoColor=white)](https://devapextechnologies.netlify.app)
[![Case study](https://img.shields.io/badge/Case%20study-briandungu.github.io-0a58b8)](https://briandungu.github.io/work/devapex/)

<a href="https://devapextechnologies.netlify.app"><img src="docs/devapex-home.webp" alt="DevApex Technologies home page with the headline 'Replace spreadsheets and guesswork with systems your team trusts' beside an M-Pesa collections dashboard" width="100%"></a>

DevApex builds and looks after software, automation, data and AI, security, cloud and IT for Kenyan organisations. This repository holds the public website, and the admin and billing system will be added to it next.

## What the site does

- **Eight practice areas**, from software development and workflow automation to data and AI, cybersecurity and cloud, with a Services mega menu, case studies, a process page and legal pages.
- **Motion with restraint.** A plain-WebGL wave field behind the hero waits until the browser is idle and freezes itself if it can't hold 30 frames a second. Featured work is a pinned scroll showcase on desktop and a stacked list on phones. All motion turns off for visitors who ask for reduced motion.
- **Lead capture that doesn't lose enquiries.** The quote and contact forms run as Next.js server actions and are validated on the server with Zod, including a Kenyan phone number check and a spam honeypot. Each enquiry is saved to PostgreSQL through Prisma, then an email alert goes to the team through Resend. In production, a missing database shows an error instead of dropping the enquiry silently.
- **Found and shared properly.** Canonical URLs, a generated sitemap and robots file, structured data, an Open Graph image for every page and case study, and a web app manifest.
- **Secure by default.** Content-Security-Policy, HSTS and the other OWASP-recommended headers, and the framework version is not advertised.

## How it is built

```mermaid
flowchart LR
  visitor["Visitor"] --> site["Next.js 16 on Netlify<br/>static pages + server actions"]
  site -- "validated enquiry" --> db[("PostgreSQL on Neon<br/>via Prisma")]
  site -- "email alert" --> resend["Resend"]
```

| Part | Built with |
|---|---|
| Front end | Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Motion, WebGL |
| Server | Next.js server actions, Zod |
| Data | PostgreSQL (Neon), Prisma 7 |
| Email | Resend |
| Delivery | Netlify, GitHub Actions (lint, type-check and build on every push) |

## Project layout

```
devapex-web/   The website: pages, components, server actions and the Prisma schema
docs/          Competitor review and website quality audit
```

See [`devapex-web/README.md`](devapex-web/README.md) for the code structure.

## Running it

```bash
cd devapex-web
npm install
cp .env.example .env     # set DATABASE_URL, and RESEND_API_KEY for email alerts
npx prisma migrate dev
npm run dev              # http://localhost:3000
```

The site runs without a database. In development, enquiries are printed to the terminal until `DATABASE_URL` is set.

Checks, the same ones GitHub Actions runs:

```bash
npm run lint
npm run typecheck
npm run build
```

## Quality

The audit of 27 October 2026 scored Lighthouse 100 for accessibility, SEO and best practices, with every text colour pair at 4.5:1 contrast or better. Method and details are in [`docs/quality-audit.md`](docs/quality-audit.md).

## Roadmap

1. Public website (live)
2. Admin: login and roles, a leads CRM and content management
3. Billing: quotes, invoices, M-Pesa Daraja and card payments
4. Training and careers

## License

All rights reserved. The code is published so the work can be reviewed; it may not be reused without permission.
