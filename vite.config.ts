import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    react(), 
    tailwindcss(),
    {
      name: "api-admin-login",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === "/api/admin/login" && req.method === "POST") {
            let body = "";
            req.on("data", (chunk) => {
              body += chunk;
            });
            req.on("end", () => {
              try {
                const { password } = JSON.parse(body || "{}");
                const adminPassword = process.env.ADMIN_PASSWORD || "ans-admin-2026";
                if (password === adminPassword) {
                  res.statusCode = 200;
                  res.setHeader("Content-Type", "application/json");
                  res.end(JSON.stringify({ success: true, message: "Autenticación exitosa (DEV)" }));
                } else {
                  res.statusCode = 401;
                  res.setHeader("Content-Type", "application/json");
                  res.end(JSON.stringify({ success: false, message: "Contraseña incorrecta" }));
                }
              } catch (e) {
                res.statusCode = 400;
                res.end("Invalid JSON Body");
              }
            });
            return;
          }
          next();
        });
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
    },
  },
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    strictPort: false,
    host: true,
    allowedHosts: true,
  },
});
