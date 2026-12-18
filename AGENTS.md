# Codegeist: Forge guidance for agents

This app is an Atlassian Forge Cloud app installed into a single customer site and built to production standards. The project's rules (`.claude/CLAUDE.md`, `.agents/rules/project-instructions.md`) own the code style, architecture, stack and UI. They are git-ignored, so a fresh clone may not have them; when they are present they win on everything except the Forge platform facts below, and when they are absent, follow the stack recorded in `docs/stack.md` and `docs/owner-decisions.md`.

The stack in short: TypeScript everywhere (no JavaScript files), the native Forge `nodejs26.x` backend in `src/`, and a Vite + React + Base UI **Custom UI** in `frontend/` (not UI Kit; `@forge/react` UI Kit components are not used). Code carries no comments; intent lives in names, which lint enforces.

# Imports & Libraries

Add a package only through the `stackcraft` skill, with a row in `docs/stack.md` (the stack test fails without one), and install with pnpm.
The `@forge/ui` package is deprecated and MUST NOT be used. Importing from it breaks the app.

# Security

Prefer `.asUser()` for product REST API requests made from a resolver; it applies the user's own authorization.
If you use `.asApp()` in the context of a user, perform the authorization checks yourself through the relevant product permission REST APIs.
Keep scopes to the minimum the APIs in use need, and add a scope only when strictly required.

# Calling product APIs and resolvers

Every resolver is registered with `resolver.define(ACTION_KEYS.<action>, defineResolver(ACTION_KEYS.<action>, handler))`, and every action's input and output schemas live in the shared registry `shared/actions.ts`; lint enforces this.
The UI reaches resolvers only through `frontend/src/lib/forge-client.ts`, called from a `use-<resource>` hook in `frontend/src/lib/hooks/`; components consume hooks.
Product API calls from the UI (`requestJira`, `requestConfluence` from `@forge/bridge`) go through the same hook layer. Write the `route` template and its path literally at the call site, never through a variable or a wrapper that takes the path as an argument: `forge lint` reads the path to work out the scopes the app needs, and it silently skips paths it cannot see.
If something is not possible natively on Forge but a similar effect is reachable another way, suggest it to the user. Ask the user when a requirement is unclear.

# Storing Data

Entity properties store key-value data against Jira entities (comments, dashboard items, issues, issue types, projects, users and workflow transitions) and Confluence content. Read and write them through the relevant entity property REST API (for example, the Issue Properties API in Jira, the Content Properties API in Confluence); there is no client-side API for them.
Forge SQL, Forge Key-Value Storage and Forge Custom Entities have no client-side APIs; call them with `.asApp()` from backend resolvers.

# Forge CLI

Run `pnpm exec forge` (the CLI is a pinned dev dependency; the `forge:*` scripts in `package.json` wrap the common commands).
ALWAYS run `pwd` to get the path to pass to the Forge CLI. NEVER use any other method to determine the current working directory.
Every Forge command except `create`, `version` and `login` MUST run in the root of this app (the folder holding `manifest.yml`).
When a Forge CLI command fails, ALWAYS show the output that reports the failure.
Use `--help` to learn the available commands, and `--verbose` to troubleshoot a failing one.
ALWAYS use `--non-interactive` for `deploy`, `environments` and `install`. NEVER use it for other commands.
Run `pnpm forge:lint` to catch problems before deploying.

# Deployments

Deploy with `pnpm forge:deploy` (it builds the UI first), or `forge deploy --non-interactive -e <environment>`.
Use the development environment unless the user says otherwise.
NEVER deploy with `--no-verify` unless the user asks for it.

# Installation

Install with `forge install --non-interactive --site <site-url> --product <product> --environment <environment>`.
Upgrade an installed app with `forge install --non-interactive --upgrade --site <site-url> --product <product> --environment <environment>`; this is needed only after a change to the app's scopes or permissions.

# manifest.yml

Keep the manifest syntax valid after every change, and run `pnpm forge:lint` after any manifest change or any error that mentions `manifest.yml`.
After adding scopes or egress controls to the manifest, redeploy AND THEN reinstall (upgrade) the app.

# Tunnelling

While tunnelling (`pnpm forge:tunnel`), redeploy and restart the tunnel after any `manifest.yml` change.
While tunnelling, do NOT redeploy for code-only changes; the tunnel hot-reloads them.
If the user closes the tunnel after making changes, ask whether to redeploy so the changes are live.

# Modules

The `jira:entityProperty` module has no `keyConfigurations` property.

# Debugging

Use `forge logs` to troubleshoot a deployed app: `-n <count>` for the number of lines, `-e <environment>` for production, staging or development, and `--since 15m|12h|2d` for a time window. Default to the past 15 minutes.
