# Voltra — Next.js E-commerce Store

Original Vite + React SPA ko **Next.js 15 (App Router)** me migrate kiya gaya hai.
UI, data (`products.js`), business logic (cart/wishlist/auth) — sab kuch **bilkul same** hai.
Sirf routing aur build system Next.js ke industry-standard tareeke se set up kiya gaya hai.

---

## 🗂️ Folder Structure (App Router)

```
voltra-nextjs/
├── public/                     # Static files served as-is
│   ├── favicon.svg
│   ├── icons.svg
│   └── assets/
├── src/
│   ├── app/                    # Next.js App Router — har folder ek route hai
│   │   ├── layout.jsx          # Root layout (fonts, metadata, providers)
│   │   ├── page.jsx            # "/"          -> Home
│   │   ├── globals.css         # Tailwind + global styles
│   │   ├── providers.jsx       # Auth/Cart/Wishlist context wrapper (client)
│   │   ├── app-shell.jsx       # Header + Footer + CartDrawer shell (client)
│   │   ├── page-transition.jsx # Route fade animation (client)
│   │   ├── not-found.jsx       # 404 page
│   │   ├── about/page.jsx      # "/about"
│   │   ├── login/page.jsx      # "/login"
│   │   ├── signup/page.jsx     # "/signup"
│   │   ├── wishlist/page.jsx   # "/wishlist"
│   │   ├── checkout/page.jsx   # "/checkout"
│   │   ├── category/[key]/page.jsx   # "/category/:key"
│   │   └── product/[id]/page.jsx     # "/product/:id"
│   ├── components/             # Reusable UI components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── CartDrawer.jsx
│   │   └── ProductCard.jsx
│   ├── context/                # React Context (state management)
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   └── WishlistContext.jsx
│   ├── data/
│   │   └── products.js         # Static product catalogue (unchanged)
│   └── lib/
│       └── format.js           # Shared formatINR() helper
├── Dockerfile                  # Multi-stage production build
├── docker-compose.yml
├── .dockerignore
├── next.config.mjs
├── tailwind.config.js
├── postcss.config.mjs
├── jsconfig.json               # "@/*" import alias -> "src/*"
└── package.json
```

### React Router → Next.js mapping

| Purana (react-router-dom)     | Naya (Next.js App Router)         |
|--------------------------------|------------------------------------|
| `<BrowserRouter>` + `<Routes>` | Folder-based routing (`app/`)      |
| `<Route path="/x">`            | `app/x/page.jsx`                   |
| `<Route path="/x/:id">`        | `app/x/[id]/page.jsx`              |
| `<Link to="/x">`                | `<Link href="/x">` (`next/link`)   |
| `useNavigate()`                | `useRouter()` (`next/navigation`)  |
| `useParams()`                  | `params` prop on the page component|
| `useLocation()`                | `usePathname()` (`next/navigation`)|
| `<Route path="*">`             | `app/not-found.jsx`                |

Client-side interactivity (`useState`, context, `framer-motion`, event handlers)
ke saare files ke top par `"use client"` directive laga hua hai — yehi Next.js App
Router ka standard tareeka hai server aur client components ko separate karne ka.

---

## 🚀 Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # ESLint (Next.js rules)
```

---

## 🐳 Docker (Production Deploy)

Is project me `next.config.mjs` me `output: "standalone"` already set hai, jo
Docker image ka size bahut chhota rakhta hai (sirf zaroori files copy hoti hain).

### Build & run with Docker directly

```bash
docker build -t voltra-nextjs .
docker run -p 3000:3000 voltra-nextjs
```

### Or with Docker Compose (recommended)

```bash
docker compose up --build
```

App available hoga: [http://localhost:3000](http://localhost:3000)

Stop karne ke liye:

```bash
docker compose down
```

### Deploy anywhere

Ye Docker image kisi bhi container platform par deploy ho sakti hai:
Railway, Render, Fly.io, AWS ECS/App Runner, Google Cloud Run, DigitalOcean
App Platform, ya apna khud ka VPS (with Docker installed).

---

## 📝 Notes / Next Steps (optional improvements)

- Product/category images abhi bhi Unsplash URLs se aa rahi hain (`<img>` tag) —
  agar chaho to future me `next/image` me migrate kar sakte ho for better
  performance (automatic optimization, lazy loading, etc). UI/behaviour same
  rakhne ke liye abhi plain `<img>` hi rakha gaya hai.
- Auth/Cart/Wishlist state abhi sirf in-memory hai (jaise original me tha) —
  refresh karne par reset ho jayega. Production ke liye real backend/DB ya
  `localStorage`/cookies persistence add karna hoga.
- Checkout payment demo hai — koi real payment gateway integrate nahi hai।
