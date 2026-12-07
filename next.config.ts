import { existsSync, readFileSync } from "fs";
import path from "path";
import type { NextConfig } from "next";

function brandFromEnvFile(filePath: string) {
  if (!existsSync(filePath)) return undefined;
  const text = readFileSync(filePath, "utf8");
  const match = text.match(/^\s*BRAND\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s#]+))/m);
  const value = match?.[1] ?? match?.[2] ?? match?.[3];
  return value?.trim() || undefined;
}

const brand =
  process.env.BRAND?.trim() ||
  brandFromEnvFile(path.resolve(process.cwd(), ".env")) ||
  brandFromEnvFile(path.resolve(process.cwd(), "..", ".env"));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: {
    BRAND: brand ?? "",
  },
};

export default nextConfig;
