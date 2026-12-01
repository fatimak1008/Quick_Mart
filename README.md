# QuickMart – Quick Commerce Website

A quick-commerce (grocery delivery) web application built by a team of 17.
Every member owns **one module end-to-end**: database models, REST APIs, API testing,
React screens, and frontend ↔ backend integration.

| Layer    | Technology                                        |
|----------|---------------------------------------------------|
| Database | PostgreSQL 17                                     |
| Backend  | Python 3.13, Django 6.1, Django REST Framework    |
| Auth     | JWT (djangorestframework-simplejwt)               |
| Frontend | React 19 (Vite), React Router, Axios              |
| Design   | Figma – QuickMart – Quick Commerce Website (link in section 6) |

---

## 1. Team & Module Ownership

| # | Member     | Module               | Backend app                 | Frontend folder                     | API prefix               |
|---|------------|----------------------|-----------------------------|-------------------------------------|--------------------------|
| 1 | Adithya    | Homepage             | `apps/homepage`             | `src/modules/homepage`              | `/api/home/`             |
| 2 | Bhanu      | Authentication       | `apps/accounts`             | `src/modules/auth`                  | `/api/auth/`             |
| 3 | Poojitha   | Product Categories   | `apps/categories`           | `src/modules/categories`            | `/api/categories/`       |
| 4 | Fatima     | Product Management   | `apps/products`             | `src/modules/products`              | `/api/products/`         |
| 5 | Lakshmi    | Shopping Cart        | `apps/cart`                 | `src/modules/cart`                  | `/api/cart/`             |
| 6 | Moru Durga | Wishlist             | `apps/wishlist`             | `src/modules/wishlist`              | `/api/wishlist/`         |
| 7 | Neeraj     | Search & Filters     | `apps/search`               | `src/modules/search`                | `/api/search/`           |
| 8 | Nihash     | Checkout             | `apps/checkout`             | `src/modules/checkout`              | `/api/checkout/`         |
| 9 | Safiya     | User Profile         | `apps/profiles`             | `src/modules/profile`               | `/api/profile/`          |
| 10| Sai Chandu | Order Management     | `apps/orders`               | `src/modules/orders`                | `/api/orders/`           |
| 11| Sai Teja   | Payment Management   | `apps/payments`             | `src/modules/payments`              | `/api/payments/`         |
| 12| Sapalya    | Offers & Coupons     | `apps/offers`               | `src/modules/offers`                | `/api/offers/`           |
| 13| Sathvik    | Reviews & Ratings    | `apps/reviews`              | `src/modules/reviews`               | `/api/reviews/`          |
| 14| Mukunda    | Inventory Management | `apps/inventory`            | `src/modules/inventory`             | `/api/inventory/`        |
| 15| Ajay       | Admin Dashboard      | `apps/admin_dashboard`      | `src/modules/admin-dashboard`       | `/api/admin-dashboard/`  |
| 16| Pranav Sai | Delivery Management  | `apps/delivery`             | `src/modules/delivery`              | `/api/delivery/`         |
| 17| Dhikesh    | Notifications        | `apps/notifications`        | `src/modules/notifications`         | `/api/notifications/`    |

---

## 2. Folder Structure

```
Quick_Mart/
├── backend/                        Django project
│   ├── manage.py
│   ├── requirements.txt            Python packages (pip install -r)
│   ├── .env.example                copy to .env (your secrets)
│   ├── quickmart/                  project config (shared)
│   │   ├── settings.py             apps, database, CORS, DRF
│   │   └── urls.py                 one include() line per module
│   └── apps/                       one Django app per module
│       ├── cart/                   models.py, views.py, tests.py, admin.py ...
│       └── ... (17 apps)
├── frontend/                       React app (Vite)
│   ├── .env.example                copy to .env (API base URL)
│   ├── index.html
│   └── src/
│       ├── main.jsx                entry point (Router + global CSS)
│       ├── App.jsx                 one <Route> per module page
│       ├── services/api.js         shared axios instance
│       ├── styles/global.css       Figma design tokens (colors, fonts...)
│       ├── components/             shared UI (Navbar, Footer, Button...)
│       ├── layouts/                shared page layouts
│       ├── utils/                  shared helpers (formatPrice...)
│       ├── assets/images/
│       └── modules/                one folder per module
│           ├── cart/
│           └── ... (17 folders)
├── docs/
│   └── DEVELOPMENT_NOTES.md        every command + concepts (study / viva)
└── README.md
```

---

## 3. Prerequisites

Install these once on your computer:

| Tool        | Version   | Check command        | Download |
|-------------|-----------|----------------------|----------|
| Python      | 3.12+     | `python --version`   | python.org |
| Node.js     | 20+       | `node --version`     | nodejs.org |
| PostgreSQL  | 17        | `psql --version`     | postgresql.org (or `winget install PostgreSQL.PostgreSQL.17`) |
| Git         | any       | `git --version`      | git-scm.com |
| Postman     | any       | –                    | postman.com (for API testing) |

> **Windows:** after installing PostgreSQL, add `C:\Program Files\PostgreSQL\17\bin`
> to your **PATH** environment variable so `psql` works in the terminal.

---

## 4. Setup – step by step

### 4.1 Clone the repository
```bash
git clone <repository-url>
cd Quick_Mart
```

### 4.2 Create the database (one time)
```bash
psql -U postgres -c "CREATE DATABASE quickmart_db;"
```
Enter the password you set while installing PostgreSQL.

### 4.3 Backend (Django)
```bash
cd backend
python -m venv venv                      # create virtual environment
venv\Scripts\activate                    # Windows  (Mac/Linux: source venv/bin/activate)
pip install -r requirements.txt          # install packages
copy .env.example .env                   # Windows  (Mac/Linux: cp .env.example .env)
```
Open `backend/.env` and set `DB_PASSWORD` and `DJANGO_SECRET_KEY`. Then:
```bash
python manage.py migrate                 # create tables
python manage.py createsuperuser         # admin login for /admin
python manage.py runserver               # http://127.0.0.1:8000
```

### 4.4 Frontend (React)
Open a **second terminal**:
```bash
cd frontend
npm install                              # install packages
copy .env.example .env                   # Windows  (Mac/Linux: cp .env.example .env)
npm run dev                              # http://localhost:5173
```

### 4.5 Daily run (after first setup)
| Terminal 1 (backend) | Terminal 2 (frontend) |
|---|---|
| `cd backend` → `venv\Scripts\activate` → `python manage.py runserver` | `cd frontend` → `npm run dev` |

---

## 5. How to start working on YOUR module

**Backend** (example: cart)
1. Write models in `apps/cart/models.py` → `python manage.py makemigrations cart` → `python manage.py migrate`
2. Register models in `apps/cart/admin.py` (so you can add test data in `/admin`)
3. Create `apps/cart/serializers.py`, write views in `apps/cart/views.py`
4. Create `apps/cart/urls.py`, then **uncomment your line** in `quickmart/urls.py`
5. Test every endpoint in Postman / the DRF browsable API, and write tests in `apps/cart/tests.py`
   (`python manage.py test apps.cart`)

**Frontend**
1. Create pages/components inside `src/modules/cart/`
2. Call APIs through the shared client: `import api from '../../services/api'`
3. Add your `<Route>` in `src/App.jsx`
4. Use the CSS variables from `src/styles/global.css` (e.g. `var(--color-primary)`) to match Figma

---

## 6. Figma Design

Design link: [QuickMart – Quick Commerce Website (Figma)](https://www.figma.com/design/BzlPk2RZc3gfREfdYNZBGj/QuickMart-%E2%80%93-Quick-Commerce-Website?node-id=0-1&m=dev)  
(Design files like `.fig` are **not** kept in this repo. Use the link above.) Theme: **Fresh Emerald**.

| Token | Value | Used for |
|---|---|---|
| Primary | `#15803D` | buttons, prices, links |
| Primary hover | `#16A34A` | hover states |
| Primary soft | `#F0FDF4` | light green backgrounds |
| Accent | `#FFC928` | offer highlights |
| Danger | `#DC2626` | errors, remove buttons |
| Page bg / Card | `#F8FAFC` / `#FFFFFF` | backgrounds |
| Text / Heading / Muted | `#172033` / `#18251F` / `#64748B` | text |
| Border | `#E2E8F0`, `#CBD5E1` | inputs, cards |
| Font | **Inter** 400 / 700 | all text |
| Radius | 4 / 8 / 12 / 16 px | inputs, buttons, cards |

All of these are already available as CSS variables in `frontend/src/styles/global.css`.

**Screens per module (Figma frame names)**

| Module | Figma frames |
|---|---|
| Homepage | 01 Customer home – V2 |
| Authentication | 09 Customer / Sign in |
| Categories | 23 Admin / Categories, Add/Edit Category |
| Product Management | 02 Product listing, 12 Product details, 22 Admin / Product catalog, Add/Edit Product |
| **Shopping Cart** | **03 Cart and checkout, 43 Empty cart, 44 Remove item confirmation, "Cart / item row" component** |
| Wishlist | 14 Customer / Wishlist |
| Search & Filters | 11 Customer / Search results |
| Checkout | 03 Cart and checkout, 10 Delivery location |
| User Profile | 15 Address book, 19 Profile and settings, Add/Edit Address |
| Order Management | 04 Order tracking, 17 Order confirmation, 18 Order history, 20 Cancellation and refund, 24 Admin / Order management |
| Payment Management | 16 Customer / Payment, 29 Admin / Payments and refunds |
| Offers & Coupons | 13 Offers and coupons, 28 Admin / Promotions, Add/Edit Promotion |
| Reviews & Ratings | 12 Product details (reviews section) |
| Inventory | 06 Store manager, 32 Inventory, 33 Picking and packing, 34 Purchase and suppliers, 35 Expiry and stock alerts, 25 Store management |
| Admin Dashboard | 05 Admin dashboard – V2, 26 Customers, 30 Reports and analytics, 31 Roles and permissions |
| Delivery | 07 Delivery partner, 27 Admin / Delivery partners, 36–39 Delivery screens |
| Notifications / Support | 08 Customer support, 21 Help and support, 40–42 Support screens |

---

## 7. Tips for the Team

1. **Decide the User model first.** If Authentication uses a custom User model, set
   `AUTH_USER_MODEL` in `settings.py` **before anyone runs the first `migrate`**.
   Changing it later means deleting the database and all migrations.
2. **One branch per member** – `feature/<module>` (e.g. `feature/cart`). Never push directly to `main`;
   merge through Pull Requests reviewed by a teammate.
3. **Pull often:** `git pull origin main` every day before you start work, to avoid big conflicts.
4. **Stay inside your own folders** (`apps/<module>/`, `src/modules/<module>/`). For shared files
   (`settings.py`, `quickmart/urls.py`, `App.jsx`, `global.css`, `api.js`) add only your one line and inform the team.
5. **Commit migration files** (`apps/<module>/migrations/*.py`). After pulling, always run
   `python manage.py migrate`.
6. **Never commit** `.env`, `venv/`, `node_modules/`.
7. **Same API style for everyone:**
   - URLs: lowercase, plural nouns, trailing slash → `/api/cart/items/`, `/api/cart/items/5/`
   - Methods: `GET` read, `POST` create, `PUT/PATCH` update, `DELETE` remove
   - Status codes: `200` OK, `201` Created, `204` Deleted, `400` bad input, `401` not logged in, `404` not found
   - JSON fields in `snake_case`
8. **Money = `DecimalField`**, never `FloatField` (floats give rounding errors).
9. **Agree on shared contracts early** – e.g. the Products team publishes the product JSON shape
   (`id`, `name`, `price`, `image`, `stock`) so Cart, Wishlist, Search, Orders can use it.
10. **Don't block on others** – create dummy data in `/admin` to test your APIs before
    the dependent module is finished.
11. **Test your APIs before building UI**, and write at least basic tests in `tests.py`.
12. **Follow Figma** – use the shared CSS variables instead of hard-coded colors.
13. **Small, clear commits:** `feat(cart): add quantity update API`, `fix(cart): total rounding`.

## 8. Important Notes

- Backend runs on **http://127.0.0.1:8000**, frontend on **http://localhost:5173**.
  CORS is already configured for the frontend URL.
- Django admin: **http://127.0.0.1:8000/admin/**.
- Emails are printed in the backend terminal during development (console email backend).
- Uploaded images go to `backend/media/` (not committed).
- Time zone is `Asia/Kolkata`.
- If `psql` is "not recognized" → PostgreSQL `bin` folder is not in PATH (see section 3).
- If you get `password authentication failed` → check `DB_PASSWORD` in `backend/.env`.
- If you get `relation ... does not exist` → run `python manage.py migrate`.
