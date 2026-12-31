# dsh-agent-prompts

> A **complete software-development skill pack** for real delivery: stack-agnostic architecture, process, engineering discipline, and AI-assisted engineering, plus on-demand language/framework deep dives.

**dsh-agent-prompts is a delivery-focused skill pack for DeepSeek Harness: twenty-one skills cover software architecture, requirement clarification and engineering discipline, TDD/debugging/review/delivery, software-engineering process selection, AI-assisted engineering, a Trivy-powered security assistant, Ponytail minimal-change delivery/quality audit, Huashu Design high-fidelity design delivery, frontend design/standards with Kubai Icons selection, Python, Java/Spring, Vue, WeChat Mini Program (including AI-mode generate/validate), and more. Spring Boot, Vue 3, and WeChat Mini Program are built-in deep dives, not prerequisites; Go/Rust/.NET/Kotlin/Swift/Node and other projects use the stack-agnostic architecture/process/discipline skills plus the project's own conventions. It turns long specifications into progressive-disclosure resources and makes P0 red lines, design anti-pattern checks, and test/real-device/review gates executable or verifiable; technology versions always follow the project's POM/BOM/pyproject/package.json/go.mod, etc. — no hard pins, no forced upgrades.**

[中文](./README.md) · English

[![version](https://img.shields.io/badge/version-0.20.1-4D6BFE)](https://github.com/lw24-1936/dsh-agent-prompts/releases)
[![npm](https://img.shields.io/npm/v/dsh-agent-prompts)](https://www.npmjs.com/package/dsh-agent-prompts)
[![Listed on dsh-plugin.org](https://dsh-plugin.org/badges/listed.svg)](https://dsh-plugin.org/plugins/lw24-1936/dsh-agent-prompts)
[![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE)
[![node](https://img.shields.io/badge/node-%3E%3D20-339933)](https://nodejs.org/)
[![DSH Market](https://img.shields.io/badge/DSH%20Market-listed-2EA043)](https://dsh.market/)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](./CONTRIBUTING.md)

## Quick start

> **Version note**: the repository is now `dsh-agent-prompts@0.20.1` (adds default medium-high density spacing guidance to `frontend-design-craft`); the latest public npm release is `0.20.0` (21 skills). Use GitHub or a local source for the 0.20.1 spacing rules; use npm after it is updated.

```bash
# DSH web profile (npm, latest public 0.20.0)
dsh plugin --profile web add dsh-agent-prompts

# GitHub (current repository 0.20.1 with the latest spacing guidance)
dsh plugin --profile web add git+https://github.com/lw24-1936/dsh-agent-prompts.git

# Local development / local package
dsh plugin --profile web add file:/path/to/dsh-agent-prompts
```

Desktop app: **Plugin Settings → Install**, enter `dsh-agent-prompts` (npm 0.20.0) or a GitHub URL/local directory (0.20.1). Refresh the page; the skills appear in the skill catalog.

> Published on npm (latest `0.20.0`): https://www.npmjs.com/package/dsh-agent-prompts . The repository's `0.20.1` spacing guidance is pending npm publication; DSH Plugin Hub's in-app catalog will list the npm package after its index refreshes.

## Scope (read first)

| Scenario | How to use |
|---|---|
| Any language/framework, new project/module | `software-architecture` + `engineering-discipline` (+ `software-engineering-process` to choose a process) |
| Go / Rust / .NET / Kotlin / Swift / Node / others | Stack-agnostic architecture/process/discipline + project conventions; do not force Java/Spring/Vue |
| Python project/CLI/Web/data/automation | `python-engineering` |
| Java/Spring Boot (monolith/microservices) | `alibaba-java-standards` + `spring-boot-engineering` + matching fullstack skill |
| Frontend (React/Next/vanilla/Django templates, etc.) | `f2e-spec` + `frontend-design-craft`; add `vue3-engineering` for Vue 3; use `kubai-icons` for functional icons |
| Functional icons/icon library selection (replace emoji, unify style) | `kubai-icons` (Kubai Icons MIT icons/packages; preferred by `frontend-design-craft`; keep existing system) |
| High-fidelity cross-medium design delivery (three directions, PPT/PPTX, infographics, Xiaohongshu, App Store, motion/video) | `huashu-design` (high-fidelity design production; everyday web/design systems still use `frontend-design-craft`) |
| WeChat Mini Program/mobile | `wechat-miniprogram-engineering` (+ `frontend-design-craft`) |
| Mini Program AI mode: atomic APIs/skill subpackages/device validation | `wxa-skills-generate` → `wxa-skills-validate` (official MIT engines; requires source/devtools/AI mode) |
| Configuring AGENTS.md/skills/subagents/MCP/long sessions | `agentic-engineering` |
| Dependency/image/IaC/secret/license scanning, SBOM, vulnerability triage | `security-assistant` (Trivy; install locally/in CI, never auto-downloaded) |
| Clarifying requirements, writing specs, TDD, hard bugs, review/PR/handoff | `engineering-discipline` |
| Minimal-change/YAGNI/de-bloat, Ponytail-style review/audit/debt/task-to-PR | `ponytail` |

**Spring Boot + Vue are deep-dive specializations, not the default architecture or a prerequisite.**

## Skills

### Stack-agnostic engineering layer

| Skill | Loads when | Covers |
|---|---|---|
| `software-architecture` | New system/module, API/data/consistency/reliability/security/deployment design, architecture review | Quality attributes, module boundaries, monolith vs services, API/event contracts, data ownership, reliability/observability, security, CI/CD |
| `software-engineering-process` | New project/module/major change, planning, "which process?" | Automatic selection, flow library, DoR/DoD, evidence/review/delivery discipline |
| `engineering-discipline` | Unclear requirements/terms, spec/tickets, TDD, hard bugs, review/PR, handoff | Grilling/domain model, vertical slices, red-green loop, tight feedback loop, two-axis review, PR/research/handoff |
| `agentic-engineering` | Configuring AGENTS.md/skills/subagents/MCP, long sessions, cross-model/multi-agent | Context/memory, skill design, subagents/orchestration, minimal tool permissions, plan→execute→verify |
| `security-assistant` | Dependency/image/IaC/K8s/secret/license scanning, SBOM, CI gate, triage | Trivy targets/scanners, SARIF/JSON, triage/fix/rescan, VEX/ignore, offline/supply chain |
| `ponytail` | Minimal-change/YAGNI/de-bloat; connected-code review/whole-repo audit; shortcut debt; explicitly authorized task-to-PR | Six-step minimal-change ladder, lite/full/ultra, correctness/risk/scale first, concrete-case findings, read-only audit/ledger, fresh-reviewer loop |

### Stack-specific deep dives (load by project)

| Skill | Loads when | Covers |
|---|---|---|
| `alibaba-java-standards` | Writing/changing/reviewing Java or SQL | P0 red lines, three-tier enforcement, chapter routing |
| `spring-boot-engineering` | Spring Boot structure/API/transactions/JPA/tests/Modulith | Domain modules, REST/ProblemDetail, transactions, Testcontainers/ArchUnit, Security |
| `python-engineering` | Python project/packaging/types/testing/CLI/Web/data/security | pyproject/src, Ruff/mypy, pytest, asyncio, FastAPI/Django conditional, P0 security |
| `f2e-spec` | Writing/changing/reviewing JS/TS/React/Vue | Formatting, Hooks, Vue examples/SFC order, security, a11y |
| `vue3-engineering` | Vue 3 components/reactivity/composables/Router/Pinia/tests | Reactivity/components, SFC order, ecosystem, Vitest/Playwright, debugging |
| `wechat-miniprogram-engineering` | WeChat Mini Program/WXML/WXSS/pages/components/login/payment/mobile/review | Registration→tools→structure→pages/components→network/login/payment→subpackages/performance→privacy/review/release |
| `wxa-skills-generate` | Turn Mini Program page capabilities into AI atomic APIs/skill subpackages | Tencent official: clarify→source/auth/JSAPI→atomic API design→skills/ generation→config; sensitive APIs excluded; generate only |
| `wxa-skills-validate` | Validate/fix Mini Program AI skills output | Tencent official: V001–V021 static+preview, device execute, component render 5 checks, report/DELIVERY; sensitive APIs skipped by default |
| `frontend-design-craft` | Designing/changing/reviewing pages, landing pages, dashboards, design systems | Brief/visual direction, design intelligence, compact medium-high density spacing defaults, review/finish, four-viewport browser check, anti-slop, frontend toolbox, design checker; functional icons link to `kubai-icons` |
| `kubai-icons` | Frontend functional icon selection/integration, unify icon library, replace emoji; user mentions Kubai Icons | layered/duotone/line, React/Vue/Svelte/Solid/core/static SVG, catalog.json 3168+822+1463 name index, props/trigger/a11y/license boundaries; never invent exports or install dependencies without confirmation; keep existing system |
| `huashu-design` | High-fidelity visual delivery: landing pages/prototypes, PPT/PPTX, infographics, Xiaohongshu, app/miniprogram prototypes, App Store images, motion/video, design review; Huashu/three directions | Seven gates (facts/real assets/three directions/image-first/honest readability/screenshot polish/verification), six-candidate→three directions, native PPTX & medium specs, eight-question polish/six-dimension review, DSH gates/subagents; upstream scripts/specimens not bundled; never auto-install/publish |
| `fullstack-monolith-dev` | Monolith full-stack development | Vue + Spring Boot stack, environments, RBAC, docs, gates |
| `fullstack-monolith-debug` | Monolith failures | 500/401/403/404, data inconsistency, slow queries, middleware |
| `fullstack-microservice-dev` | Microservice development | Nacos/Gateway/OpenFeign/Sentinel/Seata, multi-module |
| `fullstack-microservice-debug` | Microservice tracing | registration, gateway 404, Feign timeout, circuit breaker, Seata, MQ backlog |

## How it works

### Architecture overview

![dsh-agent-prompts plugin architecture: DSH skills service, plugin entry, 21 skills, resource layer, executable gates](./docs/images/dsh-architecture.png)

*Figure 1｜Plugin architecture. Top to bottom: DSH host `skills` service → plugin entry `lib/index.js` → 21 skill files and 18 resource directories → 30 red-line rules / 7 design rules → delivery. Arrows show activation/registration, resource reads, self-checks and pre-commit scans.*

**Reading the diagram:**

1. The plugin declares `inject: ['skills']` and registers in `apply(ctx, config)`; it does not activate when the DSH `skills` service is unavailable.
2. Skill files stay short (triggers, decision tables, core rules, resource index, self-check). Details live in `resources/` and are read on demand instead of filling the context at once.
3. `lib/index.js` registers skills with `ctx.skills.register`; each skill declares a `resourceBase` directory. Optional `only` / `disabled` filters control registration; see [ARCHITECTURE.md](./docs/ARCHITECTURE.md).
4. Zero runtime dependencies, no network access; the scanners are read-only local-file checks.

The directory view below maps each skill body to its resources:

```text
skills/<name>.md       triggers + decision tables + core rules + resource index + self-check
        │
        ├── resources/alibaba-java/        split Java manual chapters
        ├── resources/f2e-spec/            F2E snapshot + toolchain
        ├── resources/spring-boot/         architecture/API/JPA/tests/Modulith/Security
        ├── resources/python/              pyproject/types/tests/CLI/Web/data/security
        ├── resources/vue3/                reactivity/components/ecosystem/debugging
        ├── resources/wechat-miniprogram/  workflow/framework/WXML/WXSS/mobile/review
        ├── resources/frontend-design/     brief/review/browser check/design checker
        ├── resources/architecture/        requirements/boundaries/API/data/reliability/security/delivery
        ├── resources/agentic-engineering/ context/skills/subagents/MCP/verification/cross-model
        ├── resources/security-assistant/  Trivy scanning/triage/CI supply-chain/anti-patterns
        ├── resources/wechat-ai-mode/     official wxa-skills-generate/validate rules/refs/scripts
        ├── resources/ponytail/           minimal change/review+audit/debt/task-to-PR/anti-patterns
        ├── resources/kubai-icons/        Kubai Icons catalog/usage/license (MIT icon metadata)
        ├── resources/huashu-design/      high-fidelity design workflow/medium specs/polish review/anti-patterns/license
        ├── resources/engineering/         evidence/review/delivery/simplify + clarification/domain/TDD/review/handoff
        ├── resources/templates/           PROCESS/REQUIREMENTS/DESIGN/REVIEW/DELIVERY
        └── resources/scan-redlines.mjs    P0 scanner
```

`lib/index.js` registers skills with `ctx.skills.register`; each skill declares `resourceBase`. Long references are read on demand. Zero runtime dependencies, no network access; the scanners are read-only.

## How a request loads a skill

![Skill loading flow for one request: user prompt, scan 21 skill descriptions, match, load skill body and resources on demand, execute, self-check and deliver](./docs/images/dsh-skill-load-flow.png)

*Figure 2｜Skill loading for one request. If nothing matches, follow existing project conventions; after a match, load only the matching skill body, read resource files only when details are needed, then self-check/gates before delivery.*

- **Match, then load**: the model scans the 21 skills' `description` / `whenToUse` (trigger words and scenarios). If nothing matches, use the project's existing conventions without loading a skill.
- **Progressive disclosure**: on a match, read `skills/<name>.md` (triggers, decision tables, core rules); for details, read the indexed files under `resources/<domain>/` instead of loading every reference at once.
- **Verify after execution**: self-check the skill, then run applicable executable gates; static checks do not replace real tests, browser checks, or on-device validation.

## Process auto-selection

`software-engineering-process` reads project constraints (requirement stability, compliance/safety, contract/delivery cadence, team size, legacy share, feedback channel) and chooses a primary process, with hard constraints taking precedence:

![Process auto-selection: compliance, contract, uncertainty, changing requirements, operations, and fallback selecting V-Model, incremental, Spiral, Scrum, Kanban, or lightweight iteration](./docs/images/dsh-process-select.png)

*Figure 3｜Process auto-selection (`software-engineering-process`). Hard constraints are checked top to bottom; the first Yes wins; if none match, fall back to lightweight iteration for 1–3 person one-off/internal tools.*

It states cadence, artifacts, gates, and re-selection triggers, then proceeds — it does not ask the user to pick a methodology first. Record the result with [PROCESS.md](./resources/templates/PROCESS.md).

## WeChat Mini Program & mobile

The `wechat-miniprogram-engineering` skill covers native Mini Program development end to end:

```text
register/AppID → category/qualification/privacy → DevTools → structure
→ pages/components → network/login/payment → subpackages/performance
→ real device/privacy/review → release/gray/monitoring
```

- **Framework**: WXML/WXSS/JS/TS, `app.json`, App/Page/Component lifecycles, `setData`, routing, requests, login, payment; do not apply Web/Vue patterns to WXML.
- **Mobile standards**: 375/390 design bases, `rpx`, safe areas, roughly 7–9mm touch targets (commonly ≥44px in code), navigation/tabBar, four states, font scaling/elderly, accessibility, PC/tablet/foldable.
- **Quality/release**: main package/subpackages, lazy injection, on-device debugging 2.0, weak network, privacy/consent, common rejection reasons, gray release/rollback/monitoring.
- **Cross-platform**: Taro/uni-app framework layers follow their own docs; real-device/privacy/review still follow Mini Program rules. Regular H5/PC uses `f2e-spec`/`vue3-engineering`.

Resources: [workflow](./resources/wechat-miniprogram/workflow.md) · [framework](./resources/wechat-miniprogram/framework.md) · [mobile standards](./resources/wechat-miniprogram/mobile-standards.md) · [quality/review/release](./resources/wechat-miniprogram/quality-and-release.md) · [official sources](./resources/wechat-miniprogram/SOURCES.md).

Official docs: [Development guide](https://developers.weixin.qq.com/miniprogram/dev/framework/) · [Design guide](https://developers.weixin.qq.com/miniprogram/design/) · [DevTools](https://developers.weixin.qq.com/miniprogram/dev/devtools/devtools.html) · [Operations rules](https://developers.weixin.qq.com/miniprogram/product/) · [Common rejection reasons](https://developers.weixin.qq.com/miniprogram/product/reject.html).

## Two executable gates

### P0 red-line scanner

```bash
node "<resource dir>/scan-redlines.mjs" --profile java --root .
node "<resource dir>/scan-redlines.mjs" --profile java --changed-only --root .
node "<resource dir>/scan-redlines.mjs" --profile java --write-baseline .dsh/redlines-baseline.json --root .
node "<resource dir>/scan-redlines.mjs" --profile java --baseline .dsh/redlines-baseline.json --root .
node "<resource dir>/scan-redlines.mjs" --profile frontend --root .
node "<resource dir>/scan-redlines.mjs" --profile java --root . --format sarif
```

If installed in devDependencies: `npx dsh-agent-prompts-scan --profile java --changed-only --root .`.

Heuristic, not a full linter; use P3C/PMD/ESLint and human review for formal gates. It also checks Vue SFC block order (`template → script → style`). See [SCANNER.md](./docs/SCANNER.md).

### Design anti-pattern checker

```bash
node "<resource dir>/frontend-design/check-design.mjs" --root . --fail-on P1
```

Conservative checks: purple gradients, `transition: all`, lorem ipsum, missing `alt`, clickable div/span, `outline: none`, `z-index: 9999`. It does not judge visual quality and does not replace the four-viewport browser check. See [DESIGN-CHECK.md](./docs/DESIGN-CHECK.md). If installed in devDependencies: `npx dsh-agent-prompts-design --root . --fail-on P1`.

## Examples

```text
Use software-architecture to design this Go service's module boundaries, API, and data consistency.
Use engineering-discipline to clarify this requirement, write a spec, and split it into tickets.
Use agentic-engineering to improve this project's AGENTS.md and subagent review flow.
Use security-assistant to scan dependencies, secrets, and container images and rank remediation.
Use wxa-skills-generate to turn product search and order management into Mini Program AI skills.
Use wxa-skills-validate to validate ./skills and verify atomic APIs/components.
Use ponytail to fix this bug with the smallest complete change and point out deletable code.
Use ponytail audit to audit this repository with concrete-case findings.
Use kubai-icons to choose and integrate navigation/toolbar functional icons for this React page.
Use huashu-design to build a high-fidelity landing page for this product, with three initial directions first.
Use software-engineering-process to choose a process for this project.
Use spring-boot-engineering to design this module's API and tests.
Use python-engineering to refactor this package's config and tests.
Use vue3-engineering to refactor this composable.
Use wechat-miniprogram-engineering to build a Mini Program with login/payment.
Use frontend-design-craft to review this landing page.
Use fullstack-microservice-dev to scaffold a microservice project.
```

> Without a framework-specific skill (e.g. Go/Rust/.NET/Kotlin/Swift/Node), use `software-architecture` + `engineering-discipline` + `agentic-engineering` and follow the project's own style/build/test commands. Do not switch the project to Spring Boot + Vue just to use this plugin.

More prompts and overlap handling: [TRIGGER-MATRIX.md](./docs/TRIGGER-MATRIX.md).

## Configuration

```yaml
dsh-agent-prompts:
  only: [spring-boot-engineering, vue3-engineering]
  # or
  disabled: [fullstack-microservice-debug]
```

`only`/`disabled` must be string arrays; invalid shapes are ignored with a warning; duplicates are de-duplicated; unknown names warn. `only` wins over `disabled`. Omit to register all twenty-one. See [ARCHITECTURE.md](./docs/ARCHITECTURE.md).

## Version policy

- Spring Boot / Spring Cloud / JDK / Vue / MySQL / ESLint / TypeScript versions come from the project's `pom.xml`, `build.gradle`, `package.json`, parent POM, or BOM.
- Version numbers in examples describe compatibility, not upgrade requirements.
- Vue 2 / Boot 2 / JDK 8/11/17 projects are not forced to migrate; equivalent patterns are provided.
- The package's own Node floor is in `package.json`; the DSH host may require newer.

## Project integration

Append [resources/AGENTS.snippet.md](./resources/AGENTS.snippet.md) to the project's `AGENTS.md` so the agent knows which skills to load and which checks to run. Record process decisions with [PROCESS.md](./resources/templates/PROCESS.md); use [REQUIREMENTS](./resources/templates/REQUIREMENTS.md), [DESIGN](./resources/templates/DESIGN.md), [REVIEW](./resources/templates/REVIEW.md), and [DELIVERY](./resources/templates/DELIVERY.md) for the rest.

## Docs

| Doc | Content |
|---|---|
| [AGENTS.md](./AGENTS.md) | Repository agent instructions, commands, release |
| [icon.svg](./icon.svg) | DSH plugin icon (36×36 transparent SVG: blue/teal layered prompt sheets with a folded corner and `>_`) |
| [ARCHITECTURE.md](./docs/ARCHITECTURE.md) | Registration, progressive disclosure, config, compatibility |
| [Diagrams and editable sources](./docs/images/) | PNGs and `.drawio` / `.excalidraw` sources for the three architecture/loading/process diagrams |
| [SCANNER.md](./docs/SCANNER.md) | Scanner rules/config/baseline |
| [DESIGN-CHECK.md](./docs/DESIGN-CHECK.md) | Design checker usage/rules/limits |
| [TRIGGER-MATRIX.md](./docs/TRIGGER-MATRIX.md) | 33 trigger examples and overlap handling |
| [Frontend toolbox](./resources/frontend-design/toolbox.md) | Layout/color/type/icon/avatar/component/motion/shader tools |
| [Design intelligence](./resources/frontend-design/design-intelligence.md) | Product type → design system/style/palette/type/anti-patterns |
| [Review & finish](./resources/frontend-design/polish-and-review.md) | Change-scoped review/viewport audit/Floor-Reflex-Finish/fresh-context |
| [Design skill calibration](./docs/DESIGN-SKILL-CALIBRATION.md) | Source-by-source comparison, gaps, over-generalizations, deliberate exclusions |
| [mattpocock/skills review](./docs/MATTPOCOCK-SKILLS-REVIEW.md) | Engineering-discipline source, adoption map, risks, exclusions |
| [claude-code-best-practice review](./docs/CLAUDE-CODE-BEST-PRACTICE-REVIEW.md) | Agentic-engineering source, 84 tips screening, DSH adaptation, exclusions |
| [Trivy security-assistant review](./docs/TRIVY-SECURITY-REVIEW.md) | Security-scanning source, capabilities/risks/boundaries, license, exclusions |
| [WeChat AI-mode skills review](./docs/WXA-AI-MODE-SKILLS-REVIEW.md) | Official generate/validate source, version mismatch, DSH adaptation, safety boundaries, not-yet-run items |
| [Ponytail review](./docs/PONYTAIL-REVIEW.md) | Minimal-change/review/audit/debt/task-to-PR source, benchmark limits, risks, adaptation |
| [Ponytail resources](./resources/ponytail/README.md) | Minimal-change/review+audit/debt/task-to-PR/anti-patterns |
| [Kubai Icons review](./docs/KUBAI-ICONS-REVIEW.md) | MIT icons/packages vs source-available skill/engine licensing, versions/metadata, risks, untested items |
| [Kubai Icons resources](./resources/kubai-icons/README.md) | Icon quick reference, full name index, framework usage/a11y/licensing |
| [Huashu Design review](./docs/HUASHU-DESIGN-REVIEW.md) | High-fidelity design source/license/security boundaries, dependencies, unbundled content, untested items |
| [Huashu Design resources](./resources/huashu-design/README.md) | Workflow/gates, medium specs, eight-question polish and six-dimension review, anti-patterns |
| [WeChat AI-mode resources](./resources/wechat-ai-mode/README.md) | Official rules/refs/scripts, prerequisites, flow, safety boundaries |
| [Software architecture resources](./resources/architecture/README.md) | Requirements/boundaries/API/data/reliability/security/delivery |
| [Agentic engineering resources](./resources/agentic-engineering/README.md) | Context/memory/skills/subagents/MCP/verification |
| [Security-assistant resources](./resources/security-assistant/README.md) | Trivy workflow/SBOM/triage/CI supply chain/offline |
| [Frontend workflow](./resources/frontend-design/workflow.md) | Resource order from brief to acceptance |
| [Source & license ledger](./resources/frontend-design/SOURCES.md) | Third-party license notes and recording template |
| [WeChat Mini Program resources](./resources/wechat-miniprogram/README.md) | Workflow/framework/mobile standards/privacy-review-release/official sources |
| [Python engineering resources](./resources/python/README.md) | Project layout/types/tests/CLI/Web/data/security/official sources |
| [REFERENCE-SKILL-ANALYSIS.md](./docs/REFERENCE-SKILL-ANALYSIS.md) | What was adopted from 8 reference skills |
| [SKILL-AUTHORING.md](./docs/SKILL-AUTHORING.md) | Skill authoring practices |
| [CHANGELOG.md](./CHANGELOG.md) | Version history |
| [CONTRIBUTING.md](./CONTRIBUTING.md) / [SECURITY.md](./SECURITY.md) | Contributing and vulnerability reporting |

## Development

```bash
npm run check        # syntax
npm test             # node:test: registration/content/scanner/design/tarball
npm run verify       # check + test
npm pack --dry-run   # package contents
npm run check:design # run the design checker on this repo
```

No dependencies; Node.js >= 20. Adding a skill requires updating `lib/index.js`, tests, README/AGENTS, and CHANGELOG. See [AGENTS.md](./AGENTS.md).

## Compatibility

- DSH with `ctx.skills.register` and `resourceBase`.
- Node.js >= 20 for the package itself.
- Windows/macOS/Linux; `--changed-only` requires git.

## FAQ

<details>
<summary><b>Why can't I find it in DSH Plugin Hub's in-app marketplace?</b></summary>

`dsh-agent-prompts@0.20.0` is published on npm, but the DSH Plugin Hub / DSH Market index may not have refreshed yet. Install directly with:

```bash
dsh plugin --profile web add dsh-agent-prompts
```

Use GitHub as a fallback while the index catches up. See [PUBLISH.md](./PUBLISH.md).
</details>

<details>
<summary><b>How do I install the npm package?</b></summary>

The latest npm release is `0.20.0` (21 skills); the repository's `0.20.1` compact medium-high density spacing guidance is pending npm publication.

```bash
# DSH plugin (npm 0.20.0)
dsh plugin --profile web add dsh-agent-prompts

# Project dev dependency (scanners only)
npm install -D dsh-agent-prompts
npx dsh-agent-prompts-scan --profile java --changed-only --root .
npx dsh-agent-prompts-design --root . --fail-on P1
```

Desktop app: **Plugin Settings → Install**, enter `dsh-agent-prompts`.
</details>

<details>
<summary><b>Do the scanners modify code?</b></summary>

No. They read local files only, do not execute target code, and do not access the network.
</details>

## License and credits

- Plugin code and execution-layer rewrites: MIT (see [LICENSE](./LICENSE)).
- Java rules: *Java Development Manual (Huangshan edition)* v1.7.1, copyright Alibaba Group; wrapper inspired by [Sxuan-Coder/alibaba-java-development-guide](https://github.com/Sxuan-Coder/alibaba-java-development-guide) (MIT).
- Frontend rules: [alibaba/f2e-spec](https://github.com/alibaba/f2e-spec) (MIT).
- Eight early reference skills studied since 0.6.0, plus later design/engineering sources: [REFERENCE-SKILL-ANALYSIS.md](./docs/REFERENCE-SKILL-ANALYSIS.md); see separate reviews for engineering discipline and agentic engineering.
- Full notices: [NOTICE.md](./NOTICE.md).
