# Codegeist 2026 — Target Architecture & Final Repository Blueprint

Target structure for **Black Box — a flight recorder for payment incidents**: every incident replays minute by minute from live Jira, Confluence and Teamwork Graph history; each replay leaves an **antibody** that recognises the next incident like it, with the money it cost; and a **drill** re-runs a real incident against the team. Surfaces: `Black Box` Jira issue panel, `Black Box` Jira global page, Rovo Agent + Skill, and a `rovo:mcp` server. Aligned with `eslint.config.ts`, `docs/brief.md`, `docs/stack.md` and the 2026-12-18 rows in `docs/owner-decisions.md`.

---

## 1. Final Repository Tree

```text
codegeist/
├── manifest.yml                          # Issue panel + global page, Rovo agent/skill/actions, rovo:mcp + app.rovo, queue consumer, storage, full scope list
├── package.json                          # Root scripts, packageManager pnpm@12.16.1, Forge runtime deps (@forge/api, @forge/resolver, @forge/events, @forge/kvs, zod)
├── pnpm-workspace.yaml                   # allowBuilds (iframe-resizer: false)
├── eslint.config.ts                      # Strict architecture, boundary & ledger rules
├── vitest.config.mts
├── tsconfig.json                         # Forge-bundled code only (src/, shared/): extensionless imports, emits for Forge's ts-loader
├── tsconfig.tools.json                   # Node-run code (tools/, eslint.config.ts, vitest.config.mts): .ts imports, noEmit
├── README.md                             # Product overview, architecture diagram, judge install, Seed/Stage steps, step-by-step test guide
│
├── agent/
│   └── skills/
│       └── black-box/
│           └── SKILL.md                  # rovo:skill: how to replay an incident, read an antibody match, explain money lost and first checks
│
├── shared/
│   └── actions.ts                        # Typed action registry (Zod input/output per key) — single contract for backend + frontend
│
├── src/                                  # Forge nodejs26.x backend (<= 200 lines/file, zero comments, Zod-validated)
│   ├── index.ts                          # Wires resolvers (defineResolver), queue consumer, Rovo/MCP action handlers
│   ├── lib/
│   │   ├── constants.ts                  # Action keys, storage keys, money patterns, payment phrasing, error messages
│   │   ├── result.ts (+ .test.ts)        # ResolverResult<T>, ok(), fail(), parsePayload()
│   │   ├── resolver.ts (+ .test.ts)      # defineResolver(action, handler)
│   │   ├── money.ts (+ .test.ts)         # Pure: parse amounts + currencies from ticket text, exposure total and rate per hour
│   │   ├── sources/                      # api.asUser() I/O only, Zod-parsed responses
│   │   │   ├── jira.ts                   # Issue, JQL search, changelog, comments, issue links, create issue/comment
│   │   │   ├── confluence.ts             # Page search, page versions, create page
│   │   │   └── teamwork-graph.ts (+ .test.ts) # requestTeamworkGraph: teams, page contributors, linked work; checks data + errors, degrades to empty
│   │   ├── timeline/                     # Pure
│   │   │   ├── events.ts                 # TimelineEvent: at, lane (jira | confluence | people | money), actor, kind, summary, link
│   │   │   ├── merge.ts (+ .test.ts)     # Merge + sort sources into one timeline; real-time and event-time (gaps collapsed) views
│   │   │   └── responders.ts (+ .test.ts)# Who acted at each minute; single-responder detection from Jira history
│   │   ├── fingerprint/
│   │   │   ├── extract.ts (+ .test.ts)   # Pure: antibody from a replay — phrasing, component, root-cause step, money lost, time to fix
│   │   │   ├── match.ts (+ .test.ts)     # Pure: score a new ticket against stored antibodies
│   │   │   └── store.ts                  # Forge KVS read/write of antibodies
│   │   ├── staging/
│   │   │   ├── scenarios.ts              # Scripted payment incident (steps, delays, ticket text, runbook edits)
│   │   │   ├── seed.ts                   # Instant seed: past resolved incidents + runbook pages + antibodies
│   │   │   ├── stage.ts                  # Push paced steps to the queue (delayInSeconds <= 900, tolerant of 30-70 s lag)
│   │   │   └── consumer.ts               # Queue consumer: applies one step, schedules the next
│   │   └── drill/
│   │       ├── drill.ts                  # Start a drill from a past incident on the staging engine
│   │       └── score.ts (+ .test.ts)     # Pure: drill response vs original (time to first action, time to fix, money)
│   ├── resolvers/                        # One per action in shared/actions.ts, all through defineResolver
│   │   ├── health.ts
│   │   ├── get-replay.ts                 # Timeline for an incident issue
│   │   ├── list-incidents.ts             # Past + live incidents with money lost
│   │   ├── match-fingerprint.ts          # Antibody matches for the current issue
│   │   ├── seed-workspace.ts
│   │   ├── stage-incident.ts
│   │   ├── start-drill.ts
│   │   ├── get-drill.ts
│   │   └── save-postmortem.ts            # Writes the replay-drafted postmortem to Confluence (UI only, explicit confirm)
│   └── actions/                          # Read-only handlers shared by rovo:agent and rovo:mcp
│       ├── replay-incident.ts
│       ├── match-fingerprint.ts
│       ├── explain-incident.ts
│       └── single-responders.ts
│
├── frontend/                             # Vite 8 + React 19 + Tailwind v4 + Base UI Custom UI -> frontend/dist
│   └── src/
│       ├── main.tsx, app.tsx             # app.tsx picks issue-panel vs global-page from the Forge view context
│       ├── styles/                       # tokens.css, globals.css, tokens.test.ts (dead-token guard)
│       ├── lib/
│       │   ├── constants.ts, forge-client.ts (+ .test.ts), query/client.ts, theme/constants.ts, utils/cn.ts (+ .test.ts)
│       │   ├── types/                    # forge.ts, replay.ts, antibody.ts, drill.ts, theme.ts, index.ts
│       │   └── hooks/                    # ONLY place calling forgeClient: use-forge-context, use-forge-health, use-replay,
│       │                                 # use-incidents, use-fingerprint, use-seed, use-stage, use-drill, use-save-postmortem, use-theme
│       └── components/                   # One component per file (kebab-case); compound only in ui/; built via pagecraft
│           ├── providers/query-provider.tsx
│           ├── ui/                       # Base UI primitives (logged in docs/component-sources.md)
│           ├── replay/                   # Scrubber, lanes (Jira, Confluence, people, money), money meter, time-mode toggle
│           ├── antibody/                 # Match card, money lost, first checks, single-responder badge
│           ├── issue-panel/              # Black Box issue panel: match + "Replay this"
│           └── global-page/              # Tabs: Replay theatre, Incidents, Drill, Setup (Seed + Stage incident)
│
├── tools/
│   ├── eslint/                           # starter/* plugin: api-access-boundary, domain-types-in-lib, no-comments,
│   │                                     # one-component-per-file, validated-resolver — each with a .test.ts
│   ├── stack/                            # stack-record guard
│   ├── ledger/                           # ledger guard
│   └── resource-directory/               # Resource snapshot parser/renderer
│
└── docs/
    ├── architecture.md                   # This file
    ├── brief.md                          # Competition brief + submission checklist
    ├── stack.md                          # Every installed package across root & frontend
    ├── owner-decisions.md                # Recorded owner choices
    ├── component-sources.md              # Every landed UI component & its source
    ├── default-picks.md                  # Default UI picks
    ├── source-ledger.md                  # Permanent bans
    └── resource-directory.md             # Resource snapshot
```

---

## 2. `manifest.yml` Modules & Scopes

| Section | Keys / Details | Covers |
| --- | --- | --- |
| `app.runtime` | `nodejs26.x`, `256 MB`, `arm64`, existing `app.id` | Core Forge requirement |
| `app.rovo` | `tag` (<= 8 chars, `blackbox`), `description`, `keywords` (<= 50 chars combined); `forge lint` 16.2.0 accepts the block but rejects `name` | **Mandatory** for `rovo:mcp` / `rovo:skill` from 5 Jan 2027 |
| `modules.jira:issuePanel` | `black-box-panel` -> `main-ui` | Design & UX |
| `modules.jira:globalPage` | `black-box-page` -> `main-ui` | Design & UX |
| `modules.rovo:agent` | `black-box-agent`: prompt, conversation starters, `actions`, `skills` | **Best Agents** |
| `modules.rovo:skill` | `black-box-skill` -> `agent/skills/black-box` | **Best Agents** |
| `modules.rovo:mcp` | `black-box-mcp` (name <= 30 chars) exposing the 4 read-only action keys under `tools:` | **Best Atlassian MCP App** |
| `modules.action` | `replay-incident`, `match-fingerprint`, `explain-incident`, `single-responders` | Shared by Rovo agent + MCP |
| `modules.consumer` + queue | `staging-queue` -> `staging-consumer` function | Paced Stage incident + drill |
| `permissions.scopes` | Fixed once (Teamwork Graph scope changes force a major version): `read:jira-work`, `write:jira-work`, `read:jira-user`, `storage:app`, Confluence page read + write, per-object Teamwork Graph read scopes (exact names verified against docs before the manifest step) | **Best Teamwork Graph Integration** + Forge security |

---

## 3. Architecture & Data Flow

1. **Record.** `sources/` read live history via `api.asUser()`: Jira changelog + comments + links, Confluence page versions, Teamwork Graph teams, page contributors and linked work. `timeline/merge.ts` folds them into one sorted timeline; `money.ts` adds a money lane from ticket amounts.
2. **Replay.** The global page's **Replay theatre** scrubs the timeline with lanes for Jira, Confluence, people and money, in real time or event time (gaps collapsed). Rovo narrates through `explain-incident`; the drafted postmortem is saved to Confluence only from the UI, after an explicit confirm.
3. **Remember.** `fingerprint/extract.ts` turns a resolved replay into an antibody (phrasing, component, root-cause step, money lost, time to fix) stored in KVS. The issue panel runs `match-fingerprint` on every open issue: "This is INC-7 again — ₦4.1M last time, these first checks".
4. **People.** `timeline/responders.ts` builds "who acted" from Jira history (Teamwork Graph has no who-resolved relation) and flags single responders on the panel.
5. **Drill.** `drill/` re-runs a past incident through the staging engine as paced tickets in a sandbox project; `score.ts` compares the response with the original.
6. **Judge-proof on a fresh site.**
   - **Seed workspace** creates past incidents, runbook pages and antibodies instantly.
   - **Stage incident** plays a live incident onto the site over 20-40 min through the queue, because Jira and Confluence timestamps cannot be backdated.
   - Every feature works without Rovo; Teamwork Graph failures (HTTP 200 with errors, empty pages, rate limits) degrade to an empty lane, never a crash.
   - The demo video is recorded from an incident staged on `hckerson-dev` 1-2 days ahead.

---

## 4. Definition of Done Before Submission

- `pnpm type-check` — 0 errors (`tsconfig.json`, `tsconfig.tools.json`, frontend; TypeScript 7)
- `pnpm lint` — 0 errors across all `starter/*` rules, file-size limits and bans
- `pnpm test` — backend (money, timeline, responders, fingerprint, drill score, Teamwork Graph parsing), frontend, token, stack-record, ledger-guard and ESLint rule tests pass
- `pnpm build:ui` — clean `frontend/dist`
- `pnpm forge:lint` — valid manifest with `app.rovo`, `rovo:agent`, `rovo:skill`, `rovo:mcp`, consumer and fixed scopes
- `forge deploy --non-interactive -e production`, Distribution set to **Sharing**, verified judge installation link (Jira + Confluence)
- Public YouTube demo (< 5 min): replay a staged incident -> the next ticket is recognised by its antibody -> Rovo + MCP tool call -> a drill scored against the original
