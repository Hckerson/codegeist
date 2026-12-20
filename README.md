# Black Box

**A flight recorder for payment incidents.** Built on Atlassian Forge for Codegeist 2026 (Apps for Software Teams).

Aviation got safe because every crash taught every future flight. Software teams rarely get that loop: postmortems are written from memory, filed in Confluence and forgotten, and the same payment bug comes back six months later. Black Box closes that loop inside Jira and Confluence.

## What it does

- **Replay.** Any incident replays minute by minute, rebuilt live from Jira issue history and comments, Confluence page versions and Teamwork Graph links. A scrubber moves through lanes for Jira, Confluence, people and money, in real time or with the quiet gaps collapsed.
- **Remember.** Each resolved replay leaves an **antibody**: the customer's wording, the component, the root-cause step, the money lost and the time to fix. When a new ticket matches one, the issue panel says so straight away, with what it cost last time and what to check first.
- **People.** The replay shows who acted at each minute and flags failures only one person has ever fixed.
- **Drill.** A real past incident can be re-run as a live drill: tickets arrive at the original pace, the responder triages, and the result is scored against the original response.
- **Ask from anywhere.** A Rovo agent and an MCP server expose the same read-only tools (`replay-incident`, `match-fingerprint`, `explain-incident`, `single-responders`) to Rovo Chat and to external clients such as Claude or Cursor. Everything also works in the app without Rovo.

## Try it (judges)

1. **Install.** Open the install link: `INSTALL_LINK_PENDING` (set at the production deploy). Pick your Atlassian site and install it into **Jira**. Add it to **Confluence** as well if you want runbook pages and postmortems; Jira-only works too.
2. **Open Black Box.** In Jira, go to **Apps → Black Box**. The page has four tabs: Replay theatre, Incidents, Drill and Setup.
3. **Seed past incidents.** In **Setup → Seed workspace**, enter a Jira project key you can create issues in, and optionally a Confluence space key. This creates four resolved payment incidents with linked customer tickets, their antibodies and (with a space) a runbook page each. It takes about a minute.
4. **Watch one replay.** Open **Incidents** and pick one; it opens in **Replay theatre**. Press play and the incident runs minute by minute across the Jira, Confluence, people and money lanes; drag the scrubber, or switch between real time and event time.
5. **See a repeat get recognised.** In **Setup → Stage incident**, start a live incident. Over the next 20–40 minutes, customer tickets, comments and status changes land on your site at their original pace. Open one of the new tickets: the **Black Box** issue panel says which past incident it looks like, what that one cost, and what to check first.
6. **Run a drill.** In **Drill**, pick a resolved incident and start it. Its tickets arrive again on the original timing; respond, and the drill scores your response against the real one.
7. **Ask Rovo.** In Rovo Chat, choose the **Black Box** agent and ask "What happened in KEY-1?" or "Has this happened before?" about any incident key.

Everything runs on Atlassian's platform (Runs on Atlassian) as the signed-in user; no data leaves your site.

## How it works

| Layer    | What it is                                                                                                                                                           |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Surfaces | Jira issue panel (antibody match + "Replay this"), Jira global page (Replay theatre, Incidents, Drill, Setup), Rovo agent + skill, `rovo:mcp` server                 |
| Backend  | Forge `nodejs26.x` functions; every call to Jira, Confluence and the Teamwork Graph runs as the signed-in user (`api.asUser()`); every payload is validated with Zod |
| Engine   | Pure, unit-tested modules: timeline merge, money parsing, responder analysis, antibody extraction and matching, drill scoring                                        |
| Storage  | Antibodies in Forge storage; nothing leaves Atlassian's platform                                                                                                     |
| Staging  | A paced queue plays scripted incidents onto a site, because Jira and Confluence stamp history with the real time and it can't be backdated                           |
| Frontend | Vite 8, React 19, Tailwind v4 and Base UI Custom UI                                                                                                                  |

## Structure

- `manifest.yml` — Forge app definition (`ari:cloud:ecosystem::app/e1e45ff9-c539-48c2-b857-966bb8336b15`), modules, scopes, and Custom UI resource (`frontend/dist`).
- `shared/` — Typed action registry shared by backend and frontend.
- `src/` — Forge backend (resolvers, Rovo/MCP actions, engine, staging queue).
- `frontend/` — Vite 8 Custom UI (`base: "./"`), React 19, Tailwind v4 on `src/styles/tokens.css`, Base UI (`@base-ui/react`), TanStack Query, and a Zod-validated `@forge/bridge` client.
- `agent/skills/black-box/` — Rovo skill instructions.
- `tools/` — Custom ESLint plugin (`starter`), dependency record test, source ledger guard, and resource directory generator.

## Scripts

```bash
pnpm install        # Install root + frontend workspace dependencies
pnpm dev:ui         # Start Vite dev server for Custom UI
pnpm build:ui       # Build static Custom UI bundle to frontend/dist
pnpm type-check     # TypeScript 7 type-check across backend, tools and frontend
pnpm lint           # ESLint 10 + custom architectural rules
pnpm test           # Vitest suite (engine, boundaries, tokens, stack & ledger guards, lint rules)
pnpm forge:lint     # Validate manifest.yml and Forge app structure
pnpm forge:deploy   # Build Custom UI and deploy to development
pnpm forge:tunnel   # Start Forge tunnel for live debugging
```
