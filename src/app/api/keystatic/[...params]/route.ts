import { makeRouteHandler } from "@keystatic/next/route-handler";
import keystaticConfig from "../../../../../keystatic.config";

const isDev = process.env.NODE_ENV === "development";

export const { GET, POST } = makeRouteHandler({
  config: keystaticConfig,
  // Outside dev, fall back to placeholders so a build/deploy succeeds before the
  // GitHub App's credentials exist in the environment (the app is created from the
  // local admin's settings screen, then its env vars get copied to Vercel). In dev,
  // leave missing vars undefined so Keystatic's own "create a GitHub App" flow can run.
  clientId: process.env.KEYSTATIC_GITHUB_CLIENT_ID ?? (isDev ? undefined : "placeholder"),
  clientSecret:
    process.env.KEYSTATIC_GITHUB_CLIENT_SECRET ?? (isDev ? undefined : "placeholder"),
  secret: process.env.KEYSTATIC_SECRET ?? (isDev ? undefined : "0".repeat(32)),
});
