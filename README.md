# Vico's Tacos Website

A complete responsive Next.js website for Vico's Tacos, a street taco food truck in Alpharetta, Georgia.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Checks

```bash
npm run lint
npm run build
```

## Editing Content

Most owner-editable content lives in `src/content`.

- `src/content/business.ts`: address, phone numbers, event email, hours, social links, map link, and image paths.
- `src/content/menu.ts`: menu categories, filling options, item names, descriptions, future prices, images, featured flags, and dietary tags.
- `src/content/en.ts`: English website copy, form labels, validation messages, and page text.
- `src/content/es.ts`: Spanish website copy, form labels, validation messages, and page text.

Prices are intentionally omitted. Add them later with the optional `price` field on each menu item.

## Images

Uploaded brand assets are stored in `public/images`.

The site currently uses:

- `vicosTacos.png`
- `truckImage.avif`
- `skeletonHead1.avif`
- `wrestlerOne.avif`
- `wrestlerTwo.avif`
- `wrestlersoneandtwo.avif`
- `BackgroundImage.avif`
- `backgroundImage2.avif`

Replace files in `public/images` or update paths in `src/content/business.ts` and `src/content/menu.ts`.

## Language Support

The ENG / ESP toggle uses `src/context/LanguageContext.tsx`.

- Defaults to English.
- Saves the visitor's choice in `localStorage`.
- Persists across route changes and browser refreshes.
- Updates the HTML `lang` attribute without reloading the page.

## Booking Form

The booking form is a mock submission today. To connect a real service later, edit `src/app/actions/booking.ts`.

That file is intentionally isolated so the UI can stay the same when connecting Formspree, Resend, Supabase, EmailJS, or a Next.js API route.

## Deploy

This project is ready for Vercel:

1. Push the repository to GitHub.
2. Import it in Vercel.
3. Use the default Next.js build settings.
4. Add real social links and a real booking endpoint before launch.
