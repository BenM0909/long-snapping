# Ben's Road to D1 Long Snapping

Private single-user performance dashboard built with Next.js App Router, TypeScript, Tailwind CSS, Firebase Authentication, and Cloud Firestore.

## What is included

- Daily completion status with exact streak logic based on local calendar dates
- Current streak, longest streak, and most recent missed day
- Workout logging with edit/delete flows
- Full workouts page with type/date filters and sort order
- Calendar page with completed/missed day states
- Stats page with volume trends and workout distribution charts
- Private auth flow using Firebase email/password auth
- Preview mode with sample data when Firebase environment variables are not configured

## Local development

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template:

```bash
cp .env.example .env.local
```

3. Add these values:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. Start the app:

```bash
npm run dev
```

If Firebase variables are missing, the UI still loads in preview mode with sample athlete data.

## Firebase setup

1. Create a Firebase project.
2. Enable Email/Password authentication in Firebase Authentication.
3. Create a Firestore database in production or test mode.
4. Add the Firestore rules from [`firebase/firestore.rules`](./firebase/firestore.rules).
5. Copy the web app config values into `.env.local`.

## Firestore collections

- `profiles/{uid}`
- `workouts/{workoutId}`

Each workout document contains the base workout fields only. The data model stays intentionally lean so logging stays fast and the streak logic remains the primary focus.

## Deployment

This app is ready for Vercel or any Next.js-compatible host.

1. Set the same Firebase environment variables in your deployment platform.
2. Deploy the app.
3. Make sure Firebase Authentication and Firestore rules are configured in the target project.

## Streak rules

- A day is complete when at least one workout exists for that local date.
- Multiple workouts on the same day still count as one streak day.
- Current streak only counts if today is complete.
- If today is incomplete, current streak is `0`.
- Longest streak is calculated independently across the full history.
- Most recent missed day is the latest incomplete day in the recorded range up to today.
