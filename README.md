# Grand Towers Discount Validator

A web portal for Grand Towers front desk staff to validate and redeem customer promo/discount codes against the Airgate Checkout API. Built with React, TypeScript, Vite, Tailwind CSS, and Axios.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables in `.env` (see `.env.example`):
   - `VITE_APP_ENV`: `dev` | `staging` | `prod` (`Mode: sandbox` header is sent unless set to `prod`)
   - `VITE_API_URL`: Promo validation endpoint URL
3. Start the dev server (`http://localhost:3000`):
   ```bash
   npm run dev
   ```

## Production Deployment

1. Set production environment variables:
   ```env
   VITE_APP_ENV=prod
   VITE_API_URL=https://checkout.airgate.ng/api/promo-codes/validate
   ```
2. Build the static bundle:
   ```bash
   npm run build
   ```
3. Deploy the generated `dist/` folder to your static host or CDN (ensure the API allows CORS from your hosted origin, or configure a reverse proxy for `/api/*`).
