import { currentLanguage } from "../i18n.js";

/**
 * Notices a language's pages carry about markets where DingPOS must not be
 * used as a till. Written per language like the guides, not translated from
 * en, so they live here instead of translation.json.
 *
 * de: DingPOS has no certified TSE, so § 146a Abs. 1 Satz 5 AO forbids
 * advertising it in Germany; the app is off the German App Store (owner
 * 2026-10-26) and the de pages announce de-AT and de-CH only. Austria's RKSV
 * requires a signature device DingPOS does not have either.
 * docs/specs/seo-aeo.md §多語系 URL.
 */
const MARKET_NOTICES = {
  de: {
    short: "Nicht im deutschen App Store erhältlich: DingPOS hat keine TSE.",
    title: "Hinweis für Deutschland und Österreich",
    text: "DingPOS ist im deutschen App Store nicht erhältlich. Die App hat keine zertifizierte technische Sicherheitseinrichtung (TSE) und erfüllt die Anforderungen der KassenSichV (§ 146a AO) nicht; in Deutschland dürfen Sie damit keine Verkäufe aufzeichnen. Auch die Anforderungen der österreichischen Registrierkassensicherheitsverordnung (RKSV) erfüllt DingPOS nicht: Unterliegt Ihr Betrieb der Registrierkassenpflicht, erfassen Sie Ihre Umsätze nicht mit DingPOS.",
  },
};

/** This page's notice, or null when its language has none. */
export const marketNotice = MARKET_NOTICES[currentLanguage] ?? null;
