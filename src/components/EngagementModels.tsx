import { engagementModels } from "@/data/engagement";

export default function EngagementModels() {
  return (
    <section
      id="engagement"
      className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-14 lg:py-18 border-b border-border-light"
    >
      {/* Section Header */}
      <div data-reveal className="max-w-2xl mb-10 lg:mb-12">
        <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent font-medium block mb-2">
          11 // ENGAGEMENT OPTIONS
        </span>
        <h2 className="font-display text-3xl sm:text-4xl text-foreground font-normal">
          Ways to Work Together.
        </h2>
      </div>

      {/* 3 Collaboration Cards Grid (2+1 Balanced on Tablet, 3-Across on Desktop) */}
      <div
        data-reveal-stagger
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      >
        {engagementModels.map((model, index) => {
          const isThirdCard = index === engagementModels.length - 1;

          return (
            <article
              key={model.id}
              className={`p-5 lg:p-6 rounded-2xl flex flex-col transition-all duration-300 ${
                isThirdCard ? "md:col-span-2 lg:col-span-1" : ""
              } ${
                model.isPopular
                  ? "border-2 border-accent/60 bg-surface-container/40 shadow-[0_14px_36px_rgba(66,99,216,0.1)]"
                  : "border border-border-light bg-background hover:border-foreground/30 hover:shadow-[0_12px_32px_rgba(23,23,23,0.06)]"
              }`}
            >
              {/* Card Header Bar */}
              <div className="flex items-center justify-between gap-3 pb-3.5 mb-3.5 border-b border-border-subtle">
                <span className="font-mono text-xs uppercase text-accent font-semibold tracking-[0.08em] whitespace-nowrap shrink-0">
                  {model.modelNumber}
                </span>
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.08em] px-3 py-0.5 rounded-full whitespace-nowrap shrink-0 ${
                    model.isPopular
                      ? "bg-accent text-background font-medium"
                      : "text-text-muted border border-border-subtle"
                  }`}
                >
                  {model.badge}
                </span>
              </div>

              {/* Title & Brief Description */}
              <h3 className="font-display text-2xl text-foreground font-normal mb-2">
                {model.title}
              </h3>
              <p className="font-sans text-sm text-text-subtle leading-relaxed">
                {model.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
