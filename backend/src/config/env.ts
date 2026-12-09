const isProduction = process.env.NODE_ENV === "production";

function read(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

function required(name: string): string {
  const value = read(name);
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}

function requiredInProduction(name: string, developmentFallback = ""): string {
  const value = read(name);
  if (value) return value;
  if (isProduction) throw new Error(`Missing required production env var: ${name}`);
  return developmentFallback;
}

function secret(name: string, developmentFallback: string, minimumLength: number): string {
  const value = requiredInProduction(name, developmentFallback);
  if (isProduction && value.length < minimumLength) {
    throw new Error(`${name} must contain at least ${minimumLength} characters in production`);
  }
  return value;
}

function publicUrl(name: string, developmentFallback: string): string {
  const value = requiredInProduction(name, developmentFallback);

  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error(`${name} must be an absolute URL`);
  }

  if (isProduction && parsed.protocol !== "https:") {
    throw new Error(`${name} must use HTTPS in production`);
  }

  return value.replace(/\/+$/, "");
}

function port(): number {
  const value = Number(process.env.PORT ?? (isProduction ? 3000 : 3010));
  if (!Number.isInteger(value) || value < 1 || value > 65_535) {
    throw new Error("PORT must be an integer between 1 and 65535");
  }
  return value;
}

export const env = {
  port: port(),
  databaseUrl: required("DATABASE_URL"),
  redisUrl: required("REDIS_URL"),
  telegramBotToken: secret("TELEGRAM_BOT_TOKEN", "", 20),
  jwtSecret: secret("JWT_SECRET", "dev-secret-change-me", 32),
  courierBotApiKey: secret("COURIER_BOT_API_KEY", "", 32),
  customerBotApiKey: secret("CUSTOMER_BOT_API_KEY", "", 32),
  // Used in the "Track order" button on order-notification messages.
  miniAppUrl: publicUrl("MINI_APP_URL", "http://localhost:5183"),
  // This backend's own public origin — uploaded-photo URLs (product photos,
  // delivery proof) must be absolute, since the Mini App and admin panel are
  // served from different origins than the API and can't resolve a relative
  // "/uploads/..." path against themselves.
  publicApiUrl: publicUrl("PUBLIC_API_URL", "http://localhost:3010"),

  // Admin panel — single-editor scope (see docs/decisions.md), so a shared
  // password rather than a full user/role system is proportionate.
  adminPassword: secret("ADMIN_PASSWORD", "", 12),
};
