# Blog with Login

React + Vite blog (React Router 7, Context API). Adds login, a landing page, and comments for logged-in users only.

- Landing page at `/` with "Explore Blog" and "Login" buttons
- Login at `/login` (validation, state in `AuthContext`, saved in localStorage, log out in the navbar)
- `/posts` is protected and redirects to login when logged out
- Comment form on each post only shows when logged in

Demo login: `demo` / `password123`

```
npm install
npm run dev
```
Deploy on Vercel or Netlify: build command `npm run build`, output `dist`.
