# SockSavvy 🧦✨

A fun and polished Angular 17 application for managing a sock-centric marketplace experience. SockSavvy combines authentication, admin backend tools, and a shopper-friendly frontend UI so users and admins can interact with products, users, and orders.

## 🚀 What is SockSavvy?

SockSavvy is a modular Angular app with:
- **Auth module** for login and sign-up flows
- **Backend admin module** for dashboard, users, products, and product attributes
- **Frontend module** for the public-facing home pages and carousel
- **Shared utilities** like guards, interceptors, services, and common UI components

## 🧠 Main features

- User authentication and protected routes
- Admin dashboard for managing products and users
- Product attributes and filters for smarter browsing
- Responsive frontend with Bootstrap and Angular Material
- Services for backend API integration and state handling

## 📁 Key project structure

- `src/app/auth/` — login, signup, authentication services
- `src/app/backend/` — admin pages, product and user management
- `src/app/frontend/` — public home and landing components
- `src/app/shared/` — guards, interceptors, reusable components, enums, and services
- `src/assets/` — images, styles, slider assets

## 🛠️ Setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

3. Open the app:

```text
http://localhost:4200/
```

## 📦 Build

Build the production bundle:

```bash
npm run build
```

Output is generated in the `dist/` folder.

## 🧪 Testing

Run unit tests:

```bash
npm test
```

## 💡 Technologies used

- Angular 17
- TypeScript
- Bootstrap 5
- Angular Material
- RxJS
- ngx-bootstrap
- Karma + Jasmine for testing

## 📝 Notes

- This project is configured as a private Angular app in `package.json`.
- If you want to connect a real backend, update the API services under `src/app/**/services/`.

## 🎉 Want to contribute?

Got ideas for sock-themed UI upgrades, new admin tools, or checkout flows? Open an issue or submit a PR and make SockSavvy even more stylish.
