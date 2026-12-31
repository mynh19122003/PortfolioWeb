import { defineNuxtConfig } from "nuxt/config"
import portfolio from "./portfolio.config"

export default defineNuxtConfig({
  compatibilityDate: "2025-01-16",
  srcDir: ".",
  devtools: { enabled: false },
  css: ["~/assets/css/portfolio.css"],
  modules: [
    ["@nuxtjs/color-mode", { preference: "dark", fallback: "dark", classSuffix: "" }],
    ["@nuxt/icon", { serverBundle: { collections: ["heroicons", "mdi", "devicon"] } }],
  ],
  app: {
    head: {
      title: portfolio.name + " | Portfolio",
      htmlAttrs: { lang: "vi" },
      meta: [
        { name: "description", content: portfolio.description },
        { name: "theme-color", content: "#171717" },
        { property: "og:title", content: portfolio.name + " | Portfolio" },
        { property: "og:description", content: portfolio.description },
      ],
    },
  },
})
