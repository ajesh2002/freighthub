# FreightHub UI

React + TypeScript component library, rebuilt from the "FreightHub UI · component preview" bundle.

```
src/
  tokens/      design tokens (TS mirror) + status → tone map
  styles/      tokens.css, global.css, lucide icon font (index.css imports all three)
  hooks/       useControllableState, useEscape, useFocusTrap, useScrolled, usePortalContainer
  utils/       cx, avatar, format, margin
  components/  32 components (Foundations, Primitives, Forms, Overlays, Feedback, Surfaces, Navigation, Data)
  patterns/    ConsolidationCard, CounterOfferCard, MarginEditor
  layouts/     AppShell, SplitLayout
```

Each component folder has `X.tsx`, `X.css`, `X.stories.tsx` and `index.ts`.

## Scripts

- `npm run storybook`: component explorer on http://localhost:6006
- `npm run typecheck`
- `npm run build`: library build to `dist/` (ESM, `.d.ts`, single `freighthub-ui.css`)

## Usage

```tsx
import '@freighthub/ui/style.css';
import { Button, Badge } from '@freighthub/ui';
```

The Inter font is loaded from Google Fonts in `.storybook/preview-head.html`; add it to your app the same way.
