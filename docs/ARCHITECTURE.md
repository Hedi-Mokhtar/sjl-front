# Architecture

Sport Joie Lille is a Vue single-page application. [App.vue](../src/App.vue) renders the header, active route and footer. [Vue Router](../src/router/index.ts) maps public URLs to views and resolves individual teams by ID. Vercel serves the same HTML entry point for direct links.

[Typed data modules](../src/data) hold team details, training times, partners, volunteer information and navigation links. Team pages and the training schedule read from the team data, so changes to a practice slot belong there. Application state stays local to views and components. The animation composable provides staggered delays for lists.

Tailwind utilities and local styles control responsive layouts. The header has separate desktop and mobile navigation. Vite compiles Vue files and bundles imported images and styles. The development configuration also enables Vue DevTools.

Club information is bundled with the frontend. The contact view is the exception to the static data flow. It submits directly to Web3Forms when configured and uses Formspree when Web3Forms is unavailable by configuration or returns a failure response. The app also links to external club services.
