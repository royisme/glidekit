# @glidekit/desktop

Frontend + native runtime app used by the monorepo starter.

## Tech Stack
- Vite + React + TypeScript
- Tauri v2 + Rust
- zod env validation

## Env

1. Copy `.env.example` to `.env.local`.
2. Update values for your environment.
3. All env values are validated by zod in `src/config/env.ts`.
