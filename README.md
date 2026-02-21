# GlideKit

A production-ready starter template for building **desktop + mobile apps** from one codebase.

**Tech stack:** Tauri v2, Rust, Vite, React, TypeScript, zod, pnpm workspace.

## Why GlideKit

- Cross-platform by default: macOS, Windows, Linux, iOS, Android
- Clean monorepo layout (`apps/*`)
- Frontend + native shell wiring already done
- Typed environment validation with zod
- Built-in scripts for local dev and packaging

## Platform Targets

- Desktop
  - macOS (`dmg`, `app`)
  - Windows (`msi`)
  - Linux (`appimage`, `deb`)
- Mobile
  - Android
  - iOS

## Quick Start

### 1. Prerequisites

- Node.js 20+
- pnpm 10+
- Rust stable
- Tauri system dependencies for your OS
- For mobile:
  - Android Studio + SDK/NDK + Java
  - Xcode + CocoaPods

### 2. Install

```bash
pnpm install
```

### 3. Run web/dev frontend

```bash
pnpm dev
```

### 4. Validate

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

## Project Structure

```txt
glidekit/
  apps/
    desktop/
      src/
      src-tauri/
  docs/
  package.json
  pnpm-workspace.yaml
```

## Search Keywords

tauri starter template, cross-platform app starter, tauri mobile, rust desktop app, vite react tauri, typescript tauri boilerplate

## License

MIT
