import { cities } from "@/lib/data/cities";
import { getAllZoneStaticParams } from "@/lib/data/neighborhoods";
import { cityHref, homeHref, locales, zoneHref } from "@/lib/i18n";
import { PRODUCTION_DOMAIN } from "@/lib/seo";

export const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY || "4b8e9a2c7d1f4e6a9b3c5d8f2a4e7c1b";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

export function buildIndexNowUrlList(): string[] {
  const urls = new Set<string>();
  const activeCities = cities.filter((c) => c.isActive);
  const zones = getAllZoneStaticParams();

  for (const locale of locales) {
    urls.add(`${PRODUCTION_DOMAIN}${homeHref(locale)}`);
    for (const city of activeCities) {
      urls.add(`${PRODUCTION_DOMAIN}${cityHref(locale, city.slug)}`);
    }
    for (const { city, zone } of zones) {
      urls.add(`${PRODUCTION_DOMAIN}${zoneHref(locale, city, zone)}`);
    }
  }

  return Array.from(urls);
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const urlList = buildIndexNowUrlList();
  const host = new URL(PRODUCTION_DOMAIN).host;
  const keyLocation = `${PRODUCTION_DOMAIN}/${INDEXNOW_KEY}.txt`;

  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation,
    urlList,
  };

  console.log(
    `[indexnow] Prepared ${urlList.length} URLs for host ${host} (keyLocation: ${keyLocation})`,
  );

  if (dryRun) {
    console.log("[indexnow] Dry run enabled — sample URLs:", urlList.slice(0, 5));
    return;
  }

  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  if (res.status === 200 || res.status === 202) {
    console.log(
      `[indexnow] Success (HTTP ${res.status}): submitted ${urlList.length} URLs to Bing / DuckDuckGo / IndexNow.`,
    );
    return;
  }

  const body = await res.text().catch(() => "");
  console.warn(
    `[indexnow] Unexpected HTTP ${res.status}: ${body.slice(0, 300)}`,
  );
  process.exitCode = 1;
}

if (require.main === module) {
  main().catch((err) => {
    console.error("[indexnow] Failed:", err);
    process.exitCode = 1;
  });
}
