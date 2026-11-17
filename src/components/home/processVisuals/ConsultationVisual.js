"use client";

import { RegistryImage } from "@/components/shared/RegistryImage";
import { processShowcase } from "@/data/processShowcase";
import { pick } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useElapsed } from "./timeline";

const DURATION = 8500;
const MESSAGE_AT = [400, 3700, 5300];
const PHOTOS_AT = 1100;
const TYPING = [2300, 3700];

/** Step 1: a WhatsApp-style enquiry with photos of the room. */
export function ConsultationVisual({ playing, locale }) {
  const data = processShowcase.consultation;
  const t = useElapsed(playing, DURATION);

  return (
    <div className="pv-chat">
      <div className="pv-chatHead" aria-hidden="true">
        <span className="pv-chatLogo">NM</span>
        <span>
          <b>{pick(data.chatName, locale)}</b>
          <small>{pick(data.status, locale)}</small>
        </span>
      </div>

      <div className="pv-chatBody">
        {data.messages.map((message, i) => (
          <div
            key={message.text.en}
            className={cn("pv-msg", message.from === "client" ? "pv-msgOut" : "pv-msgIn", t >= MESSAGE_AT[i] && "pv-on")}
          >
            {message.withPhotos ? (
              <div className="pv-msgPhotos">
                {data.photos.map((key) => (
                  <div key={key} className={cn("pv-msgPhoto", t >= PHOTOS_AT && "pv-on")}>
                    {/* real photos with alt text: they stay readable for search engines and screen readers */}
                    <RegistryImage imageKey={key} locale={locale} fill sizes="160px" className="object-cover" />
                  </div>
                ))}
              </div>
            ) : null}
            <p aria-hidden="true">{pick(message.text, locale)}</p>
            <span className="pv-msgTicks" aria-hidden="true">✓✓</span>
          </div>
        ))}

        <div className={cn("pv-msg", "pv-msgIn", "pv-typing", t >= TYPING[0] && t < TYPING[1] && "pv-on")} aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{pick(data.typing, locale)}</span>
        </div>
      </div>
    </div>
  );
}

ConsultationVisual.duration = DURATION;
