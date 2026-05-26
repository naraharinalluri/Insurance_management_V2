# Frontend React

React migration of the Insurance Management Angular app with **FDC3-compliant** widget interop.

## Run

```bash
npm install
npm run dev
```

App runs on **http://localhost:4201** (Angular remains on 4200).

## Design system

Uses the same tokens and global styles as `frontend/src/design-system/` (copied into `src/styles/`).

## FDC3

- Mock `window.fdc3` agent initialized in `main.tsx`
- Policy List widget: `fdc3.broadcast({ type: 'fdc3.contact', ... })`
- Policy Summary widget: `fdc3.addContextListener('fdc3.contact', ...)`
- Showcase: `/showcase/interop`

## Environment

Set `VITE_API_URL` (default: `http://localhost:5001/api/v1`)
