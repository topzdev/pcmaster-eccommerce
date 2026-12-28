# PC Master (local hobby run)

MERN PC parts store for local demo use. The UI, API, and MongoDB run in Docker. Catalog data is made up. Images are local placeholders. This setup does not use the live Render API, live MongoDB, or Cloudinary uploads.

## Requirements

- Docker Desktop
- Ports **3320** (web), **3321** (API), and **27018** (MongoDB) free on `127.0.0.1`

Host Node 24 is not used. The containers use Node 16.

## Start

From this folder:

```powershell
Copy-Item api\.env.example api\.env
Copy-Item client\.env.example client\.env
docker compose up --build
```

`api/.env` and `client/.env` stay gitignored. The example files already contain local-only placeholders.

Then open:

- Store: http://127.0.0.1:3320
- API: http://127.0.0.1:3321/health
- MongoDB on the host: `127.0.0.1:27018`

## Demo accounts

Storefront cart and wishlist work without signing in.

Customer (API only; the shop UI has no customer login form):

- Email: `demo@example.test`
- Password: `LocalDemo123!`

Admin UI: http://127.0.0.1:3320/admin/sign-in

- Email: `admin@example.test`
- Password: `LocalAdmin123!`

These are local demo logins, not real credentials.

## Stop

```powershell
docker compose down
```

Add `-v` only if you also want to wipe the local Mongo volume and reseed from scratch.

## What is seeded

Categories, subcategories, brands, and products such as **Northline B550 Forge** (motherboard) and **Aetheron GX 7800** (graphics card). Home, Components, Motherboards, product detail, search, cart, and wishlist all use this catalog.

## Notes

- `client/.env` is not committed. Keep `AXIOS_BASE_URL` empty so the React dev server proxies to the local API.
- Admin product images are saved under the API `uploads` volume instead of Cloudinary.
- The containers use Node 16 so this old Create React App build can run. Node 17+ would also need the OpenSSL legacy provider.
