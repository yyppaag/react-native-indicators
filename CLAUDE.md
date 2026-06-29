# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A pure-JavaScript React Native library: a collection of activity indicators
(ball, bar, dot, material, pacman, pulse, skype, ui-activity, wave). Published
as source — there is no build/transpile step. `package.json` `main` points
directly at `index.js`, and the `files` whitelist ships `src/*` verbatim, so
consumers' bundlers compile the JSX. Peer deps are `react`/`react-native`.

## Commands

- **Lint:** `npm run lint` — ESLint over `index.js`, `src`, and the example
  entry files. This is the only quality gate; there is no test suite.
- **Run the demo app:** `cd example && npm install && npm run ios` (or
  `npm run android` / `npm start`). The example depends on the library via
  `"react-native-indicators": "*"` and exercises every indicator.

## Architecture

The whole library is one pattern: a shared base component plus thin per-shape
wrappers. Understand `src/components/indicator/index.js` first — everything
else is a variation on it.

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
`PureComponent` that:
1. Declares `defaultProps` (e.g. `color`, `size`, `count`, a per-shape
   `animationEasing`) and merges `...Indicator.propTypes` into `propTypes`.
2. Implements `renderComponent({ index, count, progress })`, returning an
   `Animated.View` whose style interpolates `progress`. **Per-child stagger is
   achieved by keying the interpolation `inputRange` off `index`/`count`** — see
   `dot-indicator` for the canonical example.
3. Delegates rendering to `<Indicator renderComponent={this.renderComponent}
   .../>`, forwarding common props.

`index.js` (root) re-exports every indicator plus the base `Indicator`.

### Key constraint: native driver

All animations use `useNativeDriver: true`. Only `opacity` and `transform`
(scale/translate/rotate) can be animated this way — **not** layout, color, or
border properties. New or modified indicators must express their motion through
transform/opacity interpolations only. Color/size are read from props at render
time, not animated.

## Conventions

- Components are ES-class `PureComponent`s using class-property syntax for
  `static defaultProps` / `static propTypes`; props validated with `prop-types`.
- Styles live in a sibling `styles.js` (`StyleSheet.create`) per component.
- ESLint config (`.eslintrc`) is strict and opinionated — 2-space indent,
  single quotes, `consistent-this` as `that`, trailing commas multiline,
  `operator-linebreak` before. Match the surrounding style; run the linter
  before finishing.
- Document user-facing changes in `changelog.md` (Keep a Changelog format) and
  bump the version in `package.json`. Add prop tables to `readme.md` when adding
  configurable props.
