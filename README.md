# ConstructionOS - Marketing Website

A single-page marketing/landing site for ConstructionOS - separate from
the actual product (which lives at the Vercel URL linked throughout this
site). This page's job is to explain what the product does, why it
matters, and get a site owner to sign up - not to run the product itself.

## Setup

```bash
cd constructionos-website
npm install
npm run dev
```

Opens on `http://localhost:3000`.

## Structure

One long page (`app/page.tsx`), composed of section components in
`components/`:
- `Nav` - sticky header, links to the real app's `/login` and `/signup`
- `Hero` - the signature animated equipment-map visual
- `Problem` - grounds the pitch in real pain points before selling features
- `Features` - the actual, built product capabilities (not aspirational)
- `HowItWorks` - the real signup-to-live-dashboard sequence
- `Pricing` - "free during pilot" + contact-us, per current business stage
- `FAQ` - honest answers, including that this isn't on the Play/App Store
  yet
- `FinalCta` / `Footer`

## Before this goes live to real prospects

- **Update `APP_URL`** in each component (currently
  `https://constructionos-frontend.vercel.app`) if the product's URL ever
  changes or gets a custom domain.
- **No fabricated social proof anywhere on purpose** - no fake testimonials,
  customer logos, or user counts, since none exist yet. Add real ones once
  you have them, don't invent placeholders.
- **Pricing section says "free during pilot" with a contact-us fallback**
  by design, not as a placeholder - update this once real pricing exists.
- **Contact email** is hardcoded as `arushreddymadireddy@gmail.com` in
  `Pricing.tsx` and `Footer.tsx` - update both if that changes.

## Deploying

Same pattern as the main app: push to a new GitHub repo, import into
Vercel, deploy - no environment variables needed, this site doesn't call
any API, it only links out to the real app's URL.
