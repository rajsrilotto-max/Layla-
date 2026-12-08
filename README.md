# HIMAYA E-commerce Website — Customer Storefront

A mobile-first, premium Ayurvedic beauty storefront built with Next.js 15, React 19, TypeScript and Prisma.

## Included in this phase
- Responsive storefront: home, category listing, shop, product detail, cart and checkout.
- Customer account area with profile, orders, tracking, addresses, wishlist, reviews, rewards and notifications sections.
- About, Ayurveda & Wellness, and Help & Support pages.
- Product gallery, size selection, quantity controls, add-to-cart, cart quantity editing and remove actions.
- Manual UPI/QR and bank-transfer checkout instructions with transaction reference and optional proof upload control.
- 5% prepaid discount and 20% advance / 80% COD balance calculation.
- Manual shipping workflow fields in the order data model (courier, tracking ID/link, dispatch and delivery dates).
- Mobile bottom navigation, sticky glass header, responsive product cards and subtle CSS motion.
- Product and order API starter endpoints and Prisma schema remain available for the next integration phase.

## Not included yet
- Admin panel (intentionally deferred).
- Live authentication, database-backed cart and customer accounts.
- Live order placement, persistent payment-proof upload, admin-side payment verification and customer tracking updates (requires database and admin workflow).
- Production product photography, verified ingredient/INCI lists, final claims, policies and product-specific label content.

## Important content note
Product images are temporary stock image references used to build and test layouts. Product copy, prices, ingredients, benefits and Ayurvedic references are provisional demo content. Verify all product information against approved formulations and labels before launch. Replace stock images with the final HIMAYA product photography and supplied brand logo.

## Run locally
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and configure the database when enabling Prisma-backed services.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

## Production readiness
This is a developed storefront foundation, not yet a live commerce deployment. Connect and test authentication, database persistence, payment gateway webhooks, partial-COD advance payment, shipping, email/SMS notifications, security controls, privacy/returns policies and tax calculations before accepting customer orders.


## Integration checklist before accepting real orders
These are deliberately not simulated:
1. **Database:** provide a managed PostgreSQL `DATABASE_URL`; run migrations and seed the approved product catalogue.
2. **Authentication:** choose an auth provider and provide its configuration. Customer profile, addresses, wishlist and order history currently have storefront UI only.
3. **Payments:** provide a verified Razorpay (or other gateway) merchant account and webhook secret. Server-side order creation, signature verification, refunds and payment reconciliation must be implemented and tested. Never trust a client-submitted amount.
4. **Manual payments:** replace the UPI ID, QR image URL and bank details in `.env`; manually reconcile UTR/reference and mark payments verified in the future admin workflow. Never treat a customer-submitted screenshot as proof of settlement by itself.
5. **Manual shipping:** enter courier name, tracking number/link, dispatch date and delivery status in the future admin workflow. No shipping API is required for the initial launch.
6. **Business content:** final logo asset, real product photos, approved prices/SKUs/stock, full ingredient declarations, usage instructions, legal manufacturer details, customer-care contacts, privacy/terms, shipping, cancellation and refund policies.
7. **Launch operations:** configure domain, HTTPS, transactional email/SMS, analytics/consent, backups, monitoring, rate limiting, security review and end-to-end testing.

The checkout now displays configurable manual UPI/bank instructions and collects a transaction reference in the UI. The order API still intentionally returns HTTP 503 until database-backed order creation and proof storage are implemented. The checkout is not yet accepting live orders; do not announce it as live commerce until this is completed and tested.
