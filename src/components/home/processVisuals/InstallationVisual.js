"use client";

import Image from "next/image";
import { RegistryImage } from "@/components/shared/RegistryImage";
import { getImage } from "@/data/images";
import { processShowcase } from "@/data/processShowcase";
import { pick } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { progress, useElapsed } from "./timeline";

const DURATION = 9000;
const COLS = 5;
const ROWS = 4;
const TILE = 60;
const GAP = 5;
const TILE_FROM = 1700;
const TILE_EVERY = 170;
const LEVEL_AT = 5300;
const CHECK_AT = [6300, 6800, 7300];
const tileAt = (index) => TILE_FROM + index * TILE_EVERY;

/** Step 4: adhesive is spread, tiles go down one by one with spacers, then level and lines are checked. */
export function InstallationVisual({ playing, locale }) {
  const data = processShowcase.installation;
  const t = useElapsed(playing, DURATION);
  const bedP = progress(t, 200, 1400);
  const levelP = progress(t, LEVEL_AT, 1000);
  // the bubble wobbles while the level slides, then settles in the centre
  const bubble = Math.sin(levelP * 14) * 12 * (1 - levelP);
  const texture = getImage(data.tileImage).src;

  return (
    <div className="pv-install">
      <div className="pv-installFloor" aria-hidden="true">
        <span className="pv-bed" style={{ clipPath: `inset(0 ${100 - bedP * 100}% 0 0)` }} />
        <span className={cn("pv-trowel", bedP > 0 && bedP < 1 && "pv-on")} style={{ left: `${bedP * 100}%` }} />

        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span
            key={i}
            className={cn("pv-laidTile", t >= tileAt(i) && "pv-on")}
            style={{ left: (i % COLS) * (TILE + GAP), top: Math.floor(i / COLS) * (TILE + GAP) }}
          >
            <Image
              src={texture}
              alt=""
              fill
              sizes="120px"
              className="object-cover"
              style={{ objectPosition: `${(i * 37) % 100}% ${(i * 53) % 100}%` }}
            />
          </span>
        ))}

        {/* spacers appear once the tile below-right of the joint is down */}
        {Array.from({ length: (COLS - 1) * (ROWS - 1) }, (_, i) => {
          const row = Math.floor(i / (COLS - 1));
          const col = i % (COLS - 1);
          return (
            <span
              key={i}
              className={cn("pv-spacer", t >= tileAt((row + 1) * COLS + col + 1) && "pv-on")}
              style={{ left: (col + 1) * (TILE + GAP) - GAP / 2, top: (row + 1) * (TILE + GAP) - GAP / 2 }}
            />
          );
        })}

        <span className={cn("pv-stringLine", t >= CHECK_AT[1] && "pv-on")} style={{ top: 2 * (TILE + GAP) - GAP / 2 }} />

        <span className={cn("pv-level", t >= LEVEL_AT && "pv-on")} style={{ transform: `translateX(${levelP * 80}px)` }}>
          <span className="pv-vial">
            <i style={{ transform: `translateX(${bubble}px)` }} />
          </span>
        </span>
      </div>

      <div className={cn("pv-photoCard", t >= 300 && "pv-on")}>
        <RegistryImage imageKey={data.photo} locale={locale} fill sizes="200px" className="object-cover" />
      </div>

      <ul className="pv-checks" aria-hidden="true">
        {data.checks.map((check, i) => (
          <li key={check.en} className={cn(t >= CHECK_AT[i] && "pv-on")}>
            <span>✓</span>
            {pick(check, locale)}
          </li>
        ))}
      </ul>
    </div>
  );
}

InstallationVisual.duration = DURATION;
