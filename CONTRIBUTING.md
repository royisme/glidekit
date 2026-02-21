# Contributing

Thanks for your interest in improving GlideKit.

## Development Setup

1. Install prerequisites:
- Node.js 20+
- pnpm 10+
- Rust stable

2. Install dependencies:

```bash
pnpm install
```

3. Run local checks before opening a PR:

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm check:rust
```

## Pull Request Guidelines

- Keep changes focused and minimal.
- Add or update docs when behavior changes.
- Ensure CI passes.
- Use clear commit messages.

## Reporting Issues

When opening an issue, please include:
- What you expected
- What actually happened
- Reproduction steps
- Environment (OS, Node, pnpm, Rust)
