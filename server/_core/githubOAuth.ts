import axios from "axios";
import type { Express, Request, Response } from "express";
import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import * as db from "../db";
import { getSessionCookieOptions } from "./cookies";
import { SignJWT } from "jose";
import { ENV } from "./env";

interface GitHubUser {
  id: number;
  login: string;
  name: string | null;
  email: string | null;
}

interface GitHubEmail {
  email: string;
  primary: boolean;
  verified: boolean;
}

/**
 * Generate GitHub OAuth login URL
 */
export function getGitHubLoginUrl(redirectPath: string = "/"): string {
  const state = Buffer.from(redirectPath).toString("base64");
  const params = new URLSearchParams({
    client_id: ENV.githubClientId,
    redirect_uri: ENV.githubCallbackUrl,
    scope: "read:user user:email",
    state,
  });
  return `https://github.com/login/oauth/authorize?${params.toString()}`;
}

/**
 * Exchange GitHub authorization code for access token
 */
async function exchangeCodeForToken(code: string): Promise<string> {
  const response = await axios.post(
    "https://github.com/login/oauth/access_token",
    {
      client_id: ENV.githubClientId,
      client_secret: ENV.githubClientSecret,
      code,
    },
    {
      headers: {
        Accept: "application/json",
      },
    }
  );

  if (!response.data.access_token) {
    throw new Error("Failed to get access token from GitHub");
  }

  return response.data.access_token;
}

/**
 * Get GitHub user information
 */
async function getGitHubUser(accessToken: string): Promise<GitHubUser> {
  const response = await axios.get<GitHubUser>("https://api.github.com/user", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/json",
    },
  });

  return response.data;
}

/**
 * Get GitHub user email (primary verified email)
 */
async function getGitHubEmail(accessToken: string): Promise<string | null> {
  try {
    const response = await axios.get<GitHubEmail[]>(
      "https://api.github.com/user/emails",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/json",
        },
      }
    );

    // Find primary verified email
    const primaryEmail = response.data.find((e) => e.primary && e.verified);
    if (primaryEmail) return primaryEmail.email;

    // Fallback to first verified email
    const verifiedEmail = response.data.find((e) => e.verified);
    if (verifiedEmail) return verifiedEmail.email;

    return null;
  } catch (error) {
    console.warn("[GitHub OAuth] Failed to fetch email:", error);
    return null;
  }
}

/**
 * Create JWT session token
 */
async function createSessionToken(openId: string, name: string): Promise<string> {
  const secretKey = new TextEncoder().encode(ENV.cookieSecret);
  const issuedAt = Date.now();
  const expirationSeconds = Math.floor((issuedAt + ONE_YEAR_MS) / 1000);

  return new SignJWT({
    openId,
    name,
    appId: "schrool-platform",
  })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setExpirationTime(expirationSeconds)
    .sign(secretKey);
}

/**
 * Register GitHub OAuth routes
 */
export function registerGitHubOAuthRoutes(app: Express) {
  // OAuth callback route
  app.get("/api/oauth/callback", async (req: Request, res: Response) => {
    const code = req.query.code as string | undefined;
    const state = req.query.state as string | undefined;

    if (!code || !state) {
      res.status(400).json({ error: "code and state are required" });
      return;
    }

    try {
      // Exchange code for access token
      const accessToken = await exchangeCodeForToken(code);

      // Get user information
      const githubUser = await getGitHubUser(accessToken);
      const email = githubUser.email || (await getGitHubEmail(accessToken));

      // Create unique openId from GitHub ID
      const openId = `github:${githubUser.id}`;

      // Upsert user in database
      await db.upsertUser({
        openId,
        name: githubUser.name || githubUser.login,
        email,
        loginMethod: "github",
        lastSignedIn: new Date(),
      });

      // Create session token
      const sessionToken = await createSessionToken(
        openId,
        githubUser.name || githubUser.login
      );

      // Set session cookie
      const cookieOptions = getSessionCookieOptions(req);
      res.cookie(COOKIE_NAME, sessionToken, {
        ...cookieOptions,
        maxAge: ONE_YEAR_MS,
      });

      // Decode redirect path from state
      const redirectPath = Buffer.from(state, "base64").toString("utf-8");
      res.redirect(302, redirectPath || "/");
    } catch (error) {
      console.error("[GitHub OAuth] Callback failed:", error);
      res.status(500).json({ error: "GitHub OAuth callback failed" });
    }
  });

  // Login URL endpoint
  app.get("/api/auth/login-url", (req: Request, res: Response) => {
    const redirectPath = (req.query.redirect as string) || "/";
    const loginUrl = getGitHubLoginUrl(redirectPath);
    res.json({ loginUrl });
  });
}
