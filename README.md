# Paperly

A private note-taking app built for Vercel's free plan. It supports email/password
and Google login, per-user note isolation, title/content search, English,
Chinese and Spanish, and light/dark themes.

## Stack

- Next.js App Router and React
- Auth.js v5
- Prisma + PostgreSQL (Neon or Supabase)
- Vercel serverless deployment

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in:

   - `DATABASE_URL`: a PostgreSQL connection string
   - `AUTH_SECRET`: run `openssl rand -base64 32`
   - Google OAuth credentials (optional)

3. Apply the database migration:

   ```bash
   npx prisma migrate deploy
   ```

4. Start the app:

   ```bash
   npm run dev
   ```

## Vercel deployment

1. Create a free PostgreSQL database on Neon or Supabase.
2. Import the repository into Vercel.
3. Add `DATABASE_URL`, `AUTH_SECRET`, `AUTH_GOOGLE_ID`, and
   `AUTH_GOOGLE_SECRET` to Vercel environment variables.
4. Deploy. The `vercel-build` script applies the Prisma migration before building.

For Google login, add this authorized redirect URI in Google Cloud:

```text
https://YOUR-DOMAIN/api/auth/callback/google
```

The app does not store notes globally: every note query and mutation includes the
authenticated user's ID, and update/delete operations use `updateMany` or
`deleteMany` with both note ID and user ID.