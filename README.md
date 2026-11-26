This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Editing service copy locally

- Edit `src/data/serviceCategories.js` for the service overview pages. For Web Development Services, find `web-development-services` and edit `heroHeading`, `bioTitle`, `bioParagraphs`, or the `title` and `description` in `subServices`.
- Edit the corresponding component under `src/services/` for the body of an individual service page. Its route and metadata are in `src/data/services.js`.
- Save the file with `npm run dev` running. Refresh the page if the browser does not reload automatically. If your dev server is on port 3001, keep using that port.

The local service previews use the repository copy by default. Set `SERVICE_CONTENT_SOURCE=admin` in `.env.local` when you want to preview admin-managed service content in development. Production continues to use the existing admin data path.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
