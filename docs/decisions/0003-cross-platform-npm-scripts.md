# ADR 0003: Cross-platform npm scripts

- Status: Accepted
- Date: 2026-07-27
- Decision owner: Project owner

## Context

Doctrine Atlas supports local development and future deployment through more
than one hosting path. Its Vinext scripts set `WRANGLER_LOG_PATH` before
starting the development server, build, or production server.

Inline environment-variable assignment works in POSIX shells but is parsed as
a command by the Windows command shell. As a result, the documented
`npm run dev` and `npm test` workflows failed on Windows before the
application could start or build.

## Decision

Use `cross-env` in the `dev`, `build`, and `start` npm scripts when setting
`WRANGLER_LOG_PATH`.

Keep the variable and its existing value unchanged. The helper only normalizes
how the assignment is passed to the child process across supported operating
systems.

## Why

- The documented commands should work consistently on Windows, macOS, and
  Linux.
- Keeping one script per task avoids platform-specific documentation and
  duplicate maintenance.
- The existing Vinext and Wrangler behavior remains unchanged after process
  startup.

## Alternatives considered

### Remove `WRANGLER_LOG_PATH`

Rejected because it would change the project's intentional Wrangler logging
location rather than fixing the shell portability issue.

### Maintain separate Windows scripts

Rejected because parallel scripts would be easy to let drift and would make
the local setup instructions more complicated.
