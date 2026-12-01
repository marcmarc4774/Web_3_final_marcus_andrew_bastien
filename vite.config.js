import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss()],
  base: "./",
  build: {
    rolldownOptions: {
      input: {
        index: "index.html",
        jeu: "jeu.html",
        contact: "contact.html",
      },
    },
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
});
