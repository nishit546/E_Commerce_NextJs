# E-commerce Next.js Web App

A Next.js App Router E-commerce Web Application integrated with a local Express API server.

## Getting Started

Run the Express API server and the Next.js development server in two separate terminals.

### Terminal 1 — Express API Server (`http://localhost:4000`)

```bash
cd server
npm install
npm run dev
```

### Terminal 2 — Next.js App (`http://localhost:3000`)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
STORE_NAME=My E-commerce Store
DATABASE_URL=postgresql://username:password@localhost:5432/ecommerce
NEXT_PUBLIC_STORE_NAME=My E-commerce Store
API_BASE_URL=http://localhost:4000
```
