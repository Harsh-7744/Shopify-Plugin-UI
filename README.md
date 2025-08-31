# Shopify Plugin UI — Simulation

A small React project that simulates a Shopify app/plugin UI using **dummy JSON data** and **Shopify Polaris** components.

## Features

- **Login popup** (email + password) with mock validation
- **Product listing** with price, live stock badge, and **Add to cart**
- **Cart** with quantity controls, remove, and running total
- **Responsive** layout (Polaris Grid + responsive props)
- **Loading & error** states when fetching `data.json`

## Tech Stack

- React 18 + Vite
- Shopify **Polaris** (`@shopify/polaris`)
- Dummy data in `/public/data.json`

## Getting Started

```bash
# 1) Install dependencies
npm install

# 2) Start dev server
npm run dev

# Vite will print a local URL like http://localhost:5173
```

> Note: Vite serves files in `/public` at the root URL. The app fetches `/data.json` automatically on load.

## Project Structure

```
shopify-plugin-ui/
├── public/
│   └── data.json
├── src/
│   ├── components/
│   │   ├── Cart.jsx
│   │   ├── LoginModal.jsx
│   │   └── ProductList.jsx
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Mock Validation

- Email must contain `@`
- Password must be **at least 6** characters
- No real authentication is performed

## Notes

- Inventory badges show the **remaining units** after considering quantities in the cart.
- Quantity inputs are clamped between **1** and the product's `inventory`.
- You can extend the schema in `public/data.json` with more fields as needed.
