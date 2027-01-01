// GitHub Pages only serves files that exist: give each route its own copy of the app
import { cpSync, mkdirSync } from "node:fs"

for (const route of ["privacy-policy", "legal-notice"]) {
  mkdirSync(`dist/${route}`, { recursive: true })
  cpSync("dist/index.html", `dist/${route}/index.html`)
}
