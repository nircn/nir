import { copyFileSync } from "node:fs"
import { resolve } from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

function githubPagesSpaFallback() {
  return {
    name: "github-pages-spa-fallback",
    apply: "build",
    closeBundle() {
      const dist = resolve("dist")
      copyFileSync(resolve(dist, "index.html"), resolve(dist, "404.html"))
    },
  }
}

export default defineConfig({
  base: process.env.BASE_PATH || "/",
  plugins: [react(), githubPagesSpaFallback()],
  server: {
    port: 5173,
    watch: {
      ignored: ["**/public/refs/**", "**/public/videos/**"],
    },
  },
})
