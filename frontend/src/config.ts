export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL as string;

// Variable names must start with VITE_. Vite only exposes those to the browser. BACKEND_URL without the prefix would be undefined.

// For deployment, you set VITE_BACKEND_URL to your deployed Worker URL in your host’s environment settings (Vercel or Netlify), and the same code works without edits.