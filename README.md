# Brighttale Storefront

Brighttale Storefront is a one-page React experience with a Firebase-backed admin CMS for curating digital books and courses. The project ships with animated marketing sections, admin dashboards for managing content, and Cloud Functions for role assignment and asset clean up.

## Stack

- **Frontend:** Vite + React + TypeScript, Tailwind CSS, Framer Motion
- **Auth & Data:** Firebase Authentication, Firestore, Firebase Storage
- **Admin CMS:** Custom React dashboard with content CRUD
- **Backend:** Firebase Cloud Functions (Node 20)
- **Tooling:** ESLint (flat config), Vitest + Testing Library

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs on `http://localhost:5173`. The landing page is available publicly, while `/admin` is restricted to authenticated users with the `admin` custom claim.

### Environment Variables

Create an `.env.local` file at the project root using the template below:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

### Firebase Setup

1. Enable **Authentication (Email/Password + Google)**, **Firestore**, and **Storage**.
2. Deploy the security rules included in `firestore.rules` and `storage.rules`.
3. Deploy Cloud Functions:
   ```bash
   cd functions
   npm install
   npm run build
   firebase deploy --only functions
   ```
4. Assign the `admin` claim to your user via the `setAdminRole` callable or the Firebase CLI:
   ```bash
   firebase auth:import admin.json --hash-algo=bcrypt # or use the callable below
   ```
   Sample callable usage (from the browser console while authenticated):
   ```ts
   import { httpsCallable } from 'firebase/functions'
   import { functions } from '@/firebase'
   httpsCallable(functions, 'setAdminRole')({ email: 'admin@brighttale.store' })
   ```

Administrators can manage hero content, categories, featured catalog items, testimonials, and partner listings directly from `/admin`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check and bundle production assets |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint across the project |
| `npm run test` | Execute Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run firebase:emulators` | Start Firebase emulators (auth, firestore, storage, hosting, functions) |
| `npm run firebase:deploy` | Deploy hosting + functions (requires login) |

## Testing

Vitest and Testing Library are configured with JSDOM. A sample test for the hero section is located at `src/features/public/__tests__/HeroSection.test.tsx`.

```bash
npm run test
```

## Project Structure

```
├── src
│   ├── components        # Shared UI primitives
│   ├── data              # Sample fallback content
│   ├── features          # Public and admin feature modules
│   ├── firebase          # Firebase client utilities
│   ├── hooks             # Custom hooks (admin content)
│   ├── pages             # Page-level components (landing, admin, auth)
│   └── styles            # Tailwind config (via index.css)
├── functions             # Firebase Cloud Functions (TypeScript)
├── firestore.rules       # Firestore security rules
├── storage.rules         # Storage security rules
└── firebase.json         # Firebase emulator + deploy targets
```

## Accessibility & UX

- Smooth scrolling with `prefers-reduced-motion` fallback
- High-contrast dark theme with accessible focus states
- Animations powered by Framer Motion with viewport reveals

## Deployment

1. Build frontend assets: `npm run build`
2. Deploy hosting: `firebase deploy --only hosting`
3. Deploy functions & rules as noted above

The site is intended to be hosted on Firebase Hosting, but the build output in `dist/` can be served from any static host.
