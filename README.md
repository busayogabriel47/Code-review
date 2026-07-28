# Cloudtop G React App

## Project review summary

The following issues were identified and fixed:

1. **Broken JSX attributes**: Multiple components used `ClassName` instead of `className`, so styling hooks were not applied.
2. **Invalid React Router usage**: `Linnk` typo in Sign In page caused runtime failure.
3. **Wrong navigation links**: Several links pointed to old static HTML paths (`/Login_page/index.html`, `/about.html`, etc.) that do not exist in this React app.
4. **Navbar logo import issue**: Logo was imported from a brittle relative path instead of the `public` URL path.
5. **Component naming convention issue**: Footer component function name was lowercase.
6. **Toolchain mismatch**: Vite 8 requires a newer Node patch level than many local environments. Dev dependencies were aligned to Vite 6 + plugin-react 4 for broader Node 20 compatibility.

## What was changed

- Fixed `className` usage across Sign Up and Sign In pages.
- Replaced old `<a href>` links with React Router `<Link>` to existing routes.
- Corrected `Linnk` to `Link`.
- Updated navbar menu items to valid app routes (`/`, `/signup`, `/signin`).
- Switched logo source to `/assets/img.jpeg` from `public/assets`.
- Renamed footer function to `Footer`.
- Updated dependencies:
  - `vite` -> `^6.4.1`
  - `@vitejs/plugin-react` -> `^4.7.0`

## Getting started

```bash
npm install
npm run dev
```

### Quality commands

```bash
npm run lint
npm run build
```

## Remaining known issues

1. `npm install` may show Node engine warnings for ESLint packages on Node `20.15.x`. The app still installs and runs, but upgrading Node to `20.19+` removes these warnings.
2. `npm audit` currently reports vulnerabilities in transitive dependencies. Run `npm audit` to inspect them and apply upgrades when acceptable for your deployment constraints.
