# KaufKart

Product discovery storefront built with React/Vite, an Express API, and PostgreSQL. Marketplace products link to their retailer; prices are dataset snapshots, not live offers.

## Structure

```text
datasets/
  raw/                  Local source datasets (ignored by Git)
  processed/            Cleaned datasets (ignored by Git)
client/
  public/
    images/
  src/
    assets/             Images, icons, and styles
    components/
      cart/             Cart UI
      common/           Shared and home UI
      filters/
      layout/           App shell and navigation
      products/         Product cards and grids
    context/            App-wide React contexts
    hooks/              Reusable hooks
    pages/
      admin/            Admin screens
    routes/             Client-side routes
    services/           API clients
    utils/              Shared helpers and constants
  index.html
  package.json
  package-lock.json
  tailwind.config.js
  vite.config.js
server/
  .env                  Local server configuration (not committed)
  app.js                Express app setup and middleware
  config/
  db/
    connection.js       PostgreSQL connection pool
    migrations/         PostgreSQL migrations
    seeds/
  modules/
    products/           Product routes, handlers, validation, and data access
    categories/
    auth/
    users/
    cart/
    wishlist/
    orders/
    admin/
  middleware/
  scripts/              Database migration and data import commands
  tests/
  utils/
  package.json
  package-lock.json
  index.js              Server startup and shutdown
```

## Setup

Requirements: Node.js 20.19+, npm, and PostgreSQL 14+.

1. Install each app's dependencies into its own folder:

   ```powershell
   npm install --prefix client
   npm install --prefix server
   ```

2. Configure `server/.env` with `DATABASE_URL` and a private `ADMIN_API_KEY`.
3. Run `npm --prefix server run db:migrate`.
4. Import the provided processed dataset:

   ```powershell
   npm --prefix server run db:import -- "datasets\processed\kaufkart_products.json"
   ```

5. Start `npm --prefix server run start` and `npm --prefix client run dev` in separate terminals.

Run `npm --prefix server test` for API/data tests, `npm --prefix client run lint` for lint checks, and `npm --prefix client run build` for a production build. The Express server serves `client/dist` after the build.

Purchases, current prices, availability, shipping, and returns are handled by each retailer. The catalog is paginated; do not expose `.env` or the admin key to the client.
