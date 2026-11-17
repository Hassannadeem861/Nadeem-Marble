import { ProcessTabs } from "@/components/home/ProcessTabs";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { processSteps } from "@/data/company";
import { getDirection, pick } from "@/lib/i18n";

/**
 * Home page version of the process section: the same five steps as
 * ProcessSteps, shown as tabs with an animated illustration of each stage.
 * Step titles and text are rendered on the server, so they are in the HTML
 * for search engines whichever tab is open.
 */
export function ProcessShowcase({ locale, eyebrow, title, text }) {
  const steps = processSteps.map((step) => ({ title: pick(step.title, locale), text: pick(step.text, locale) }));

  return (
    <section aria-labelledby="process-heading" className="bg-charcoal py-20 text-ivory md:py-28">
      <div className="container-page">
        <SectionHeading id="process-heading" eyebrow={eyebrow} title={title} text={text} onDark />
        <ProcessTabs locale={locale} dir={getDirection(locale)} steps={steps} />
      </div>
    </section>
  );
}
