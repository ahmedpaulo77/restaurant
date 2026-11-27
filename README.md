# Savor — Restaurant Portfolio

A responsive, multi-page restaurant website built with React, TypeScript, Vite, and Three.js. It is designed as a reusable portfolio template for pitching to restaurants.

## Features

- Seven pages: Home, Menu, Dish Details, Our Story, Gallery, Reservations, and Contact.
- Real food and restaurant photography.
- Interactive photographic hero built with Three.js, with a static image fallback.
- Menu categories, search, dish details, and related dishes.
- Delivery cart saved in `localStorage`.
- Demo checkout, reservation, and contact flows.
- Responsive navigation, gallery lightbox, and reduced-motion support.
- GitHub Pages deployment through the included GitHub Actions workflow.

> Reservations, checkout, and the contact form are front-end demos. They do not send orders, take payments, or store bookings on a server.

## Run locally

Use Node.js 24 or newer.

```bash
npm install
npm run dev
```

Open the local address printed by Vite.

## Available commands

```bash
npm run dev       # Start the development server
npm run build     # Type-check and create the production build in dist/
npm run preview   # Preview the production build locally
npm run lint      # Run Oxlint
```

## Customize the template

- **Restaurant details, menu, prices, and delivery fee:** edit `src/data/restaurant.ts`.
- **Restaurant name and display copy:** update `src/components/Layout.tsx`, `src/pages/`, and `index.html`.
- **Photography:** replace files in `public/images/`, keeping the existing filenames or updating the references in the data and page files.
- **Colors, typography, and spacing:** edit the design tokens and styles in `src/index.css`.

The current photographs were downloaded from Unsplash and are included as demo assets. Replace them with the client's licensed photography before presenting the site as a real restaurant project.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. Push a change to `main`, or run the **Deploy to GitHub Pages** workflow manually from the **Actions** tab.

The workflow installs dependencies, builds the site, and publishes the generated `dist/` folder. `HashRouter` and Vite's relative `base` setting keep navigation and image paths working on repository subpaths such as `username.github.io/restaurant-3d-portfolio/`.
