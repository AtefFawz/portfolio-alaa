/** Resolve the canonical public origin for metadata, robots and sitemap. */
export function getSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    try {
      return new URL(configured);
    } catch {
      // Fall through to the Vercel deployment URL when the env value is invalid.
    }
  }

  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionHost) return new URL(`https://${productionHost}`);

  const vercelHost = process.env.VERCEL_URL?.trim();
  if (vercelHost) return new URL(`https://${vercelHost}`);

  // Safe local/default fallback. Set NEXT_PUBLIC_SITE_URL for production sharing.
  return new URL("http://localhost:3000");
}
