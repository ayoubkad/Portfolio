import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { handleContact } from "./server/contact.js";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

function readRequestBody(request, limit = 32_768) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    request.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(Object.assign(new Error("payload too large"), { statusCode: 413 }));
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });
    request.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    request.on("error", reject);
  });
}

function attachContactApi(server, mode) {
  const env = {
    ...process.env,
    ...loadEnv(mode, projectRoot, ""),
  };

  server.middlewares.use(async (request, response, next) => {
    const url = new URL(request.url || "/", "http://localhost");
    if (url.pathname !== "/api/contact") {
      next();
      return;
    }

    try {
      const body = request.method === "POST" ? await readRequestBody(request) : undefined;
      const result = await handleContact({
        method: request.method,
        headers: request.headers,
        env,
        body,
        ip: request.socket?.remoteAddress || "local",
      });
      response.statusCode = result.status;
      response.setHeader("content-type", "application/json; charset=utf-8");
      response.setHeader("cache-control", "no-store");
      response.end(JSON.stringify(result.body));
    } catch (error) {
      const status = error?.statusCode || 500;
      response.statusCode = status;
      response.setHeader("content-type", "application/json; charset=utf-8");
      response.setHeader("cache-control", "no-store");
      response.end(
        JSON.stringify({
          ok: false,
          error: status === 413 ? "Message is too long." : "Unexpected server error.",
        })
      );
    }
  });
}

// Mirror the public Vercel routes in development and production preview.
function serveLegalRoutes(server) {
  server.middlewares.use((request, _response, next) => {
    const url = new URL(request.url, "http://localhost");
    const route = url.pathname.replace(/\/$/, "");
    if (["/privacy", "/terms", "/data-deletion"].includes(route)) {
      request.url = `${route}/index.html${url.search}`;
    }
    next();
  });
}

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    {
      name: "contact-api",
      configureServer(server) {
        attachContactApi(server, mode);
      },
      configurePreviewServer(server) {
        attachContactApi(server, mode);
      },
    },
    {
      name: "public-legal-routes",
      configureServer: serveLegalRoutes,
      configurePreviewServer: serveLegalRoutes,
    },
  ],
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        privacy: fileURLToPath(new URL("./privacy/index.html", import.meta.url)),
        terms: fileURLToPath(new URL("./terms/index.html", import.meta.url)),
        dataDeletion: fileURLToPath(
          new URL("./data-deletion/index.html", import.meta.url)
        ),
      },
    },
  },
}));
