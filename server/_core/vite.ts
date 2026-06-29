import express, { type Express } from "express";
import fs from "fs";
import { type Server } from "http";
import { nanoid } from "nanoid";
import path from "path";

export async function setupVite(app: Express, server: Server) {
  // Dynamic import of Vite only in development to avoid production dependency
  const { createServer: createViteServer } = await import("vite");
  
  const vite = await createViteServer({
    configFile: path.resolve(import.meta.dirname, "../..", "vite.config.ts"),
    server: {
      middlewareMode: true,
      hmr: { server },
      allowedHosts: true as const,
    },
    appType: "custom",
  });

  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;

    try {
      const clientTemplate = path.resolve(
        import.meta.dirname,
        "../..",
        "client",
        "index.html"
      );

      // always reload the index.html file from disk incase it changes
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
}

export function serveStatic(app: Express) {
  // Use process.cwd() for production to ensure correct path resolution on Heroku
  const distPath = path.resolve(process.cwd(), "dist", "public");
  
  console.log(`[Vite] Serving static files from: ${distPath}`);
  console.log(`[Vite] NODE_ENV: ${process.env.NODE_ENV}`);
  console.log(`[Vite] process.cwd(): ${process.cwd()}`);
  console.log(`[Vite] Directory exists: ${fs.existsSync(distPath)}`);
  
  if (!fs.existsSync(distPath)) {
    console.error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
    console.error(`Available directories:`);
    try {
      const files = fs.readdirSync(process.cwd());
      console.error(files.join(", "));
    } catch (e) {
      console.error(`Failed to list files: ${e}`);
    }
  }

  // CRITICAL: Add explicit middleware to prevent API routes from being caught by static file serving
  // This must be BEFORE express.static() to ensure API routes are not matched against static files
  app.use((req, res, next) => {
    // Log all requests for debugging
    console.log(`[Vite] Request: ${req.method} ${req.path} | originalUrl: ${req.originalUrl} | baseUrl: ${req.baseUrl}`);
    
    // If it's an API route, skip static file serving and let Express handle it
    if (req.path.startsWith('/api/') || req.originalUrl.startsWith('/api/')) {
      console.log(`[Vite] SKIPPING static file serving for API route: ${req.path}`);
      return next();
    }
    
    // For non-API routes, continue to static file serving
    console.log(`[Vite] Continuing to static file serving for: ${req.path}`);
    next();
  });

  app.use(express.static(distPath));

  // fall through to index.html if the file doesn't exist (but NOT for API routes)
  app.use("*", (req, res) => {
    // Don't serve index.html for API routes - let them 404 properly
    if (req.path.startsWith('/api/')) {
      console.log(`[Vite] API route not found: ${req.path}`);
      return res.status(404).json({ error: 'Not Found' });
    }
    const indexPath = path.resolve(distPath, "index.html");
    console.log(`[Vite] Serving index.html for: ${req.path}`);
    res.sendFile(indexPath);
  });
}
