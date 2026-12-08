# Deployment guide

## 1. Create the Sanity project

```bash
npx sanity@latest login
npx sanity@latest projects create "Jaimin Beyond Code"   # note the project id
```

In [sanity.io/manage](https://sanity.io/manage) for that project:

1. **API → CORS origins:** add `http://localhost:3000` and your production URL, with *Allow credentials* on (required for the embedded Studio).
2. **API → Tokens:** create a **Viewer** token → `SANITY_API_READ_TOKEN`, and an **Editor** token → `SANITY_API_WRITE_TOKEN` (used only to store contact leads).
3. **Members:** invite only the people who should edit content. This is the admin access control for `/studio`.

## 2. Import the seed content

```bash
npm run seed:export
npx sanity dataset import seed/initial-content.ndjson production --missing
```

Verified facts import as published; everything unverified imports as **drafts** and stays private until reviewed. Then work through [CONTENT_CHECKLIST.md](CONTENT_CHECKLIST.md).

## 3. Environment variables

Copy `.env.example`. In Vercel, add them under Project → Settings → Environment Variables. Keep `CONTENT_PREVIEW_UNVERIFIED=false` in Production. Only `NEXT_PUBLIC_*` values reach the browser.

## 4. Contact delivery (Resend)

1. Create a Resend account, verify your sending domain.
2. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
3. With `SANITY_API_WRITE_TOKEN` set, every submission is also stored as a **Lead** in the Studio (status + private notes).

### WhatsApp notifications

Every accepted submission can also arrive on your own WhatsApp, with all the form fields. It uses Meta's official WhatsApp Cloud API.

1. [developers.facebook.com/apps](https://developers.facebook.com/apps) → **Create app** → add the **WhatsApp** use case. Meta gives you a free test sender number.
2. **WhatsApp → API setup**: copy the **Phone number ID** → `WHATSAPP_PHONE_NUMBER_ID`. Under "To", add your own WhatsApp number and confirm the code. Put the same number, with country code, in `WHATSAPP_TO`. The sender must be a different number from your own.
3. [WhatsApp Manager](https://business.facebook.com/wa/manage/message-templates/) → **Create template**: category **Utility**, name `website_enquiry`, language **English**, variables as numbers, and this body:

   ```text
   New enquiry from your website.
   Name: {{1}}
   Email: {{2}}
   Company: {{3}}
   Type: {{4}}
   Subject: {{5}}
   Message: {{6}}
   Reply to them by email.
   ```

   Wait until its status is **Active**. (For "English (US)", set `WHATSAPP_TEMPLATE_LANG=en_US`.)
4. [Business settings](https://business.facebook.com/settings/system-users) → **System users**: add one, assign it the app and the WhatsApp account, then generate a token that never expires with `whatsapp_business_messaging` → `WHATSAPP_TOKEN`. The token on the API setup page expires within a day; use it for testing only.
5. Put the three values in `.env.local` and run `npm run whatsapp:test`. When the message arrives, add them in Vercel and redeploy.

Messages longer than one template allows arrive as numbered parts. Line breaks are flattened, because templates do not accept them.

If no channel (Resend, WhatsApp or Sanity storage) is configured, production returns a clear "temporarily unavailable" error rather than pretending to deliver.

## 5. Deploy to Vercel

```bash
npm i -g vercel
vercel link
vercel --prod
```

Build command `next build`, output auto-detected. Node 20.9+.

## 6. On-demand revalidation

sanity.io/manage → API → **Webhooks** → Create:

- URL: `https://<your-domain>/api/revalidate`
- Trigger on: create, update, delete
- Projection: `{_type}`
- Secret: same value as `SANITY_REVALIDATE_SECRET`

Without the webhook, content still refreshes within the hourly cache window.

## 7. Preview / Presentation

Open `/studio` → **Presentation**. It enables Draft Mode through `/api/draft-mode/enable` (secret validated by next-sanity) so editors see drafts with click-to-edit overlays. "Exit preview" appears bottom-left.

## 8. Post-deploy verification

- [ ] `/studio` loads and only invited users can sign in
- [ ] Publish a change → visible on the site after webhook (or within an hour)
- [ ] Submit the contact form → email arrives, Lead appears in the Studio
- [ ] `/sitemap.xml` lists only verified content, `/robots.txt` points to it
- [ ] Run Lighthouse on `/` (mobile + desktop) against real devices
- [ ] Share a URL on LinkedIn/X to check the social card
