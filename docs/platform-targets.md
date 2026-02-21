# Platform Targets

This starter is designed for the following targets:

- Desktop
  - macOS (dmg/app)
  - Windows (msi)
  - Linux (appimage/deb)
- Mobile
  - Android (requires `pnpm android:init` first)
  - iOS (requires `pnpm ios:init` first)

## Build Entry Commands

- `pnpm tauri:build` for desktop bundles
- `pnpm android:build` for Android
- `pnpm ios:build` for iOS

## Local Prerequisites

- Node.js 20+
- pnpm 10+
- Rust stable toolchain
- Tauri dependencies for your OS
- Android Studio + Android SDK/NDK + Java (for Android)
- Xcode + CocoaPods (for iOS)
