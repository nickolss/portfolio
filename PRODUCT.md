# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally (confirmed 14/11/2026):

- **Recruiters and hiring engineers** looking for a backend/DevOps developer (Java/Spring Boot, Go, Docker, Terraform, Ansible). They skim on desktop or phone, often in English, and decide in under a minute whether to reach out.
- **Potential clients and peers** who want proof that Nickolas builds and ships real products end to end, not only coursework.

## Product Purpose

Personal portfolio of Nickolas Maia de Araujo (`nickolss`) at https://www.nickolasmaia.com.br. Success: a visitor quickly understands who he is, what he can do, and sees live, working proof (products in production, published writing), then contacts him by e-mail, GitHub or LinkedIn.

## Positioning

A junior-to-mid backend/DevOps developer who already runs three small products in production on his own infrastructure (VPS, Docker, CI, Stripe/Gumroad billing), with the code and write-ups public. Most portfolios at this level show only coursework.

## Capabilities and Constraints

- Next.js 16 (App Router), React 19, Tailwind CSS 4, framer-motion; single page in `app/components/portfolio-home.tsx`. Deployed on Vercel with `@vercel/analytics` and Speed Insights. CI runs `npm run lint` and `npm run build`.
- Bilingual PT/EN with a toggle stored in `localStorage`; every visible string exists in both languages.
- Must respect `prefers-reduced-motion`.

## Brand Commitments

- Name: Nickolas Maia. Handle: `nickolss`. Tagline: "backend developer · devops".
- Contact links shown on the portfolio: e-mail `nickolasmaraujo@gmail.com`, GitHub `nickolss`, LinkedIn `nickolas-maia`. (The LinkedIn link is fine here; it is only kept off the business products' own profiles.)

## Evidence on Hand

- **Experience:** Inpower Br, São Paulo: Intern (Oct 2025), Junior Developer Assistant (Nov 2025 → Jun 2026), Senior Developer Assistant (Jun → Oct 2026), Junior Development Analyst (Sep 2026 → present, per LinkedIn on 14/11/2026).
- **Education:** FATEC Zona Leste (ADS, 2025 → 2026), ETEC Zona Leste (technical, 2022 → 2024), IBM P-Tech alumni.
- **Certifications:** LinkedIn list (IBM Agentic AI and Enterprise Design Thinking, Even3 HAE, Udemy Golang and DevOps, FIAP, Cisco, Solyd, Fundação Estudar, Senai LGPD) plus some only on the portfolio (Udemy Kubernetes in progress, IBM Job Application Essentials, FATEC article) , the IBM AI Experiential Learning Lab Brasil completion certificate (dec 2026, not on LinkedIn yet) and three from Credly added on 08/12/2026 (IBM Cybersecurity Fundamentals, IBM Open Source Origin Stories, Cisco Linux Essentials).
- **Products in production (shown prominently, confirmed 14/11/2026):**
  - Obralerta — e-mail alerts of Brazilian public works tenders from PNCP data, free weekly plan and R$ 97/month plan. https://obralerta.com.br
  - Licitapi — Apify Store Actor that returns open public works tenders from PNCP as JSON, pay per result. https://apify.com/nickolss/brazil-public-works-tenders
  - Rackplinth — Terraform + Ansible starter kit for Proxmox, sold on Gumroad (US$ 39), with the free MIT Rackplinth Lite. https://rackplinth.nickolasmaia.com.br · https://github.com/nickolss/rackplinth-lite
- **Writing:** TabNews tutorial (PT, PNCP as JSON) and dev.to article (EN, Proxmox + Terraform). Shown as links inside Licitapi and Rackplinth, not as a separate section (owner decision, 14/11/2026).
- **Highlights (confirmed 14/11/2026):**
  - ScoreLyne — IBM SkillsBuild AI Experiential Learning Lab (2026), team with Carlos Eduardo Fernandes and Endrigo Gustavo; built with IBM Bob. Live at https://score-lyne.vercel.app, code at github.com/nickolss/ScoreLyne.
  - Second Vision — final project at Etec ZL, continued at Fatec ZL; 2nd place overall at the 16th FETEPS (CPS news, 3 Oct 2025: https://www.cps.sp.gov.br/grande-vencedor-da-16a-feteps-e-da-etec-de-ribeirao-pires/ — the article credits Gustavo, Pedro and Tiago by name), presented in English at IBM (Nov 2024), TV Alesp interview, Centro Paula Souza at SPIW 2026. Official repo github.com/second-vision/Second-Vision (code split across branches: mobile, GattServer*, Cases).
  - HAE System (Fatec ZL, 2025) — used by Fatec ZL professors for a period; rebuilt in Nov 2026 (Spring Boot 4, Clean Architecture, GraalVM native, security fixes) and live again at https://hae-fatec.vercel.app (API on Render). Repos front-hae and back-hae. The old fronthae-o3aa.onrender.com demo is dead: do not link it.
- **Other projects:** Mirai (Android, React Native/Expo/Firebase; store link pending from the owner), ArchWizard. personal_rag is private and must not be linked.
- **Absent, never fabricate:** user counts, revenue, customers, testimonials, stars. The products have no paying customers yet.

## Product Principles

1. Proof over adjectives: link to things that run and code that can be read.
2. Readable in one minute on a phone, in either language.
3. Honest status: say "launched", never imply traction that does not exist.
