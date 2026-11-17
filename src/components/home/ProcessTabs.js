"use client";

import { useEffect, useRef, useState } from "react";
import { ConsultationVisual } from "@/components/home/processVisuals/ConsultationVisual";
import { DesignVisual } from "@/components/home/processVisuals/DesignVisual";
import { FinishingVisual } from "@/components/home/processVisuals/FinishingVisual";
import { InstallationVisual } from "@/components/home/processVisuals/InstallationVisual";
import { MeasurementVisual } from "@/components/home/processVisuals/MeasurementVisual";
import "@/components/home/processVisuals/processVisuals.css";
import { useReducedMotion } from "@/components/home/processVisuals/timeline";
import { cn } from "@/lib/utils";

// One illustration per entry in `processSteps`, in the same order.
const VISUALS = [ConsultationVisual, MeasurementVisual, DesignVisual, InstallationVisual, FinishingVisual];
const STAGE_WIDTH = 560; // visuals are drawn on a 560 x 460 stage and scaled to the panel

/**
 * Tab list + animated panel. Tabs open on their own once each illustration has
 * played (only while the section is on screen); clicking a step stops that and
 * keeps its illustration looping. Visitors who prefer reduced motion get still
 * frames and no auto-advance.
 */
export function ProcessTabs({ locale, dir, steps }) {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [inView, setInView] = useState(false);
  const [scale, setScale] = useState(1);
  const reduced = useReducedMotion();
  const rootRef = useRef(null);
  const panelRef = useRef(null);
  const count = Math.min(steps.length, VISUALS.length);
  const duration = VISUALS[active].duration;

  const autoplayOn = autoplay && !reduced;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / STAGE_WIDTH));
    observer.observe(panelRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoplayOn || !inView) return undefined;
    const timer = setTimeout(() => setActive((i) => (i + 1) % count), duration);
    return () => clearTimeout(timer);
  }, [active, autoplayOn, inView, count, duration]);

  const open = (index) => {
    setActive(index);
    setAutoplay(false);
  };

  return (
    <div ref={rootRef} className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-16">
      <ol className="space-y-2 lg:col-span-5">
        {steps.slice(0, count).map((step, index) => {
          const isActive = index === active;
          return (
            <li
              key={step.title}
              className={cn(
                "rounded-xl border-s-2 p-4 transition-colors duration-500 md:p-5",
                isActive ? "border-gold bg-charcoal-soft" : "border-transparent hover:bg-charcoal-soft/50",
              )}
            >
              <h3>
                <button
                  type="button"
                  onClick={() => open(index)}
                  aria-expanded={isActive}
                  aria-controls={`process-step-${index}`}
                  className="flex min-h-11 w-full cursor-pointer items-center gap-4 text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <span
                    lang="en"
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-full border font-display text-lg transition-colors duration-500",
                      isActive ? "border-gold bg-gold text-charcoal" : "border-gold/50 text-gold",
                    )}
                  >
                    {index + 1}
                  </span>
                  <span className={cn("text-xl leading-snug md:text-2xl", isActive ? "text-ivory" : "text-mist")}>{step.title}</span>
                </button>
              </h3>

              {/* closed steps keep their text in the page; only the height animates */}
              <div
                id={`process-step-${index}`}
                className="grid transition-[grid-template-rows] duration-500 ease-out"
                style={{ gridTemplateRows: isActive ? "1fr" : "0fr" }}
              >
                <div className="min-h-0 overflow-hidden">
                  <p className="ps-15 pt-2 leading-relaxed text-mist">{step.text}</p>
                  {isActive && autoplayOn ? (
                    <span aria-hidden="true" className="ms-15 mt-4 block h-0.5 overflow-hidden rounded-full bg-ivory/10">
                      <span
                        key={active}
                        className="pv-progress"
                        style={{ animationDuration: `${duration}ms`, animationPlayState: inView ? "running" : "paused" }}
                      />
                    </span>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="order-first lg:sticky lg:top-[calc(var(--header-height)+2rem)] lg:order-none lg:col-span-7">
        <div
          ref={panelRef}
          className="relative aspect-[560/460] overflow-hidden rounded-2xl bg-charcoal-soft ring-1 ring-gold/20"
        >
          {VISUALS.slice(0, count).map((Visual, index) => {
            const isActive = index === active;
            return (
              <div
                key={steps[index].title}
                className={cn("absolute inset-0 transition-opacity duration-500", isActive ? "opacity-100" : "invisible opacity-0")}
              >
                <div
                  dir={dir}
                  className="absolute top-0 left-0 h-[460px] w-[560px] origin-top-left"
                  style={{ transform: `scale(${scale})` }}
                >
                  <Visual playing={isActive && inView} locale={locale} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
