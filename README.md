# db2

## EdgeOne Pages Functions: Supabase database

This example shows how to use Supabase database in EdgeOne Pages Functions.

## Deploy

[![Deploy with EdgeOne Pages](https://cdnstatic.tencentcs.com/edgeone/pages/deploy.svg)](https://edgeone.ai/pages/new?from=github&template=functions-supabase)

More Templates: [EdgeOne Pages](https://edgeone.ai/pages/templates)

### Deploy to Cloudflare Workers

The repository includes a Wrangler configuration for Cloudflare. From the
project root, run:

```bash
npx wrangler deploy
```

Wrangler installs the project dependencies, builds the Next.js static export,
then deploys the generated `out/` directory and the `/users` Worker endpoint.
Set `SUPABASE_URL` and `SUPABASE_KEY` as Worker secrets in the Cloudflare
dashboard before deployment.

## Getting Started

### Environment variables

`SUPABASE_URL` and `SUPABASE_KEY` must be added to the hosting project's environment settings for both the **Production** and **Preview** environments. For Cloudflare Workers, configure them as Worker secrets. Changes to environment variables require a **redeploy** before they take effect.

For local development, copy the `.env.example` file, rename it to `.env`, and then fill in your Supabase details.

```
SUPABASE_URL=https://your-supabase-url
SUPABASE_KEY=your-supabase-key
```

If `SUPABASE_URL` or `SUPABASE_KEY` is missing, the page shows a configuration error instead of an empty table, so you can tell a missing configuration apart from an empty database.

### Database setup

Create a `users` table in your Supabase project with columns such as `"First Name"`, `"Last Name"`, `Email`, `City`, `Country`, and `Occupation`. The `/users` function selects all rows from this table.

Run the development server:

```bash
edgeone pages dev
# or
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!
