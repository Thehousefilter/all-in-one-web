# All In One Home Improvement website

The public website, https://www.allinonehomepro.com. One page, built with Next.js.

- Words, services, reviews and photo captions: `src/content.ts`
- Page layout: `src/app/page.tsx` and `src/app/globals.css`
- Request form: `src/components/QuoteForm.tsx`

The form posts to the CRM at `https://crm.allinonehomepro.com/api/leads`, which saves the request and
emails the office. Sending it creates a real customer record. To test, set `NEXT_PUBLIC_LEADS_URL` to a
stand-in address when building.

```bash
npm ci
npm run dev    # http://localhost:3001
npm run build
```

## Going live

Merging to `main` builds a private copy on Vercel (the "Deploy website (staged)" workflow) and leaves
the live site alone. To go live, run "Promote website to production" with that copy's address.
