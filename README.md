# GlideKit

[![CI](https://github.com/royisme/glidekit/actions/workflows/ci.yml/badge.svg)](https://github.com/royisme/glidekit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

A production-ready starter template for building **desktop + mobile apps** from one codebase.

**Tech stack:** Tauri v2, Rust, Vite, React, TypeScript, zod, pnpm workspace.

## Why GlideKit

- Cross-platform by default: macOS, Windows, Linux, iOS, Android
- Clean monorepo layout (`apps/*`)
- Frontend + native shell wiring already done
- Typed environment validation with zod
- Built-in scripts for local dev and packaging

## Included Example: Todo Workspace

The default example app is a real Todo List implementation, designed to demonstrate starter capabilities:

- Task CRUD (add, toggle, delete, clear completed)
- Filtering (all, active, done)
- Stats dashboard (total, active, done)
- Local persistence via `localStorage`
- Runtime awareness (`web` vs `tauri`)
- Frontend-to-Rust command invocation (`platform_info`)

This gives users an immediate hands-on experience instead of a placeholder counter app.

## Platform Targets

- Desktop: macOS (`dmg`, `app`), Windows (`msi`), Linux (`appimage`, `deb`)
- Mobile: Android, iOS

## Quick Start

### 1. Prerequisites

- Node.js 20+
- pnpm 10+
- Rust stable
- Tauri system dependencies for your OS
- Android Studio + SDK/NDK + Java (for Android)
- Xcode + CocoaPods (for iOS)

### 2. Install

```bash
pnpm install
```

### 3. Run frontend dev server

```bash
pnpm dev
```

### 4. Validate locally

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm check:rust
```

## Tauri Commands

```bash
pnpm tauri:dev
pnpm tauri:build
```

## Mobile Commands

```bash
pnpm android:init
pnpm android:dev
pnpm android:build

pnpm ios:init
pnpm ios:dev
pnpm ios:build
```

## CI

GitHub Actions runs on every push and pull request to `main`:
- Web quality: lint + typecheck + build
- Rust check: `cargo check` for `apps/desktop/src-tauri`

Workflow file: `.github/workflows/ci.yml`.

## Project Structure

```txt
glidekit/
  apps/
    desktop/
      src/
      src-tauri/
  docs/
  .github/workflows/
  package.json
  pnpm-workspace.yaml
```

## Contributing

See `CONTRIBUTING.md`.

## Search Keywords

tauri starter template, cross-platform app starter, tauri mobile, rust desktop app, vite react tauri, typescript tauri boilerplate

## License

MIT
