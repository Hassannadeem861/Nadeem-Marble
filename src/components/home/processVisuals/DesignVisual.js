"use client";

import Image from "next/image";
import { materialSwatches } from "@/data/company";
import { getImage } from "@/data/images";
import { processShowcase } from "@/data/processShowcase";
import { pick } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useElapsed } from "./timeline";

const DURATION = 9000;
const COLS = 6;
const ROWS = 5;
const TILES = Array.from({ length: COLS * ROWS }, (_, i) => ({ i, row: Math.floor(i / COLS), col: i % COLS }));
const PATTERN_AT = 2600;
const VIEW_3D_AT = 4200;
const SWATCH_FROM = 5600;
const SWATCH_EVERY = 900;
// one shared `sizes` value so tiles and swatch chips reuse the same downloaded file
const TEXTURE_SIZES = "120px";

function Texture({ imageKey, className, style }) {
  return <Image src={getImage(imageKey).src} alt="" fill sizes={TEXTURE_SIZES} className={className} style={style} />;
}

/** Step 3: tiles are laid out in 2D, the pattern changes, the floor turns to 3D and materials are compared. */
export function DesignVisual({ playing, locale }) {
  const data = processShowcase.design;
  const t = useElapsed(playing, DURATION);
  const swatches = materialSwatches.filter((m) => m.image !== data.accentImage).slice(0, data.swatchCount);
  const picked = t < SWATCH_FROM ? 0 : Math.min(swatches.length - 1, 1 + Math.floor((t - SWATCH_FROM) / SWATCH_EVERY));
  const chequer = t >= PATTERN_AT;
  const in3d = t >= VIEW_3D_AT;
  const light = swatches[picked].image;

  return (
    <div className="pv-design" aria-hidden="true">
      <div className="pv-designBar">
        <span className="pv-segment">
          {data.views.map((view, i) => (
            <span key={view} lang="en" className={cn((i === 1) === in3d && "pv-on")}>
              {view}
            </span>
          ))}
        </span>
        <span className="pv-patternPill">
          {pick(data.patternLabel, locale)}: <b>{pick(data.patterns[chequer ? 1 : 0], locale)}</b>
        </span>
      </div>

      <div className={cn("pv-floor", in3d && "pv-floor3d")}>
        {TILES.map(({ i, row, col }) => {
          const dark = chequer && (row + col) % 2 === 1;
          const key = dark ? data.accentImage : light;
          return (
            <span key={i} className={cn("pv-tile", t >= 300 + i * 45 && "pv-on")}>
              {/* remounts on change so each tile fades to the new material, one after another */}
              <Texture
                key={key}
                imageKey={key}
                className={cn("object-cover", "pv-tileTexture")}
                style={{ objectPosition: `${(col * 23) % 100}% ${(row * 31) % 100}%`, animationDelay: `${(row + col) * 40}ms` }}
              />
            </span>
          );
        })}
      </div>

      <div className="pv-swatches">
        {swatches.map((swatch, i) => (
          <span key={swatch.image} className={cn("pv-swatch", i === picked && "pv-on")}>
            <span className="pv-swatchChip">
              <Texture imageKey={swatch.image} className="object-cover" />
            </span>
            <span className="pv-swatchName">{pick(swatch.name, locale)}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

DesignVisual.duration = DURATION;
