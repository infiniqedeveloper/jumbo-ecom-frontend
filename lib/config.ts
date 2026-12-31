export const env = {
  // App Config
  defaultPageSize: Number(process.env.NEXT_PUBLIC_DEFAULT_PAGE_SIZE) || 10,
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3002",
  headerSource: process.env.NEXT_PUBLIC_HEADER_SOURCE || "admin",
  headerVersion: process.env.NEXT_PUBLIC_HEADER_VERSION || "1.0.0",
  headerPlatform: process.env.NEXT_PUBLIC_HEADER_PLATFORM || "web",
  gstinApiKey: process.env.NEXT_PUBLIC_GSTIN_API_KEY || "",
} as const;

export const apiHeaders = {
  "X-Source": env.headerSource,
  "X-Version": env.headerVersion,
  "X-Platform": env.headerPlatform,
} as const;
