# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A TypeScript React Native library: a collection of activity indicators
(ball, bar, dot, material, pacman, pulse, skype, ui-activity, wave). Source lives
in `src/` (`.tsx`/`.ts`) and is compiled with `tsc` to `lib/` (JS + `.d.ts`).
`package.json` `main`/`types` point at `lib/`, while the `react-native`/`source`
fields point at `src/index.ts` so Metro consumes the TypeScript source directly.
The `files` whitelist ships both `lib` and `src`. Peer deps are
`react`/`react-native`; there is no `prop-types` dependency (types are
compile-time only).

## Commands

- **Typecheck:** `npm run typecheck` (`tsc --noEmit`) — primary correctness gate.
- **Build:** `npm run build` (`tsc`) emits `lib/`; `npm run clean` removes it.
  `prepare` runs the build automatically on pack/publish.
- **Lint:** `npm run lint` — ESLint (typescript-eslint) over `src/**/*.{ts,tsx}`
  and the example entry files. Generated `lib/` is ignored (`.eslintignore`).
- **Run the demo app:** `example/` is a self-contained React Native 0.77 project
  (New Architecture, TypeScript) with its own scripts (`npm run ios|android|start`,
  `lint`, `typecheck`). It resolves the library to `../src` via `metro.config.js`
  (runtime) and `tsconfig.json` `paths` (types) — it is **not** an npm dependency,
  so local edits hot-reload. iOS needs `bundle install` + `bundle exec pod install`
  (Ruby pinned in `example/.ruby-version`). The example has its own
  `@react-native` ESLint/Prettier config — the library's lint does not cover it.

There is no unit-test suite; `typecheck` + `build` + `lint` are the gates.

## Architecture

The whole library is one pattern: a shared base component plus thin per-shape
wrappers. Understand `src/components/indicator/index.tsx` and `src/types.ts`
first — everything else is a variation on them.

**`Indicator` (base, `src/components/indicator/`)** owns all animation logic so
the concrete indicators stay declarative:
- A single `Animated.Value` `progress` loops `0 → 1` over `animationDuration`
  (default 1200ms) via `Animated.loop`. Every visual is derived by interpolating
  this one value.
- An explicit animation **state machine** (`this.animationState` of `0` idle /
  `1` running / `-1` stopping, plus `this.savedValue`) lets animation pause and
  resume from where it left off when the `animating` prop toggles, instead of
  jumping back to 0. The transitions are documented in the constructor comment;
  preserve that contract when touching `startAnimation` / `stopAnimation` /
  `saveAnimation` / `resumeAnimation`.
- A separate `hideAnimation` value drives opacity for `hidesWhenStopped`.
- It renders `count` children by calling the `renderComponent` **callback
  prop** with `{ index, count, progress }` for each. The base renders nothing
  on its own.

**Concrete indicators (`ball-`, `dot-`, `wave-`, …)** are each a small
`PureComponent<Props>` (Props extend `ColorSizeIndicatorProps` from
`src/types.ts`) that:
1. Declares a module-level `const defaultProps` (e.g. `color`, `size`, `count`,
   a per-shape `animationEasing`) assigned to `static defaultProps`.
2. Implements `renderComponent({ index, count, progress }: RenderComponentData)`,
   returning an `Animated.View` whose style interpolates `progress`. **Per-child
   stagger is achieved by keying the interpolation `inputRange` off
   `index`/`count`** — see `dot-indicator` for the canonical example.
3. Delegates rendering to `<Indicator renderComponent={this.renderComponent}
   .../>`, forwarding common props.

**Reading defaulted props:** methods destructure from
`{ ...defaultProps, ...this.props }` rather than `this.props` directly. This is
deliberate — it narrows defaulted props to non-optional types under strict TS
without per-use `!`. Keep this pattern when adding props.

`src/index.ts` re-exports every indicator, the base `Indicator`, and the public
types (`IndicatorProps`, `ColorSizeIndicatorProps`, `RenderComponentData`,
`AnimatedViewStyle`).

### Key constraint: native driver

All animations use `useNativeDriver: true`. Only `opacity` and `transform`
(scale/translate/rotate) can be animated this way — **not** layout, color, or
border properties. New or modified indicators must express their motion through
transform/opacity interpolations only. Color/size are read from props at render
time, not animated.

## Conventions

- Components are ES-class `PureComponent`s typed with TS interfaces (no
  `prop-types`). Dynamic animated styles are typed `AnimatedViewStyle`
  (`Animated.WithAnimatedValue<ViewStyle>`).
- Styles live in a sibling `styles.ts` (`StyleSheet.create`) per component.
- ESLint config (`.eslintrc.js`, typescript-eslint) is strict and opinionated —
  2-space indent, single quotes, `consistent-this` as `that`, trailing commas
  multiline, `operator-linebreak` before. The codebase uses `let` throughout
  (`prefer-const` is off). Match the surrounding style; run the linter first.
- Document user-facing changes in `changelog.md` (Keep a Changelog format) and
  bump the version in `package.json`. Add prop tables to `readme.md` when adding
  configurable props.
