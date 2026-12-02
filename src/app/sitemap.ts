import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { getBaseUrl } from "@/lib/site";
import fr from "@/lib/i18n/dictionaries/fr";

const pages = [
  "",
  "/services",
  // Réalisations seulement quand la page a des photos.
  ...(fr.projects.items.length > 0 ? ["/projects"] : []),
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  return locales.flatMap((locale) =>
    pages.map((page) => ({
      url: `${baseUrl}/${locale}${page}`,
      lastModified: new Date(),
    }))
  );
}
