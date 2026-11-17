"use client";

import { processShowcase } from "@/data/processShowcase";
import { pick } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { countUp, progress, useElapsed } from "./timeline";

const DURATION = 8000;
// room drawn at 24px per foot, top-left corner at (112, 96) on the 560 x 460 stage
const SCALE = 24;
const X0 = 112;
const Y0 = 96;

/** Step 2: the room is drawn, measured with a tape and its floor area worked out. */
export function MeasurementVisual({ playing, locale }) {
  const data = processShowcase.measurement;
  const t = useElapsed(playing, DURATION);
  const w = data.widthFt * SCALE;
  const h = data.lengthFt * SCALE;
  const x1 = X0 + w;
  const y1 = Y0 + h;
  const doorFrom = x1 - 68;
  const doorTo = x1 - 18;

  const wallP = progress(t, 300, 1500);
  const tapeP = progress(t, 1900, 1100);
  const sideP = progress(t, 3100, 800);
  const unit = pick(data.unit, locale);

  return (
    <div className="pv-blueprint" aria-hidden="true">
      <svg className="pv-blueprintSvg" viewBox="0 0 560 460">
        {/* walls with a gap for the door */}
        <path
          d={`M${doorFrom} ${y1} H${X0} V${Y0} H${x1} V${y1} H${doorTo}`}
          pathLength="1"
          className="pv-wall"
          style={{ strokeDashoffset: 1 - wallP }}
        />
        <path
          d={`M${doorTo} ${y1} A50 50 0 0 0 ${doorFrom} ${y1 - 50} M${doorFrom} ${y1} V${y1 - 50}`}
          className={cn("pv-door", t >= 1700 && "pv-on")}
        />
        {/* tape measure along the top wall */}
        <rect x={X0 - 30} y={Y0 - 44} width="30" height="30" rx="7" className="pv-tapeCase" />
        <rect x={X0} y={Y0 - 36} width={w * tapeP} height="12" className="pv-tapeStrip" />
        {/* side dimension line */}
        <path
          d={`M${x1 + 30} ${Y0} V${Y0 + h * sideP} M${x1 + 22} ${Y0} H${x1 + 38}`}
          className="pv-dimLine"
        />
        <path d={`M${x1 + 22} ${y1} H${x1 + 38}`} className={cn("pv-dimLine", "pv-fade", sideP === 1 && "pv-on")} />
      </svg>

      <span className={cn("pv-bpLabel", "pv-fade", t >= 1000 && "pv-on")} style={{ left: X0 + w / 2, top: Y0 + h / 2 - 40 }}>
        {pick(data.room, locale)}
      </span>
      <span className={cn("pv-bpDim", "pv-fade", tapeP > 0 && "pv-on")} style={{ left: X0 + w / 2, top: Y0 - 74 }}>
        {countUp(data.widthFt, t, 1900, 1100)} {unit}
      </span>
      <span className={cn("pv-bpDim", "pv-fade", sideP > 0 && "pv-on")} style={{ left: x1 + 64, top: Y0 + h / 2 - 12 }}>
        {countUp(data.lengthFt, t, 3100, 800)} {unit}
      </span>

      <div className={cn("pv-areaCard", t >= 4100 && "pv-on")} style={{ left: X0 + w / 2, top: Y0 + h / 2 }}>
        <small>{pick(data.areaLabel, locale)}</small>
        <b>
          {countUp(data.widthFt * data.lengthFt, t, 4300, 1200)} {pick(data.areaUnit, locale)}
        </b>
        <span lang="en" dir="ltr">
          {data.widthFt} × {data.lengthFt}
        </span>
      </div>

      <span className="pv-bpNote">{pick(data.note, locale)}</span>
    </div>
  );
}

MeasurementVisual.duration = DURATION;
