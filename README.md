# RentEase — Frontend Prototype

A polished, fully responsive frontend demo of **RentEase**, a Nigerian rental platform connecting landlords with people looking for homes in Lagos, Abuja, Port Harcourt and Ibadan. Rent is in Naira and quoted per year, as it is in Nigeria (from about ₦350k for a self-contain in Ibadan to ₦150M for a Banana Island villa). Each listing shows a move-in cost breakdown: annual rent, plus a refundable 10% caution fee, a 10% agency fee, a 10% legal fee and the service charge. The app uses Nigerian property types (self-contain, mini flat, flat, terrace, duplex, penthouse) and amenities (24/7 power, borehole water, BQ, prepaid meter…).
Frontend only: no backend, database, auth, payments or third-party services. All data is mock data held in React state and persisted to `localStorage`.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. For a production build: `npm run build && npm start`.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Lucide React · Framer Motion

## Pages

| Route | Description |
| --- | --- |
| `/` | Landing page: hero search, trust section, featured listings, categories, how it works, tenant/landlord benefits, testimonials, CTA |
| `/apartments` | Marketplace with location search, price/type/bedroom/amenity filters, sorting, featured / recently added views (state synced to URL) |
| `/apartments/[id]` | Details: gallery + lightbox, facts, amenities, landlord card, apply / inspection / contact flows |
| `/login`, `/register` | Role-aware (tenant / landlord) forms with validation and simulated sign-in |
| `/dashboard/tenant/*` | Overview, saved, applications, my rental, payments, messages, maintenance & complaints, profile settings |
| `/dashboard/landlord/*` | Overview & stats, my properties, add / edit property, applications, tenants, messages, maintenance board, income |

## Project structure

```
src/
  app/            routes (App Router)
  components/     shared UI, landing, marketplace, details, auth, dashboard
  lib/
    data.ts       mock properties, landlords, applications, messages, payments…
    store.tsx     app state (React context + localStorage) and toasts
    types.ts      domain types
```

## Notes

- Tenant and landlord dashboards share one store, so actions connect: a tenant's application, message or maintenance request shows up in the landlord dashboard (demo landlord: Babatunde Adeyemi, demo tenant: Adaeze Nwosu), and new listings appear in the marketplace.
- Reset everything from **Tenant dashboard → Profile settings → Reset demo data**.
- Property and profile photos are loaded from Unsplash (several building photos were taken in Lagos), so an internet connection is needed for images.
