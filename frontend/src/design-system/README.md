# Design System Tokens

Framework-agnostic design tokens for the Insurance Management application.

## Structure

- `tokens/*.json` — source-of-truth token definitions (for tooling and React codegen)
- `css/tokens.css` — CSS custom properties; **import this in React**
- `scss/_tokens.scss` — Angular entry that imports `tokens.css`
- `scss/_components.scss` — global UI component classes
- `scss/_page-patterns.scss` — shared page layout patterns

## React usage

```tsx
import '../design-system/css/tokens.css';
```

## Angular usage

Tokens are loaded globally via `src/styles.scss`.

## Token enforcement

Run `npm run lint:tokens` to detect hardcoded hex colors outside the design-system folder.
