<p align="center"><a href="https://arnobrizwan.github.io"><img src="banner.gif" alt="Arnob Rizwan Ahmad, Software and AI Engineer" width="100%"></a></p>

<p align="center">
  <a href="https://arnobrizwan.github.io"><img src="https://img.shields.io/badge/Portfolio-arnobrizwan.github.io-C4532F?style=flat-square&labelColor=1C1A17" alt="Portfolio"></a>
  <a href="https://arnobrizwan.github.io/Arnob_Rizwan_Ahmad_Resume.pdf"><img src="https://img.shields.io/badge/R%C3%A9sum%C3%A9-PDF-A8431F?style=flat-square&labelColor=1C1A17" alt="Resume"></a>
  <a href="https://www.linkedin.com/in/arnob-rizwan-033704239/"><img src="https://img.shields.io/badge/LinkedIn-Connect-C4532F?style=flat-square&logo=linkedin&logoColor=FFFFFF&labelColor=1C1A17" alt="LinkedIn"></a>
  <a href="mailto:arnobrizwan23@gmail.com"><img src="https://img.shields.io/badge/Email-Say_hi-A8431F?style=flat-square&logo=gmail&logoColor=FFFFFF&labelColor=1C1A17" alt="Email"></a>
</p>

<p align="center">
  <a href="#proof-at-a-glance">Proof</a> · <a href="#featured-projects">Featured</a> · <a href="#github-activity">Activity</a> · <a href="#more-shipped-work">Shipped</a> · <a href="#code-you-can-read">Code</a> · <a href="#open-source">Open source</a> · <a href="#stack">Stack</a>
</p>

I'm a software engineer in Chattogram, Bangladesh. I work full-time at **Hirdaramani Bangladesh** (also my final-semester industrial training for UTM), building ERP software: business workflows, reports and integrations in ASP.NET Core, Angular and SQL Server. On GitHub I publish applied LLM systems that come with tests, CI and measured results.

**Looking for:** backend, full-stack or applied AI engineering roles, remote or in Dhaka.

## Proof at a glance

| What | Evidence |
| :--- | :--- |
| **15 applied LLM systems** with 503 tests and CI, plus benchmarks on a real local model, including RAG vs plain BM25 on held-out questions | [Repository](https://github.com/Arnobrizwan/applied-llm-systems) · [Run them live](https://applied-llm-systems.vercel.app) · [Benchmark](https://github.com/Arnobrizwan/applied-llm-systems/blob/main/docs/benchmarks/qwen2.5-3b.md) · [RAG vs BM25](https://github.com/Arnobrizwan/applied-llm-systems/blob/main/docs/benchmarks/heldout-qwen2.5-3b.md) |
| **Financing platform in production** with portals for customers, staff, agents and bankers | [aturrr.com](https://aturrr.com) |
| **Hospital staff ERP I built and deployed** for the KEPZ Medical Centre | [Try the public demo](https://demo.kepzmedical.systems/login) (one-tap demo accounts) |
| **Fixes in Orca**, an open-source agent IDE: 2 of my PRs merged, credited co-author on 7 more on main | [#62843](https://github.com/stablyai/orca/pull/62843) · [#62845](https://github.com/stablyai/orca/pull/62845) · [co-authored commits](https://github.com/search?q=repo%3Astablyai%2Forca+Arnobrizwan&type=commits) |

## Featured projects

<details open>
<summary><b>Applied LLM Systems</b> · fifteen LLM systems, each tested and measured</summary>
<br>

Retrieval, structured output, evaluation, caching, routing, guardrails, streaming and more. Each system runs offline on a plain Python install, with no API key, and CI fails the build if that stops being true. The numbers below come from the repo's own fixtures (a deterministic stand-in model, a 20-document corpus and 44 simulated requests), so they show that the engineering works, not how a production model performs.

- Reranking lifted retrieval recall@1 from **0.67 to 0.93**.
- The routing gateway was **55.7% cheaper** than always using the large model on the simulated workload, and served all 44 requests during a simulated outage.
- The evaluation gate passes a small quality drop (-0.087) and blocks a large one (-0.522).

**On a real model.** I ran the RAG and structured-output systems against qwen2.5:3b, locally through Ollama. 11 of 15 questions got the exact gold fact and the model declined 2. All 13 responses cited the gold document, 7 of them as fallback extracts, and all 8 out-of-corpus questions were refused. One citation retry raised the answers that kept the model's own wording from 6 to 12 of 15. All 20 tickets gave schema-valid JSON. The run also found a real bug (a model's "insufficient evidence" reply was being turned into an extract), which I fixed with a test. [Full report](https://github.com/Arnobrizwan/applied-llm-systems/blob/main/docs/benchmarks/qwen2.5-3b.md)

<a href="https://github.com/Arnobrizwan/applied-llm-systems/actions"><img src="https://github.com/Arnobrizwan/applied-llm-systems/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
<code>Python</code> <code>pytest</code> <code>RAG</code> <code>LoRA</code> <code>GitHub Actions</code>

[Repository](https://github.com/Arnobrizwan/applied-llm-systems) · [Live demos](https://applied-llm-systems.vercel.app)

</details>

<details>
<summary><b>ATURRR</b> 🇲🇾 · platform for a financing consultancy · <i>live</i></summary>
<br>

Portals for customers, staff, agents and bankers. The Flutter app is in testing.

<code>React</code> <code>Firebase</code> <code>Flutter</code>

[aturrr.com](https://aturrr.com)

</details>

<details>
<summary><b>The Collab</b> 🇨🇦 · member portal for a Vancouver business collective · <i>live</i></summary>
<br>

Member portal and admin panel.

<code>Cloudflare Workers</code> <code>D1</code> <code>R2</code>

[collab.thebrandvault.agency](https://collab.thebrandvault.agency/)

</details>

<details>
<summary><b>KEPZ Medical Centre ERP</b> 🇧🇩 · staff ERP for a hospital in Chattogram · <i>deployed Nov 2026</i></summary>
<br>

I built and deployed this system for the medical centre in the Karnaphuli Export Processing Zone. It covers attendance, leave, payroll, provident fund, loans, accounts and medical stores for about 75 staff, in English and Bangla, with encrypted offline entry.

<code>Docker</code> <code>PostgreSQL 16</code> <code>Caddy</code> <code>VPS</code>

<table><tr>
<td><img src="assets/kepz-overview.jpg" alt="KEPZ ERP workspace overview with work inbox and workforce summary"></td>
<td><img src="assets/kepz-payroll.jpg" alt="KEPZ ERP monthly salary runs"></td>
<td><img src="assets/kepz-leave-bn.jpg" alt="KEPZ ERP leave form in Bangla"></td>
</tr><tr><td align="center"><sub>Overview</sub></td><td align="center"><sub>Payroll runs</sub></td><td align="center"><sub>Leave, in Bangla</sub></td></tr></table>

[Try the demo](https://demo.kepzmedical.systems/login) (pick a demo role, no sign-up; sample data only) · [kepzmedical.systems](https://kepzmedical.systems) is the live staff system · code is private

</details>

<details>
<summary><b>Al-Ibadah</b> 🇧🇩 · Bangla-first Islamic reference site</summary>
<br>

The Quran with five Bangla translations, 36,432 hadith, and prayer times for all 64 districts. Its `/ask` assistant searches a hand-written, source-cited corpus and declines to answer when the sources don't cover a question. 141 routes are prerendered.

<code>React</code> <code>Vite</code> <code>TypeScript</code>

[alibadahfoundation.com](https://alibadahfoundation.com)

</details>

## GitHub activity

<p align="center">
  <img src="./github-metrics.svg" width="100%" alt="GitHub metrics for Arnobrizwan: contributions, contribution calendar, languages and recent activity">
</p>

## Current work

<details>
<summary><b>Lab Test Management System</b> 🏭 · lab workflow at Hirdaramani · <i>company system, in progress</i></summary>
<br>

Lab tests from request to approval, reporting and payment.

<code>ASP.NET Core</code> <code>CQRS</code> <code>Angular</code> <code>SQL Server</code>

Private company code. For a public sample of how I build this stack, see [LeaveFlow](https://github.com/Arnobrizwan/LeaveFlow).

</details>

## More shipped work

<details>
<summary><b>Moien Delivery</b> 🇱🇺 · food delivery for customers, restaurants and drivers</summary>
<br>

As part of the team, I worked on the Angular web client and the React Native mobile app, with real-time order tracking and driver dispatch over REST and WebSockets.

<code>Angular</code> <code>React Native</code> <code>Nuxt.js</code> <code>WebSockets</code>

[Google Play](https://play.google.com/store/apps/details?id=com.moien.moien_user_app) · [App Store](https://apps.apple.com/us/app/moien-food-delivery/id6778914567) · [moiendelivery.lu](https://moiendelivery.lu)

</details>

<details>
<summary><b>ShopLocalr</b> · local-deals mobile app · <i>App Store, backend contributor</i></summary>
<br>

Flutter app with QR redemption and offline caching. I worked on the backend; the app is published by the client.

<code>Flutter</code> <code>Firebase</code>

[App Store](https://apps.apple.com/us/app/shoplocalr/id6818222586)

</details>

<details>
<summary><b>School Care App</b> 🇧🇩 · school management for schools in Sylhet · <i>closed testing</i></summary>
<br>

React admin panel and React Native app.

<code>React</code> <code>React Native</code>

Private client code

</details>

<details>
<summary><b>MOMS Oil Change</b> 🇺🇸 · site for a Philadelphia business · <i>live, contributor</i></summary>
<br>

Navigation, product pages and SEO.

<code>Next.js</code>

[momsoilchange.com](https://momsoilchange.com)

</details>

<details>
<summary><b>PhotoniX Research</b> · site for a photonics research group · <i>live</i></summary>
<br>

Publications, team and recruitment pages.

<code>Web</code>

[photonixresearch.com](https://photonixresearch.com)

</details>

## Code you can read

<details>
<summary><b>LeaveFlow</b> · leave requests with manager approval · <i>C#, Angular, 28 tests, CI</i></summary>
<br>

A small public sample of the stack I use at work. Working-day counting with a Fri/Sat weekend, balance and overlap checks, manager-only approval, and ProblemDetails errors. API tests run the real app in memory with a fake clock.

<code>C#</code> <code>ASP.NET Core 10</code> <code>EF Core</code> <code>Angular 22</code> <code>xUnit</code>

[Repository](https://github.com/Arnobrizwan/LeaveFlow)

</details>

<details>
<summary><b>Best Auto Rentals</b> · car rental platform · <i>CI, 114 unit tests</i></summary>
<br>

Booking flow, admin dashboard and an AI concierge whose answers are validated before they reach the user.

<code>TypeScript</code> <code>Next.js</code> <code>React</code>

[Repository](https://github.com/Arnobrizwan/bestauto-rentals) · [Live demo](https://bestauto-rentals.vercel.app)

</details>

<details>
<summary><b>Self-Improving Prompt API</b> · versioned prompts with A/B tests · <i>prototype, CI</i></summary>
<br>

Prompt registry that tests each revision with a blinded LLM judge before promoting it.

<code>Python</code> <code>FastAPI</code> <code>PostgreSQL</code> <code>Redis</code>

[Repository](https://github.com/Arnobrizwan/Self-Improving-Prompt-Optimization-Api)

</details>

<details>
<summary><b>Terminal Coding Agent</b> · CLI coding agent · <i>prototype, CI, 37 tests</i></summary>
<br>

Plans edits, applies diffs and runs code inside E2B microVMs, with a credential scan before any write.

<code>Python</code> <code>E2B</code>

[Repository](https://github.com/Arnobrizwan/Terminal-Based-Coding-Agent)

</details>

<details>
<summary><b>Autonomous ML Agent</b> · AutoML for CSV data · <i>prototype, CI</i></summary>
<br>

LLM planning, Optuna tuning, SHAP explanations and FastAPI serving.

<code>Python</code> <code>Optuna</code> <code>SHAP</code> <code>FastAPI</code>

[Repository](https://github.com/Arnobrizwan/Autonomous-ML-Agent)

</details>

<details>
<summary><b>CrisisCohort</b> · climate resilience for smallholder farmers · <i>hackathon</i></summary>
<br>

AWS Bedrock agents on Lambda, plus an on-chain water-rights contract.

<code>AWS Bedrock</code> <code>Lambda</code> <code>Smart contract</code>

[Repository](https://github.com/Arnobrizwan/-CrisisCohort)

</details>

<details>
<summary><b>SafeCurve</b> · road-safety driving simulation · <i>live demo</i></summary>
<br>

Three.js blind-curve simulation for a road-safety study, also packaged as a 4 MB offline Android APK.

<code>Three.js</code> <code>WebGL</code> <code>Android</code>

[Live demo](https://safecurve-sim.vercel.app)

</details>

<details>
<summary><b>ZeroWaste Hub</b> · food-rescue app for Malaysia · <i>signed APK and IPA</i></summary>
<br>

Grades dishes with Gemini Vision and falls back to on-device TFLite.

<code>Flutter</code> <code>Gemini Vision</code> <code>TFLite</code>

[Repository](https://github.com/Arnobrizwan/ZeroWaste-Hub)

</details>

## Open source

I fix bugs in [Orca](https://github.com/stablyai/orca), an open-source IDE for running coding agents side by side. Two of my pull requests are merged, and the maintainer landed seven more of my fixes on the main branch with me credited as co-author ([see the commits](https://github.com/search?q=repo%3Astablyai%2Forca+Arnobrizwan&type=commits)).

- [#62843](https://github.com/stablyai/orca/pull/62843) (merged): File Explorer Undo no longer reverts an unrelated change after a delete it cannot restore.
- [#62845](https://github.com/stablyai/orca/pull/62845) (merged): corrected keyboard shortcut docs and a broken link.
- Co-authored, Oct to Dec 2026: Draw Undo scoped to its own pane, Enter/Space on focused tabs, find-bar Enter stepping twice, terminal split ratio during zoom, removed browser-history rows coming back, folder links surviving refresh, and Alt+Arrow on Windows terminals.

## Stack

**At work:** C#, ASP.NET Core, Angular, SQL Server<br>
**Backend & data:** Python, FastAPI, Node.js, PostgreSQL, Redis<br>
**Web & mobile:** TypeScript, React, Next.js, React Native, Flutter<br>
**AI:** PyTorch, scikit-learn, RAG, evaluation pipelines<br>
**Delivery:** Docker, GitHub Actions, Firebase, Cloudflare, AWS

<sub>Filter my repositories by language:</sub>
<a href="https://github.com/Arnobrizwan?tab=repositories&language=python"><img src="https://img.shields.io/badge/Python-1C1A17?style=flat-square" alt="Python repositories"></a>
<a href="https://github.com/Arnobrizwan?tab=repositories&language=typescript"><img src="https://img.shields.io/badge/TypeScript-1C1A17?style=flat-square" alt="TypeScript repositories"></a>
<a href="https://github.com/Arnobrizwan?tab=repositories&language=dart"><img src="https://img.shields.io/badge/Dart-1C1A17?style=flat-square" alt="Dart repositories"></a>
<a href="https://github.com/Arnobrizwan?tab=repositories&language=javascript"><img src="https://img.shields.io/badge/JavaScript-1C1A17?style=flat-square" alt="JavaScript repositories"></a>

## Education & credentials

**Bachelor of Computer Science (Software Engineering) with Honours**, Universiti Teknologi Malaysia, 2022 to 2027 (final year, completing February 2027)<br>
**AMD** ROCm Certified Associate (2026) · **AWS** Skill Builder courses on LLMs and prompt engineering (2025) · **Microsoft** Azure AI: Azure OpenAI Service, NLP, Document Intelligence (2024)
