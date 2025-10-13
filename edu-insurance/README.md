# Educational Support Insurance Platform

Next.js 14 (App Router) full-stack app for students to calculate premiums based on academic performance and apply for coverage.

## Tech
- Next.js 14, Tailwind CSS, shadcn-style UI
- MongoDB + Mongoose
- NextAuth (Credentials + JWT)
- Cloudinary uploads, Nodemailer (optional)
- Framer Motion animations

## Getting Started
1. Copy `.env.example` to `.env.local` and fill values.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```

## Notes
- Auth pages at `/auth/login` and `/auth/register`.
- Student dashboard at `/dashboard`, apply at `/dashboard/apply`.
- Admin dashboard at `/admin` (requires role `admin`).
- API routes under `/api/...`.
