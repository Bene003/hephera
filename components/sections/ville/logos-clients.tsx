/* eslint-disable @next/next/no-img-element */

/**
 * The clients' logos, in an arc over the guide's head on the city's first frame.
 *
 * Placed in the frame of the video, not the window: the first frame covers the
 * scene (16:9 on a computer, 9:16 on a phone), so a point of the image sits at
 * 50% + (x - 0.5) × the displayed width, and the displayed width is the larger of
 * the window's width and its height × the image's ratio. The head is at 68% of
 * the width on the computer frame (a phone simply centres the row: it needs the
 * whole width), and the head starts at 24% of the
 * height on both; the arc sits on the wall just above it.
 *
 * Rendered inside the title block of the journey engine (absolute, 18% from the
 * top, faded and lifted as the visitor scrolls), so the logos leave with the title.
 * Every logo is shown white, so a light logo, a dark one and a coloured one read
 * as one family on the grey wall.
 */
/** `gris`: a detailed colour logo, shown in grey instead of as a flat silhouette. */
export type LogoClient = { nom: string; src: string; largeur: number; gris?: boolean };

export const LOGOS_CLIENTS: LogoClient[] = [
  { nom: "LCN", src: "/clients/lcn.svg", largeur: 80 },
  { nom: "Superflux", src: "/clients/superflux.webp", largeur: 52 },
  { nom: "361 Studios", src: "/clients/361-studios.webp", largeur: 104 },
  { nom: "DeezShop", src: "/clients/deezshop.svg", largeur: 128 },
  { nom: "Dany Game Collection", src: "/clients/dany-game-collection.webp", largeur: 84, gris: true },
  { nom: "Pop’nDance", src: "/clients/popndance.svg", largeur: 200 },
];

export function LogosClients({ libelle }: { libelle: string }) {
  const n = LOGOS_CLIENTS.length;
  return (
    <div
      className="logos-clients pointer-events-none absolute w-max -translate-x-1/2 -translate-y-1/2"
      role="group"
      aria-label={libelle}
    >
      <p className="mb-3 text-center text-[0.62rem] font-medium tracking-[0.24em] text-white/85 uppercase [text-shadow:0_1px_10px_rgba(0,0,0,0.35)] md:mb-4 md:text-[0.68rem]">
        {libelle}
      </p>
      <ul className="flex items-end justify-center gap-2 md:gap-5">
        {LOGOS_CLIENTS.map((l, i) => {
          // An arc: the middle logos higher than the ends.
          const ecart = (i - (n - 1) / 2) / ((n - 1) / 2 || 1);
          return (
            <li
              key={l.nom}
              className="logos-clients-puce flex h-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-ink-950/35 px-3 shadow-[0_10px_30px_rgba(0,0,0,0.25)] backdrop-blur-md md:h-[4.5rem] md:px-6"
              style={{ transform: `translateY(${(ecart * ecart * 14).toFixed(1)}px)`, animationDelay: `${300 + i * 110}ms` }}
            >
              <img
                src={l.src}
                alt={l.nom}
                className="h-auto max-w-none shrink-0 object-contain brightness-0 invert"
                style={{ width: `calc(${l.largeur}px * var(--logos-k))`, maxHeight: "calc(40px * var(--logos-k))" }}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
