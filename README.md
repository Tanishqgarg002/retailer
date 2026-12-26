## Project Evolution
- **v2 (This Repo) — Multi-Store Web Platform:** Centralized backend built with Node.js, Express, PostgreSQL, Redis, Socket.IO, and AWS S3 for real-time inventory sync, invoicing, and role-based access.
- **v1 — Local-First Desktop App ([View Repo](https://github.com/tanishqgarg002/retail_master)):** Offline Windows POS and inventory system built with Electron, React, and SQLite.

# Retail Master

Retail Master is a full-stack retail operations application for managing store sales, inventory, customers, invoices, products, staff, attributes, and GST configurations. The project has a React/Vite administrator and store interface and an Express/PostgreSQL API with Redis and Socket.IO integrations for real-time updates.

> **Repository status:** This is an active development project. Several areas are still scaffolding or under active implementation, including authentication, route protection, database migrations, and deployment configuration.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Database Setup](#database-setup)
- [Environment Configuration](#environment-configuration)
- [Installation and Running](#installation-and-running)
- [Application Routes](#application-routes)
- [Backend API](#backend-api)
- [Real-Time Updates](#real-time-updates)
- [Product Image Storage](#product-image-storage)
- [Development Scripts](#development-scripts)
- [Schema Overview](#schema-overview)
- [Current Implementation Notes](#current-implementation-notes)
- [Suggested Production Work](#suggested-production-work)

## Features

### Store operations

- Role-selecting login screen
- Point-of-sale workflow
- New and held receipts
- Invoice search and invoice detail views
- Purchase history
- Store inventory quantity updates
- Inventory filtering
- Customer account creation and editing
- Customer account lookup
- Store settings and user information
- Staff search and management APIs

### Administrative operations

- Administrator sales dashboard area
- Administrative stock management
- Administrative customer management
- Administrative settings area

### Catalog and inventory

- Product creation and editing
- Product filtering and lookup
- Product categories, age groups, brands, styles, and sizes
- SKU and color-based stock item lookup
- Multiple product images through S3-compatible upload handling
- Store-specific inventory quantities and selling prices
- Low-stock thresholds, reorder levels, restocking and demand fields
- GST percentage lookup based on price ranges

### Customers and sales

- Customer profile and contact information
- Customer classification, loyalty, purchase totals, and soft deletion
- Addresses with town, city, and state references
- Sales and return invoices
- Discounts, tax, payment mode, payment status, associate, and refund details
- Invoice line items tied to products and stock items

## Technology Stack

### Frontend

- React 18
- Vite 6
- React Router 7
- TanStack React Table
- Radix UI primitives
- Tailwind CSS 3
- Lucide React icons
- AWS SDK v3, AWS SDK v2, and Multer dependencies present for media/integration work

### Backend

- Node.js with ES modules
- Express 4
- PostgreSQL via `pg`
- JSON Web Tokens via `jsonwebtoken`
- BCrypt password hashing
- Redis via `ioredis`
- Socket.IO
- AWS S3 via `@aws-sdk/client-s3`
- Multer and `multer-s3`

## Project Structure

```text
retailer/
├── backend/
│   ├── index.js                 # Express, HTTP, Socket.IO, and Redis setup
│   ├── db.js                    # PostgreSQL connection pool helpers
│   ├── dbSchema.txt             # Intended database schema and relationships
│   ├── .env                     # Backend environment variables
│   ├── middlewares/
│   │   ├── authenticateToken.js # JWT verification middleware
│   │   └── authorizeRole.js     # Role authorization middleware
│   └── Routes/
│       ├── login.js
│       ├── product.js
│       ├── customer.js
│       ├── invoices.js
│       ├── stock_item.js
│       ├── inventory.js
│       ├── attribute_tables.js
│       ├── gst_percent.js
│       ├── staff.js
│       └── store.js
├── src/
│   ├── App.jsx                  # HashRouter route tree
│   ├── main.jsx                 # React entry point and context provider
│   ├── assets/                  # Images and global CSS
│   └── components/              # Screens, forms, tables, and contexts
├── components/ui/                # Reusable UI components
├── lib/utils.js                  # Shared utility functions
├── public/                       # Public static assets
├── package.json                  # Frontend scripts and dependencies
├── vite.config.js                # Vite and alias configuration
└── tailwind.config.js            # Tailwind configuration
```

## Architecture

The application is split into two independent Node projects:

1. The Vite frontend runs from the repository root and is typically available at `http://localhost:5173`.
2. The Express backend runs from `backend/` and defaults to `http://localhost:5000`.

The frontend calls the backend directly using fetch-based HTTP helpers. API URLs are currently mostly hard-coded to `http://localhost:5000`. Authentication state is stored in `localStorage` and a React context supplies the JWT token and selected store ID to API requests.

The backend uses one PostgreSQL pool, exposes REST routers, publishes selected mutations to Redis channels, and relays Redis messages to Socket.IO rooms. PostgreSQL is the system of record; Redis and Socket.IO provide realtime fan-out, not persistent storage.

## Primitives and Reusable Components

The root `components/ui/` directory contains reusable interfaces for:

- Buttons
- Checkboxes
- Dropdown menus
- Inputs
- Tables

The frontend also has a shared `MyProvider` context in `src/components/ContextState.jsx` for rows, UI disabled state, authentication token, store ID, and user role.

## Prerequisites

Install the following locally:

- Node.js 18 or newer recommended
- npm
- PostgreSQL
- Redis
- An AWS account and S3 bucket if product image uploads are enabled

You should also ensure PostgreSQL and Redis are running before starting the backend.

## Database Setup

The repository includes [backend/dbSchema.txt](backend/dbSchema.txt) as a schema reference, but it does not currently include a migration runner or SQL file that creates the database automatically.

Before running the application:

1. Create a PostgreSQL database.
2. Create the tables described in `backend/dbSchema.txt`, or adapt and run the project SQL separately.
3. Include core tables such as `users`, `stores`, `customers`, `products`, `stock_items`, `inventory`, `invoices`, `invoice_items`, `staff`, `product_images`, and their lookup tables.
4. Seed at least one user and store while the real login implementation is still being completed.

The PostgreSQL connection is configured from:

- `PGHOST`
- `PGPORT`
- `PGUSER`
- `PGPASSWORD`
- `PGDB`

The schema is more detailed than the current route implementation: some documented tables, such as `associates`, are referenced by routes but are not separately described in the repository's complete schema file. Confirm and reconcile foreign keys against any database you create.

## Environment Configuration

Create or update `backend/.env` with the required values:

```dotenv
PORT=5000

PGHOST=localhost
PGPORT=5432
PGUSER=postgres
PGPASSWORD=replace-me
PGDB=retailer

JWT_SECRET=replace-with-a-long-random-secret

AWS_ACCESS_KEY_ID=replace-me
AWS_SECRET_ACCESS_KEY=replace-me
AWS_REGION=ap-south-1
AWS_BUCKET_NAME=replace-me
```

Notes:

- `JWT_SECRET` is required by `middlewares/authenticateToken.js` even though the login implementation may need to be restored to generate real JWTs.
- The AWS SDK reads `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, and `AWS_BUCKET_NAME` for S3 uploads.
- Redis connects to the default local Redis endpoint unless a custom ioredis connection configuration is added.
- Do not commit real database passwords, JWT secrets, or AWS credentials.

There is currently no frontend `.env` convention or Vite API base URL variable. API endpoints must be changed in frontend components or replaced with a shared environment-based API client.

## Installation and Running

### 1. Install frontend dependencies

From the repository root:

```bash
npm install
npm run dev
```

Vite will print the local frontend URL, normally `http://localhost:5173`.

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Start Redis and PostgreSQL

The backend creates Redis clients at startup and expects Redis to be available. PostgreSQL must also contain the tables used by the requested endpoints.

### 4. Start the backend

From `backend/`:

```bash
node index.js
```

For automatic restarts during development:

```bash
npx nodemon index.js
```

The backend listens on `PORT` or port `5000`.

### 5. Open the application

Open the Vite URL in the browser and visit the login route. The backend must be running for login and data operations.

## Application Routes

The frontend uses `HashRouter`, so URLs use the hash form supported by the router. The main route groups are:

### Authentication

- `/` and `/login` - Login

### Store area

- `/storeHome` - Store home
- `/storeHome/pos` - Point of sale
- `/storeHome/pos/receipt` - Receipt/invoice interface
- `/storeHome/stock/updateInventory` - Update inventory quantities
- `/storeHome/stock/filterInventory` - Filter inventory
- `/storeHome/stock/viewpurchases` - Purchased stock items
- `/storeHome/stock/purchasehistory` - Purchase history
- `/storeHome/cust/editaddcustomeraccn` - Create or edit customers
- `/storeHome/cust/viewcustomeraccn` - Customer accounts
- `/storeHome/cust/purchasehistory` - Customer purchase history
- `/storeHome/setting/userinfo` - User information

### Receipt area

- `/receipt` - Receipt index
- `/receipt/new` - New invoice
- `/receipt/old` - New customer/account receipt workflow
- `/receipt/held` - Held receipts
- `/receipt/invoice` - Invoice data

### Admin area

- `/adminHome` - Admin home
- `/adminHome/sales` - Sales dashboard
- `/adminHome/stock` - Stock management
- `/adminHome/cust` - Customer management
- `/adminHome/settings` - Settings

## Backend API

The backend mounts these routers:

| Base path | Responsibility |
| --- | --- |
| `/login` | Login and JWT issuance |
| `/products` | Product creation, filtering, updates, deletion, and image deletion |
| `/customers` | Customer CRUD, search, and lookup |
| `/stock_items` | SKU, size, color, MRP, and stock item operations |
| `/invoices` | Invoice and invoice-item CRUD/filtering |
| `/attribute_tables` | Dynamic lookup-table create, search, update, and delete operations |
| `/inventory` | Inventory filtering and quantity updates |
| `/gst_percent` | GST percentage CRUD and price-range lookup |
| `/staff` | Staff CRUD, filtering, and search |

`authenticateToken` is implemented but is not currently mounted globally. Individual route or middleware integration should be reviewed before exposing the API.

### Example endpoint groups

```text
POST   /login

POST   /products
GET    /products/filter
GET    /products/id/:id
GET    /products/product_name
PUT    /products/:id
DELETE /products/:product_id
DELETE /products/image/:image_id

POST   /customers/create
GET    /customers
GET    /customers/id/:id
GET    /customers/search
PUT    /customers/update/:id
DELETE /customers/:id

POST   /stock_items
GET    /stock_items
GET    /stock_items/sku
GET    /stock_items/color
GET    /stock_items/size
GET    /stock_items/mrp
PATCH  /stock_items/:stock_item_id

GET    /inventory/filter
GET    /inventory/quantity
PATCH  /inventory/quantityUpdate

POST   /invoices
GET    /invoices
GET    /invoices/:id
PUT    /invoices/:id
PUT    /invoices/items/:id
DELETE /invoices/:id
DELETE /invoices/items/:id

GET    /gst_percent
GET    /gst_percent/by-price
POST   /gst_percent
PUT    /gst_percent
DELETE /gst_percent/:id

GET    /staff/search
GET    /staff/filter
POST   /staff
PUT    /staff/:id
DELETE /staff/:id
```

Attribute tables support dynamic operations under `/attribute_tables`, including `/attribute_tables/search`, `/attribute_tables/search_name`, `/attribute_tables/id/:id`, `/attribute_tables/create`, `/attribute_tables/update/:id`, and `/attribute_tables/delete/:id`.

## Real-Time Updates

The backend subscribes to Redis channels:

- `sales_updates`
- `customer_updates`
- `inventory_updates`

Redis messages are forwarded to Socket.IO events:

- `saleUpdate`
- `customerUpdate`
- `inventoryUpdate`

There are planned room names for store sales, store inventory, and global updates. Socket clients can send `joinRoom`, although the server currently joins the requested room without validating the supplied role or user ID.

## Product Image Storage

Product creation and editing accept up to seven files in the `productImages` form field. Images are sent to S3 using `multer-s3` and metadata is stored in the `product_images` table.

The upload implementation records:

- S3 URL
- Alternative text
- Primary image status

Image deletion combines the S3 object delete command with database deletion logic.

## Development Scripts

### Frontend

```bash
npm run dev      # Start Vite development server
npm run build    # Create production build
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

### Backend

The backend package currently has no `start` or `dev` script. Run it directly:

```bash
cd backend
node index.js
```

or:

```bash
npx nodemon index.js
```

## Schema Overview

The documented model is organized around the following domains:

- **People and locations:** users, staff, customers, towns, cities, states, and location data
- **Catalog:** products, brands, categories, age groups, styles, materials, heel heights, toe shapes, closure types, seasons, sizes, and colors
- **Variants:** stock items and stock-item-to-color relationships
- **Stores:** stores, store inventory, stock quantities, locations, reorder information, and selling prices
- **Transactions:** invoices and invoice line items
- **Tax:** GST price ranges
- **Media:** product image URLs and primary/alternative metadata

Important documented relationships include:

- A product has one or more brands/attribute references and can belong to categories and age groups.
- A stock item belongs to a product and size and can have multiple colors.
- Inventory is unique per stock item and store pair.
- An invoice belongs to a customer, associate, and store and can contain multiple line items.
- Soft deletion is represented in many tables through `deleted_at`.

The intended schema is documented in [backend/dbSchema.txt](backend/dbSchema.txt).

## Current Implementation Notes

These caveats are important for local development and review:

- `backend/Routes/login.js` currently returns an administrator stub response before its real database and BCrypt/JWT block. Restore the commented database logic before real authentication.
- `RouteAuth.jsx` checks `localStorage.loggedin`, but the login component does not set that key and instead stores `authToken`, `userRole`, and `storeId`. This means route protection is currently inconsistent.
- `authenticateToken` is implemented but not mounted globally.
- The backend imports `storeRouter` but does not mount it or import `store.js` in `backend/index.js`.
- Backend Redis channel handling contains a channel spelling mismatch: it subscribes to `sales_updates` and `inventory_updates`, while invoice and product code publishes to `sale_updates` and `inventory_updates`.
- Several route files publish Redis objects with `redisPublisher.publish()` where Redis normally requires a string. Serialize update payloads before production use.
- S3 upload initialization depends on AWS environment variables and a valid bucket.
- PostgreSQL transaction code contains asynchronous `forEach` calls and an inconsistent `getClient()` implementation. Several transactions should be converted to sequential awaited queries.
- API URLs in frontend components are mostly hard-coded to `localhost:5000`.
- The Socket.IO CORS origin is configured for `http://localhost:3000`, while Vite normally uses `http://localhost:5173`.
- The route names and navigation path checks in store/admin headers appear to mix `/storeHome` and `/home` strings. Verify active states and redirects during route testing.
- No automated test suite is included. The backend package's test script is only a placeholder.
- No database migration system or seed script is included.
- The schema file is design documentation and may not exactly match an already-created database.

## Suggested Production Work

- Add database migrations and seed scripts.
- Centralize API configuration using Vite environment variables.
- Complete real login, JWT verification, role authorization, logout, and route protection.
- Set and verify Redis channel names consistently and publish JSON strings.
- Protect backend routes with authentication and authorization middleware.
- Add request validation and consistent HTTP error handling.
- Replace hard-coded frontend API URLs.
- Add PostgreSQL pool cleanup and correct transaction client behavior.
- Add integration and unit tests for authentication, transactions, inventory updates, and invoices.
- Add Docker or Compose configuration for PostgreSQL, Redis, and the Node services.
- Use separate environment profiles for development and production.
- Validate AWS credentials and add private-by-default S3/object upload handling where appropriate.
- Add CI lint, build, test, and schema validation commands.

## Contributing

Before submitting changes:

1. Keep frontend and backend work in separate terminals.
2. Run `npm run lint` from the repository root.
3. Run `npm run build` before frontend changes are merged.
4. Test any PostgreSQL transaction changes against a disposable database.
5. Do not commit real credentials or environment-specific URLs.
