<p align="center"><a href="https://arnobrizwan.github.io"><img src="banner.gif" alt="Arnob Rizwan Ahmad, Software & AI Engineer" width="100%"></a></p>

<p align="center">
  <b>Software &amp; AI Engineer</b> — ERP and business systems, web and mobile apps, and applied LLM tooling.
</p>

<p align="center">
  <a href="https://arnobrizwan.github.io"><img src="https://img.shields.io/badge/Portfolio-arnobrizwan.github.io-C4532F?style=flat-square&labelColor=1C1A17" alt="Portfolio" /></a>
  <a href="https://arnobrizwan.github.io/Arnob_Rizwan_Ahmad_Resume.pdf"><img src="https://img.shields.io/badge/R%C3%A9sum%C3%A9-PDF-A8431F?style=flat-square&labelColor=1C1A17" alt="Resume" /></a>
  <a href="https://www.linkedin.com/in/arnob-rizwan-033704239/"><img src="https://img.shields.io/badge/LinkedIn-Connect-C4532F?style=flat-square&logo=linkedin&logoColor=FFFFFF&labelColor=1C1A17" alt="LinkedIn" /></a>
  <a href="mailto:arnobrizwan23@gmail.com"><img src="https://img.shields.io/badge/Email-Say_hi-A8431F?style=flat-square&logo=gmail&logoColor=FFFFFF&labelColor=1C1A17" alt="Email" /></a>
</p>

---

I build and run production systems end to end: ERP and business platforms, web and mobile apps, and LLM tooling measured with real evaluation. Currently **ERP Developer at Hirdaramani Bangladesh**. I contribute to the open-source **[Orca](https://github.com/stablyai/orca)** agent IDE. I studied Software Engineering at **Universiti Teknologi Malaysia** and hold the **AMD ROCm Certified Associate** credential. I've shipped work for clients in Bangladesh, Malaysia, the USA, Luxembourg, Spain and Canada.

```console
$ whoami --now
role      ERP Developer @ Hirdaramani  ·  Orca open-source contributor
based     Chittagong, Bangladesh  ·  open to Dhaka & remote
building  ERP & business systems · web & mobile apps · applied LLM tooling
proof     merged PRs and co-authored fixes in stablyai/orca  ·  70% -> 78.9% accuracy, -20% latency (AI News HUD)
side      founder of Garowal Express (courier startup, pre-launch)
```

## GitHub activity

<p align="center">
  <img src="./github-metrics.svg" width="100%" alt="GitHub metrics for Arnobrizwan: contributions, contribution calendar, languages and recent activity">
</p>

## Open source

**[Orca](https://github.com/stablyai/orca)** by Stably AI is an open-source IDE for running Claude Code, Codex and other coding agents side by side.

- **File Explorer Undo** ([#62843](https://github.com/stablyai/orca/pull/62843), merged): prevents Undo from reverting an unrelated change after a deletion it cannot restore.
- **Shortcut documentation** ([#62845](https://github.com/stablyai/orca/pull/62845), merged): corrected shortcut instructions and a broken docs link.
- **Draw Undo** ([#62884](https://github.com/stablyai/orca/pull/62884), co-authored): scopes Undo to the right page. The maintainer led the merged PR and credited my contribution.

[All my Orca pull requests →](https://github.com/stablyai/orca/pulls?q=is%3Apr+author%3AArnobrizwan)

## Shipped

Products with a URL, an install, or real users — not repositories. My five strongest come first.

| | What it is | |
|---|---|---|
| **ATURRR** 🇲🇾 | Platform for a financing consultancy: public site, separate portals for customers, office staff, agents and bankers, and a Flutter customer app (in testing). Four languages. React + Vite on Firebase. | [aturrr.com](https://aturrr.com) |
| **KEPZ Medical Centre ERP** 🇧🇩 | Internal hospital ERP for about 75 staff — attendance, leave, payroll, provident fund, loans, accounts and medical stores, in English and Bangla, with encrypted offline entry. Docker, PostgreSQL 16 and Caddy on a VPS. | Internal system |
| **Lab Test Management System** 🏭 | At Hirdaramani: lab tests from request through approval, lab work, reporting and payment, with reports in five languages. ASP.NET Core (Clean Architecture, CQRS), Angular, SQL Server. | Company system |
| **Al-Ibadah** 🇧🇩 | Bangla-first Islamic reference site — the Quran with five Bangla translations, **36,432 hadith**, prayer times for **all 64 districts**, and an `/ask` assistant that retrieves over a hand-written, source-cited corpus and refuses rather than invents. 141 prerendered routes. | [alibadahfoundation.com](https://alibadahfoundation.com) |
| **The Collab** 🇨🇦 | Member portal and admin panel for a Greater Vancouver business collective — partner directory, events, member login, sponsor guides behind sign-in. Cloudflare Workers, D1, R2. | [collab.thebrandvault.agency](https://collab.thebrandvault.agency/) |
| **Moien Delivery** 🇱🇺 | Luxembourg food-delivery platform, three user roles. I built the Angular web client and the React Native app — real-time tracking and driver dispatch over REST + WebSockets. | Play Store · App Store |
| **School Care App** 🇧🇩 | School management system adopted by **40 schools** in Sylhet. React admin + React Native app (in closed testing), role-targeted push. | Private distribution |
| **ShopLocalr** | Flutter local-commerce app — QR deal redemption, Gemini recommendations, offline-first caching. On the App Store (US, Malaysia, UK). | Client app |
| **MOMS Oil Change** 🇺🇸 | Live production site for a Philadelphia mobile oil-change business. Nav redesign, three product pages, SEO overhaul. | [momsoilchange.com](https://momsoilchange.com) |
| **PhotoniX Research** | Production site for a photonics research group — publications, team, recruitment. | [photonixresearch.com](https://photonixresearch.com) |

## Selected work

| Project | What makes it interesting |
|---|---|
| [Autonomous ML Agent](https://github.com/Arnobrizwan/Autonomous-ML-Agent) | An LLM planner proposes modelling strategies under a time budget; Optuna tunes, ensembles get built, SHAP explains the winner. Ships with model cards and a FastAPI inference service. |
| [Self-Improving Prompt API](https://github.com/Arnobrizwan/Self-Improving-Prompt-Optimization-Api) | CI/CD for prompts — a semver-versioned registry that runs failure analysis, generates candidates, A/B-evaluates them with a **blinded LLM judge**, and auto-promotes winners per YAML rules. |
| [Terminal Coding Agent](https://github.com/Arnobrizwan/Terminal-Based-Coding-Agent) | Pip-installable CLI agent that plans edits, applies them through a diff manager, and executes inside **E2B Firecracker microVMs** — with guardrails that scan for leaked credentials before any write. |
| [CrisisCohort](https://github.com/Arnobrizwan/-CrisisCohort) | Climate-resilience platform for smallholder farmers — 10+ specialised AWS Bedrock agents on Lambda, plus an on-chain water-rights contract. |
| [Best Auto Rentals](https://bestauto-rentals.vercel.app) | Live demo of a car rental platform — booking flow, admin dashboard, and a provider-agnostic AI concierge with output validation. 80 tests across 20 suites. |
| [SafeCurve](https://safecurve-sim.vercel.app) | Three.js blind-curve driving simulation for a road-safety study, packaged as a 4 MB offline Android APK. |
| [ZeroWaste Hub](https://github.com/Arnobrizwan/ZeroWaste-Hub) | Food-rescue app for Malaysia — Gemini vision grades dish quality and halal status, with an on-device TFLite fallback. Signed APK and IPA shipped. |

## Stack

```yaml
languages: Python · SQL · TypeScript · JavaScript · C# · Java · Dart
ai_ml:     PyTorch · scikit-learn · XGBoost · LightGBM · Optuna · SHAP
llm:       LangChain · LangGraph · CrewAI · RAG (FAISS, pgvector) · blinded-judge evals · AWS Bedrock · Gemini
gpu:       AMD ROCm · HIP programming model
backend:   Python · FastAPI · Django REST · Node.js · Express · NestJS · ASP.NET Core · Celery · PostgreSQL · Redis
frontend:  TypeScript · React · Next.js · Angular · React Native · Flutter
infra:     Docker · Kubernetes · AWS · Azure · GCP · GitHub Actions · Jenkins
```

## Credentials

**AMD** ROCm Certified Associate (2026) · **AWS** Building Language Models, Evaluating LLMs with SageMaker JumpStart, Prompt Engineering (2025) · **IBM** Full Stack Software Developer (2024) · **Microsoft** Azure AI (2024)

---

<p align="center">
  <sub>Full archive and project write-ups at <a href="https://arnobrizwan.github.io"><b>arnobrizwan.github.io</b></a></sub>
</p>
