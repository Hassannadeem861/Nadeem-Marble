"use client";

import Image from "next/image";
import { getImage } from "@/data/images";
import { processShowcase } from "@/data/processShowcase";
import { pick } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useElapsed } from "./timeline";

const DURATION = 8500;
const TILES = 20;
const GROUT_AT = 700;
const EDGE_AT = 2900;
const SHINE_AT = 3600;
const CHECK_AT = [2700, 3300, 4600, 5400];

/** Step 5: joints are grouted, edges finished, the floor cleaned and the handover checklist ticked. */
export function FinishingVisual({ playing, locale }) {
  const data = processShowcase.finishing;
  const t = useElapsed(playing, DURATION);
  const texture = getImage(data.tileImage).src;
  const done = t >= CHECK_AT[CHECK_AT.length - 1];

  return (
    <div className="pv-finish" aria-hidden="true">
      <div className={cn("pv-finishFloor", t >= GROUT_AT && "pv-grouted", t >= EDGE_AT && "pv-edged")}>
        {Array.from({ length: TILES }, (_, i) => (
          <span key={i} className="pv-finishTile">
            <Image src={texture} alt="" fill sizes="120px" className="object-cover" style={{ objectPosition: `${(i * 41) % 100}% ${(i * 29) % 100}%` }} />
          </span>
        ))}
        <span className={cn("pv-float", t >= GROUT_AT && t < EDGE_AT && "pv-on")} />
        <span className={cn("pv-shine", t >= SHINE_AT && "pv-on")} />
      </div>

      <div className={cn("pv-checklist", done && "pv-done")}>
        <b>{pick(data.title, locale)}</b>
        <ul>
          {data.checks.map((check, i) => (
            <li key={check.en} className={cn(t >= CHECK_AT[i] && "pv-on")}>
              <span>✓</span>
              {pick(check, locale)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

FinishingVisual.duration = DURATION;
