### Overview
- Project: Azadi — multilingual menu and admin dashboard for books, stationery, Hajj & Umrah supplies, and drinks
- Stack: Next.js (App Router) + TailwindCSS + Framer Motion + Prisma + MySQL + NextAuth
- Locales: Kurdish `ku` (RTL), Arabic `ar` (RTL), English `en` (LTR)
- Key features: Rich categories, items with sizes/options/prices, images, fully translatable UI/content, animated user experience, role-based admin dashboard, Windows-friendly setup

### Goals
- User-facing: Beautiful, performant, animated, multilingual storefront/menu for Azadi
- Admin-facing: Easy CRUD for categories, items, sizes, prices, options, translations, and images
- Content: Pre-seeded categories/items in `ku`, `ar`, `en` based on your list
- Scalability: Clear schema, modular components, and maintainable code

### Tech Stack
- Frontend: Next.js (App Router), React Server Components, TailwindCSS, Framer Motion
- UI: Tailwind + radix primitives, `tailwindcss-rtl` for RTL support
- i18n: `next-intl` (routing, messages, direction switching)
- Auth: NextAuth with Prisma Adapter (roles: admin, editor, viewer)
- DB: MySQL via Prisma
- Storage: Local disk in development; Cloudinary/S3 in production
- Images: `next/image`
- Forms: React Hook Form + Zod validation
- State: Server Actions + minimal client-side state

### i18n and RTL/LTR
- Locales: `en` (ltr), `ar` (rtl), `ku` (rtl)
- Route prefixing: `/[locale]/...` with middleware to detect default
- Direction: `dir="rtl"` for `ar`, `ku`, and `dir="ltr"` for `en`

### Data Model (ERD summary)
- User(id, name, email, passwordHash, role)
- Category(id, slug, parentId, sortOrder, isActive) + CategoryTranslation(categoryId, locale, name)
- Item(id, categoryId, sku, imageUrl, isActive) + ItemTranslation(itemId, locale, name, description)
- ItemSize(id, itemId, sizeCode) + ItemSizeTranslation(itemSizeId, locale, label)
- Price(id, itemSizeId, currency, amount)
- Option(id, itemSizeId, type) + OptionTranslation(optionId, locale, name)
- OptionValue(id, optionId, valueCode) + OptionValueTranslation(optionValueId, locale, name)
- Media(id, url) + MediaTranslation(mediaId, locale, alt)

### Initial Seed (three languages)
Categories for: Books, Stationery, Hajj & Umrah, Hot Drinks, Cold Drinks, with subcategories per your list. Items include sizes with localized labels and prices.

### App Structure (App Router)
app/
- [locale]/layout.tsx, page.tsx, menu/, dashboard/
- api/ (upload, categories, items, auth)
components/ (ui, nav, menu, cards, forms, admin)
lib/ (db, auth, i18n, validators)
prisma/ (schema.prisma, seed.ts, seed-data.json)
public/uploads/

### Tailwind + RTL + Design
- Tailwind and `tailwindcss-rtl`
- Fonts: English Inter/Geist, Arabic/Kurdish Tajawal
- Colors: azadi.primary #0E5E44, azadi.accent #C9A227, azadi.sand #F5EEE6
- Motion: Framer Motion for category/item cards

### API Design
- CRUD for categories, items, sizes, options; upload handler for images
- Validation via Zod

### Admin Dashboard (RBAC)
- Roles: ADMIN (all), EDITOR (content CRUD), VIEWER (read-only)
- Sections: Overview, Categories, Items, Media, i18n, Settings

### Auth
- NextAuth Credentials (email/password) + Prisma Adapter + bcrypt

### Storage
- Dev: `public/uploads/`
- Prod: Cloudinary or S3

### Windows Setup
1. Install Node.js LTS
2. Install MySQL (XAMPP or standalone), create DB `azadi`
3. Copy `.env.example` to `.env`
4. Run: `npm i`, `npm run prisma:generate`
5. Migrate: `npm run prisma:migrate`
6. Seed: `npm run db:seed`
7. Dev: `npm run dev`

### Acceptance Criteria
- Multilingual UI and content switch between `ku`, `ar`, `en` with correct RTL/LTR
- Category tree matches seeds; CRUD available
- Items support sizes and localized labels with prices
- Image upload/preview works
- Animated, responsive UI with Azadi branding
- RBAC enforced


