import { ImageResponse } from "next/og";
import { getDictionary } from "@/lib/content";
import { defaultLocale, isLocale } from "@/lib/i18n";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Params = { params: Promise<{ locale: string }> };

const read = async (params: Params["params"]) => {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : defaultLocale;
  return { l, dict: await getDictionary(l) };
};

/* Share card text, matching the "temps" hero. */
const CARTE = {
  fr: { surtitre: "AUTOMATISATION · AGENTS IA · INTÉGRATIONS", haut: "Vos heures filent.", bas: "Je les fais remonter." },
  en: { surtitre: "AUTOMATION · AI AGENTS · INTEGRATIONS", haut: "Your hours slip away.", bas: "I bring them back." },
} as const;

/* Static hourglass (same geometry as the hero, sand mid-way and green). */
const VERRE = "M32.0,26.0 L32.0,30.5 L32.1,34.9 L32.3,39.4 L32.6,43.9 L32.9,48.3 L33.3,52.8 L33.8,57.3 L34.3,61.7 L35.0,66.2 L35.7,70.7 L36.5,75.1 L37.4,79.6 L38.4,84.1 L39.5,88.5 L40.7,93.0 L42.0,97.5 L43.4,101.9 L45.0,106.4 L46.7,110.9 L48.5,115.3 L50.5,119.8 L52.7,124.3 L55.2,128.7 L57.9,133.2 L61.0,137.7 L64.5,142.1 L68.6,146.6 L73.5,151.1 L80.2,155.5 L96.8,160.0 L80.2,164.5 L73.5,168.9 L68.6,173.4 L64.5,177.9 L61.0,182.3 L57.9,186.8 L55.2,191.3 L52.7,195.7 L50.5,200.2 L48.5,204.7 L46.7,209.1 L45.0,213.6 L43.4,218.1 L42.0,222.5 L40.7,227.0 L39.5,231.5 L38.4,235.9 L37.4,240.4 L36.5,244.9 L35.7,249.3 L35.0,253.8 L34.3,258.3 L33.8,262.7 L33.3,267.2 L32.9,271.7 L32.6,276.1 L32.3,280.6 L32.1,285.1 L32.0,289.5 L32.0,294.0 L168.0,294.0 L168.0,289.5 L167.9,285.1 L167.7,280.6 L167.4,276.1 L167.1,271.7 L166.7,267.2 L166.2,262.7 L165.7,258.3 L165.0,253.8 L164.3,249.3 L163.5,244.9 L162.6,240.4 L161.6,235.9 L160.5,231.5 L159.3,227.0 L158.0,222.5 L156.6,218.1 L155.0,213.6 L153.3,209.1 L151.5,204.7 L149.5,200.2 L147.3,195.7 L144.8,191.3 L142.1,186.8 L139.0,182.3 L135.5,177.9 L131.4,173.4 L126.5,168.9 L119.8,164.5 L103.2,160.0 L119.8,155.5 L126.5,151.1 L131.4,146.6 L135.5,142.1 L139.0,137.7 L142.1,133.2 L144.8,128.7 L147.3,124.3 L149.5,119.8 L151.5,115.3 L153.3,110.9 L155.0,106.4 L156.6,101.9 L158.0,97.5 L159.3,93.0 L160.5,88.5 L161.6,84.1 L162.6,79.6 L163.5,75.1 L164.3,70.7 L165.0,66.2 L165.7,61.7 L166.2,57.3 L166.7,52.8 L167.1,48.3 L167.4,43.9 L167.7,39.4 L167.9,34.9 L168.0,30.5 L168.0,26.0 Z";
const SABLE_HAUT = "M49.4,117.4 L55.7,117.4 L62.1,117.4 L68.4,117.4 L74.7,118.0 L81.0,118.5 L87.4,119.1 L93.7,119.6 L100.0,120.2 L106.3,119.6 L112.6,119.1 L119.0,118.5 L125.3,118.0 L131.6,117.4 L137.9,117.4 L144.3,117.4 L150.6,117.4 L150.6,117.4 L148.9,121.0 L147.1,124.5 L145.2,128.1 L143.1,131.6 L140.8,135.2 L138.3,138.7 L135.4,142.3 L132.2,145.8 L128.5,149.3 L124.0,152.9 L118.0,156.4 L103.2,160.0 L96.8,160.0 L82.0,156.4 L76.0,152.9 L71.5,149.3 L67.8,145.8 L64.6,142.3 L61.7,138.7 L59.2,135.2 L56.9,131.6 L54.8,128.1 L52.9,124.5 L51.1,121.0 L49.4,117.4 Z";
const SABLE_BAS = "M168.0,294.0 L168.0,291.6 L168.0,289.2 L167.9,286.8 L167.8,284.4 L167.7,282.0 L167.6,279.6 L167.5,277.2 L167.3,274.8 L167.2,272.4 L167.0,270.0 L166.7,267.6 L166.5,265.2 L166.2,262.8 L165.9,260.4 L165.6,258.0 L165.3,255.6 L164.9,253.2 L164.5,250.8 L164.1,248.4 L163.7,246.0 L163.7,246.0 L155.7,241.3 L147.8,237.3 L139.8,233.8 L131.8,231.0 L123.9,228.8 L115.9,227.3 L108.0,226.3 L100.0,226.0 L92.0,226.3 L84.1,227.3 L76.1,228.8 L68.2,231.0 L60.2,233.8 L52.2,237.3 L44.3,241.3 L36.3,246.0 L36.3,246.0 L35.9,248.4 L35.5,250.8 L35.1,253.2 L34.7,255.6 L34.4,258.0 L34.1,260.4 L33.8,262.8 L33.5,265.2 L33.3,267.6 L33.0,270.0 L32.8,272.4 L32.7,274.8 L32.5,277.2 L32.4,279.6 L32.3,282.0 L32.2,284.4 L32.1,286.8 L32.0,289.2 L32.0,291.6 L32.0,294.0 Z";

/** Only here to make `alt` follow the locale. */
export async function generateImageMetadata({ params }: Params) {
  const { dict } = await read(params);
  return [{ id: "card", alt: dict.meta.ogAlt, size, contentType }];
}

export default async function OpengraphImage({ params }: Params) {
  const { l } = await read(params);
  const t = CARTE[l as keyof typeof CARTE] ?? CARTE.fr;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 90px",
          backgroundColor: "#ffffff",
          backgroundImage: "radial-gradient(560px 420px at 82% 50%, rgba(23,164,93,0.10), transparent 70%)",
          color: "#07070a",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 30, fontWeight: 600, letterSpacing: 10 }}>HEPHERA</span>
          <span style={{ marginTop: 56, fontSize: 21, letterSpacing: 5, color: "#0f854b" }}>{t.surtitre}</span>
          <span style={{ marginTop: 18, fontSize: 70, fontWeight: 700, letterSpacing: -2, lineHeight: 1.1 }}>{t.haut}</span>
          <span style={{ fontSize: 70, fontWeight: 700, letterSpacing: -2, lineHeight: 1.1, color: "#17a45d" }}>{t.bas}</span>
          <span style={{ marginTop: 40, fontSize: 24, color: "#78716c" }}>hephera.com</span>
        </div>
        <svg width="230" height="368" viewBox="0 0 200 320">
          <rect x="22" y="12" width="156" height="12" rx="4" fill="#e7e5e4" />
          <rect x="22" y="296" width="156" height="12" rx="4" fill="#e7e5e4" />
          <path d={VERRE} fill="#fafaf9" />
          <path d={SABLE_HAUT} fill="#17a45d" />
          <path d={SABLE_BAS} fill="#0f854b" />
          <rect x="98.8" y="160" width="2.4" height="66.0" fill="#3fc37b" />
          <path d={VERRE} fill="none" stroke="#a8a29e" strokeWidth="1.4" />
          <path d="M48,40 Q42,90 80,140" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  );
}
