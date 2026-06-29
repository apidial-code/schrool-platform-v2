import "dotenv/config";
import express from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerGitHubOAuthRoutes } from "./githubOAuth";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import { handleStripeWebhook } from "../webhooks/stripe";
import magicLinkRouter from "../routes/magicLink";
import lessonsApiRouter from "../routes/lessonsApi";
import parentApiRouter from "../routes/parentApi";
import authRouter from "../routes/auth";
import enrollmentVerificationRouter from "../routes/enrollmentVerification";
import { startEmailProcessor } from "../emailAutomation";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const app = express();
  const server = createServer(app);
  
  // CRITICAL: Stripe webhook MUST be registered BEFORE express.json()
  // Stripe needs raw body for signature verification
  app.post('/api/stripe/webhook', express.raw({ type: 'application/json' }), handleStripeWebhook);
  
  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  // GitHub OAuth callback under /api/oauth/callback
  registerGitHubOAuthRoutes(app);
  
  // Autonomous authentication routes (email/password, JWT, password reset)
  app.use('/auth', authRouter);
  
  // Enrollment verification routes (email verification after payment)
  app.use('/api/enrollment', enrollmentVerificationRouter);
  
  // Magic link authentication - mount at both /auth and /api/magic-link
  app.use('/api/magic-link', magicLinkRouter);
  
  // Direct lessons API (workaround for Drizzle ORM issues) - Using /api.json prefix to bypass proxy
  app.use('/api.json/lessons', lessonsApiRouter);
  
  // Direct parent API (workaround for Drizzle ORM issues)
  app.use('/api/parent', parentApiRouter);
  
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  
  // development mode uses Vite, production mode uses static files
  // IMPORTANT: serveStatic must be called AFTER all API routes are registered
  // so that API routes take precedence over static file serving
  console.log(`[Server] NODE_ENV: ${process.env.NODE_ENV}`);
  if (process.env.NODE_ENV === "development") {
    console.log(`[Server] Setting up Vite for development mode`);
    await setupVite(app, server);
  } else {
    console.log(`[Server] Setting up static file serving for production mode`);
    serveStatic(app);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
    
    // Start email processor cron job
    console.log("[Server] Starting email processor...");
    startEmailProcessor();
  });
}

startServer().catch(console.error);
