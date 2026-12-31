import test from "node:test";
import assert from "node:assert/strict";
import {
  getZonesForCity,
  getZoneBySlug,
  matchesZone,
  getAllZoneStaticParams,
  getZoneName,
  formatArabicZoneLabel,
} from "./neighborhoods";
import { getHomeFaqs, getCityFaqs, getZoneFaqs, getFaqSectionMeta } from "@/lib/faqs";
import { locales } from "@/lib/i18n";
import { cityMetadata, zoneMetadata, pharmacyMetadata, SITE_NAME } from "@/lib/seo";

test("neighborhoods registry provides canonical zones for top cities", () => {
  const casaZones = getZonesForCity("casablanca");
  assert.ok(casaZones.length >= 10);
  assert.ok(casaZones.some((z) => z.slug === "maarif"));
  assert.ok(casaZones.some((z) => z.slug === "ain-sebaa"));

  const marrakechZones = getZonesForCity("marrakech");
  assert.ok(marrakechZones.length >= 8);
  assert.ok(marrakechZones.some((z) => z.slug === "gueliz"));
  assert.ok(marrakechZones.some((z) => z.slug === "medina"));

  const rabatZones = getZonesForCity("rabat");
  assert.ok(rabatZones.some((z) => z.slug === "agdal"));
  assert.ok(rabatZones.some((z) => z.slug === "hay-riad"));
});

test("matchesZone matches aliases with accents, case differences, and compound names", () => {
  const maarif = getZoneBySlug("casablanca", "maarif");
  assert.ok(maarif);
  assert.equal(matchesZone("Maarif", maarif), true);
  assert.equal(matchesZone("Maârif", maarif), true);
  assert.equal(matchesZone("Ville Bourgogne Maarif", maarif), true);
  assert.equal(matchesZone("Sidi Bernoussi", maarif), false);

  const gueliz = getZoneBySlug("marrakech", "gueliz");
  assert.ok(gueliz);
  assert.equal(matchesZone("Guéliz", gueliz), true);
  assert.equal(matchesZone("Grand Gueliz", gueliz), true);
  assert.equal(matchesZone("gueliz", gueliz), true);
  assert.equal(matchesZone("Targa", gueliz), false);
});

test("getAllZoneStaticParams produces valid city and zone slug pairs", () => {
  const params = getAllZoneStaticParams();
  assert.ok(params.length > 30);
  for (const { city, zone } of params) {
    assert.ok(city && typeof city === "string");
    assert.ok(zone && typeof zone === "string");
    assert.ok(!zone.includes(" "));
    assert.ok(!zone.includes("/"));
  }
});

test("faqs provide full translations across all 4 locales (fr, ar, en, es)", () => {
  for (const locale of locales) {
    const homeFaqs = getHomeFaqs(locale);
    assert.ok(homeFaqs.length >= 4);
    for (const faq of homeFaqs) {
      assert.ok(faq.question.length > 5, `Empty question in home FAQ for ${locale}`);
      assert.ok(faq.answer.length > 10, `Empty answer in home FAQ for ${locale}`);
    }

    const cityFaqs = getCityFaqs(locale, "Casablanca");
    assert.ok(cityFaqs.length >= 3);
    for (const faq of cityFaqs) {
      assert.ok(faq.question.length > 5, `Empty question in city FAQ for ${locale}`);
      assert.ok(faq.answer.length > 10, `Empty answer in city FAQ for ${locale}`);
    }

    const zoneFaqs = getZoneFaqs(locale, "Casablanca", "Maârif");
    assert.ok(zoneFaqs.length >= 3);
    for (const faq of zoneFaqs) {
      assert.ok(faq.question.length > 5, `Empty question in zone FAQ for ${locale}`);
      assert.ok(faq.answer.length > 10, `Empty answer in zone FAQ for ${locale}`);
    }

    const meta = getFaqSectionMeta(locale, "Casablanca");
    assert.ok(meta.title.length > 0);
    assert.ok(meta.subtitle.length > 0);
  }
});

test("buildWhatsAppShareUrl builds valid WhatsApp share links with metadata", () => {
  const { buildWhatsAppShareUrl } = require("@/lib/geo");
  const url = buildWhatsAppShareUrl(
    {
      name: "Pharmacie Guéliz",
      phone: "0524430101",
      address: "Av. Mohammed V",
      slug: "pharmacie-gueliz",
      cityId: "marrakech",
    },
    "fr",
  );

  assert.ok(url.startsWith("https://api.whatsapp.com/send?text="));
  const decoded = decodeURIComponent(url);
  assert.ok(decoded.includes("Pharmacie Guéliz"));
  assert.ok(decoded.includes("0524430101"));
  assert.ok(decoded.includes("Av. Mohammed V"));
  assert.ok(decoded.includes("utm_source=whatsapp"));
});

test("buildCityWhatsAppShareUrl formats city-wide and zone duty lists with phones and UTM tags", () => {
  const { buildCityWhatsAppShareUrl } = require("@/lib/geo");
  const urlFr = buildCityWhatsAppShareUrl(
    {
      cityName: "Casablanca",
      citySlug: "casablanca",
      pharmacies: [
        { name: "Pharmacie Anfa", phone: "0522000000", period: "24h" },
        { name: "Pharmacie Maarif", phone: "0522111111", period: "night" },
      ],
    },
    "fr",
  );

  assert.ok(urlFr.startsWith("https://api.whatsapp.com/send?text="));
  const decodedFr = decodeURIComponent(urlFr);
  assert.ok(decodedFr.includes("Casablanca"));
  assert.ok(decodedFr.includes("Pharmacie Anfa (24h/24) - 📞 0522000000"));
  assert.ok(decodedFr.includes("Pharmacie Maarif (Nuit) - 📞 0522111111"));
  assert.ok(decodedFr.includes("utm_medium=city_share"));

  const urlAr = buildCityWhatsAppShareUrl(
    {
      cityName: "الدار البيضاء",
      citySlug: "casablanca",
      zoneName: "المعاريف",
      zoneSlug: "maarif",
      pharmacies: [
        { name: "صيدلية المعاريف", phone: "+212522111111", period: "night" },
      ],
    },
    "ar",
  );
  const decodedAr = decodeURIComponent(urlAr);
  assert.ok(decodedAr.includes("الدار البيضاء (المعاريف)"));
  assert.ok(decodedAr.includes("صيدلية المعاريف (ليلاً) - 📞 +212522111111"));
});

test("i18n dictionary includes shareCityWhatsApp and pwaPrompt across all locales", () => {
  const { getDict } = require("@/lib/i18n");
  const locales = ["fr", "ar", "en", "es"];
  for (const locale of locales) {
    const d = getDict(locale);
    assert.ok(d.shareCityWhatsApp);
    assert.ok(typeof d.shareCityWhatsApp.title === "function");
    assert.ok(d.shareCityWhatsApp.title("Rabat").length > 0);
    assert.ok(d.shareCityWhatsApp.subtitle.length > 0);
    assert.ok(d.shareCityWhatsApp.button.length > 0);
    assert.ok(d.shareCityWhatsApp.copied.length > 0);

    assert.ok(d.pwaPrompt);
    assert.ok(d.pwaPrompt.title.length > 0);
    assert.ok(d.pwaPrompt.description.length > 0);
    assert.ok(d.pwaPrompt.install.length > 0);
    assert.ok(d.pwaPrompt.later.length > 0);
    assert.ok(d.pwaPrompt.iosInstructions.length > 0);
  }
});

test("formatArabicZoneLabel avoids duplicate حي prefix", () => {
  assert.equal(formatArabicZoneLabel("الحي الحسني"), "الحي الحسني");
  assert.equal(formatArabicZoneLabel("الحي المحمدي"), "الحي المحمدي");
  assert.equal(formatArabicZoneLabel("حي الرياض"), "حي الرياض");
  assert.equal(formatArabicZoneLabel("المعاريف"), "حي المعاريف");
  assert.equal(formatArabicZoneLabel("نرجس"), "حي نرجس");
});

test("SEO titles omit duplicate brand suffix and Arabic duplicate حي prefix", () => {
  const casablanca = {
    id: "casablanca",
    slug: "casablanca",
    nameFr: "Casablanca",
    nameAr: "الدار البيضاء",
    region: "Casablanca-Settat",
    regionAr: "الدار البيضاء-سطات",
    latitude: 33.5731,
    longitude: -7.5898,
    isActive: true,
  };
  const hayHassani = getZoneBySlug("casablanca", "hay-hassani");
  assert.ok(hayHassani);

  for (const locale of locales) {
    const cityMeta = cityMetadata(casablanca, locale);
    assert.equal(typeof cityMeta.title, "string");
    assert.ok(
      !(cityMeta.title as string).includes(SITE_NAME),
      `cityMetadata(${locale}) title should not duplicate SITE_NAME`,
    );

    const zoneMeta = zoneMetadata(casablanca, hayHassani, locale);
    assert.equal(typeof zoneMeta.title, "string");
    assert.ok(
      !(zoneMeta.title as string).includes(SITE_NAME),
      `zoneMetadata(${locale}) title should not duplicate SITE_NAME`,
    );

    const pharmMeta = pharmacyMetadata(
      {
        id: "p1",
        name: "Pharmacie Test",
        slug: "pharmacie-test",
        cityId: "casablanca",
        address: "Rue Test",
        phone: "0522000000",
        latitude: 33.57,
        longitude: -7.58,
        verificationStatus: "source_verified" as const,
      },
      casablanca,
      locale,
    );
    assert.ok(!(pharmMeta.title as string).includes(SITE_NAME));
  }

  const arZoneMeta = zoneMetadata(casablanca, hayHassani, "ar");
  assert.ok(!(arZoneMeta.title as string).includes("حي الحي"));
  assert.ok(!(arZoneMeta.description as string).includes("حي الحي"));
  assert.ok((arZoneMeta.title as string).includes("الحي الحسني"));
});

