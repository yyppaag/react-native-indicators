# Implementation Plan: TypeScript migration + New Architecture support

## Context / key decisions

- The library is **pure JS** using only `Animated`, `View`, `Easing`, `I18nManager`,
  `StyleSheet`. No native modules, no `UIManager`/`findNodeHandle`/`setNativeProps`.
  => It is inherently **New Architecture (Fabric) compatible**; "support new arch" =
  verify there are no incompatible APIs, typecheck against a new-arch-default RN
  (0.76+), and document compatibility. There is no native code to author.
- **Build:** plain `tsc` (the minimal tool for a TS migration). Emits `lib/` with
  `.js` + `.d.ts`. `react-native`/`source` package fields point at `src/` so Metro
  keeps consuming TS source directly (preserves the current "ship source" model);
  `main`/`types` point at the compiled `lib/` for non-Metro consumers.
- **Components stay class components** (faithful migration, not a hooks rewrite).
- **Drop `prop-types`** in favor of compile-time TS types (standard for TS libs).
  Runtime prop warnings are removed — noted in changelog.
- Leaf components stop forwarding their own props (`color`, `size`, etc.) onto the
  inner `Animated.View`; those were no-ops on `View`. Keeps types sound.

## Stage 1: Tooling & scaffolding
**Goal**: TS toolchain installed and configured; nothing converted yet.
**Deliverables**: `tsconfig.json`, updated `package.json` (scripts, entry fields,
devDeps, drop prop-types), TS-aware `.eslintrc`.
**Success**: `npm install` succeeds; `npx tsc --version` works.
**Status**: In Progress

## Stage 2: Base component + shared types
**Goal**: Convert the `Indicator` base and shared types.
**Deliverables**: `src/types.ts`, `src/components/indicator/index.tsx`.
**Success**: typechecks in isolation (verified at Stage 3 full pass).
**Status**: Not Started

## Stage 3: Convert all indicators + barrel
**Goal**: Convert the 9 leaf indicators (+ their `styles.js` -> `.ts`) and the
package barrel; remove old `index.js`.
**Deliverables**: `*.tsx` for each indicator, `styles.ts`, `src/index.ts`.
**Success**: `npm run typecheck` (strict) passes; `npm run build` emits `lib/`
with `index.d.ts` re-exporting every indicator with typed props.
**Status**: Not Started

## Stage 4: Lint + New Arch + docs
**Goal**: Green lint; document new-arch compatibility.
**Deliverables**: `npm run lint` clean over TS; readme "New Architecture" section;
changelog entry; add `prepare` build script.
**Success**: `npm run lint` clean; `npm run build` clean.
**Status**: Not Started

## Stage 5: Verify & finalize
**Goal**: Full green pipeline + sanity check of emitted types.
**Success**: clean `lib/`, `typecheck`, `lint` all pass; `lib/index.d.ts` exports
all 10 components. Remove this plan file.
**Status**: Not Started
