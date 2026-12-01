import { useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import discoverImg from "@/assets/projects/kinnelon/11.webp";
import designImg from "@/assets/projects/margo/17.webp";
import buildImg from "@/assets/projects/old-tappan/07.webp";
import enjoyImg from "@/assets/projects/kinnelon/01.webp";

type Step = {
  title: string;
  lead: string;
  paragraphs: string[];
  closing?: string[];
  image: string;
  alt: string;
};

const steps: Step[] = [
  {
    title: "Discover & Site Study",
    lead: "We start with the property — and by listening to you.",
    paragraphs: [
      "Before we design, we study the site and learn how you want to live outside. We evaluate the layout, grade, drainage, sunlight, existing architecture and important sightlines while discussing your goals, priorities and ideas for the space.",
      "The result is a design direction grounded in both the property and your lifestyle.",
    ],
    image: discoverImg,
    alt: "Aerial view of a wooded New Jersey property with a finished pool",
  },
  {
    title: "Design & 3D Vision",
    lead: "See the space before we build it.",
    paragraphs: [
      "Your ideas begin to take shape through a detailed 3D concept that brings the entire environment together — pool, patio, elevations, landscape, masonry, lighting and outdoor living features.",
      "This is where we refine proportions, materials and details together, giving you the opportunity to experience the design and make thoughtful decisions before construction begins.",
    ],
    image: designImg,
    alt: "Top-down view of a pool, spa and terraces laid out as one plan",
  },
  {
    title: "Build & Craft",
    lead: "The vision becomes real.",
    paragraphs: [
      "Once the design is approved and the project is ready for construction, our team moves from planning into execution — coordinating the many layers required to build a complete outdoor environment.",
      "From excavation, grading and pool construction to masonry, hardscape, water features, lighting and landscaping, every phase is approached with the finished design in mind.",
      "Because great craftsmanship isn't just about how something looks on day one. It's about how every detail comes together — and how well it performs for years to come.",
    ],
    image: buildImg,
    alt: "Fire-and-water bowl on a stacked-stone pedestal beside the pool",
  },
  {
    title: "Complete & Enjoy",
    lead: "The project ends. Your life outside begins.",
    paragraphs: [
      "As construction comes to completion, we walk through the finished space with you, review its key features and make sure you understand how to care for and enjoy your new environment.",
    ],
    closing: [
      "Then comes the best part:",
      "The renderings become real.",
      "The construction gives way to living.",
      "And a space that once existed only as an idea becomes part of your home.",
    ],
    image: enjoyImg,
    alt: "Pool lounge with a lit fire table at dusk",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export function ProcessSection() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  // The step crossing the middle of the viewport becomes the active one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset["index"]);
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const el of stepRefs.current) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Fill the vertical rail as the reader moves through the steps (no re-render).
  useEffect(() => {
    const list = listRef.current;
    const rail = railRef.current;
    if (!list || !rail) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const center = window.innerHeight / 2;
      const progress = Math.min(1, Math.max(0, (center - rect.top) / rect.height));
      rail.style.transform = `scaleY(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = (index: number) => {
    stepRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="process-section relative isolate overflow-clip bg-navy-deep text-offwhite">
      {/* Soft ambient glow instead of a busy blurred photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-24 -z-10 h-[38rem] w-[38rem] rounded-full bg-sand/[0.07] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 bottom-0 -z-10 h-[32rem] w-[32rem] rounded-full bg-[#2f6f8f]/[0.12] blur-[140px]"
      />

      <div className="mx-auto max-w-[1600px] px-6 py-28 lg:px-12 lg:py-40">
        {/* Intro */}
        <Reveal className="grid gap-10 border-b border-offwhite/10 pb-16 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-24 lg:pb-20">
          <div>
            <p className="eyebrow text-sand">The process</p>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.02] tracking-[-0.02em]">
              From first vision
              <br />
              <span className="text-silver">to first swim.</span>
            </h2>
          </div>
          <div className="max-w-xl space-y-5 text-base leading-relaxed text-silver md:text-lg">
            <p>
              A great outdoor space doesn&apos;t begin with excavation. It begins with understanding
              the property, the people who live there, and the way the space should feel when
              it&apos;s finished.
            </p>
            <p>
              Our process brings design and construction together from the beginning, creating a
              clear path from the first site visit to the moment your outdoor space becomes part of
              everyday life.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-20 xl:gap-28">
          {/* Sticky visual (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] max-h-[calc(100svh-10rem)] w-full overflow-hidden rounded-[2px] bg-navy shadow-[0_50px_120px_-40px_rgba(0,0,0,0.85)]">
                {steps.map((step, i) => (
                  <img
                    key={step.title}
                    src={step.image}
                    alt={i === active ? step.alt : ""}
                    aria-hidden={i !== active}
                    loading="lazy"
                    className={cn(
                      "process-visual absolute inset-0 h-full w-full object-cover",
                      i === active ? "is-active" : i < active ? "is-past" : "is-next",
                    )}
                  />
                ))}
                <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(to_top,rgba(3,13,24,0.88)_0%,rgba(3,13,24,0.15)_45%,rgba(3,13,24,0.35)_100%)]" />

                {/* Segmented progress */}
                <div className="absolute inset-x-6 top-6 z-20 flex gap-2">
                  {steps.map((step, i) => (
                    <button
                      key={step.title}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Go to step ${i + 1}: ${step.title}`}
                      className="group h-6 flex-1 cursor-pointer focus-visible:outline-none"
                    >
                      <span className="relative block h-[2px] w-full overflow-hidden bg-offwhite/25 transition-[height] duration-300 group-hover:h-[3px] group-focus-visible:h-[3px]">
                        <span
                          className={cn(
                            "absolute inset-0 origin-left bg-sand transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                            i <= active ? "scale-x-100" : "scale-x-0",
                          )}
                        />
                      </span>
                    </button>
                  ))}
                </div>

                {/* Caption */}
                <div className="absolute inset-x-8 bottom-8 z-20 flex items-end justify-between gap-6">
                  <div className="relative h-[clamp(5rem,9vw,8.5rem)] w-[clamp(6.5rem,11.5vw,11rem)] shrink-0 overflow-hidden">
                    {steps.map((step, i) => (
                      <span
                        key={step.title}
                        aria-hidden="true"
                        className={cn(
                          "process-number absolute bottom-0 left-0 font-display text-[clamp(5rem,9vw,8.5rem)] leading-none text-offwhite",
                          i === active ? "is-active" : i < active ? "is-past" : "is-next",
                        )}
                      >
                        {pad(i + 1)}
                      </span>
                    ))}
                  </div>
                  <div className="pb-3 text-right">
                    <p className="eyebrow text-sand">
                      Step {pad(active + 1)} / {pad(steps.length)}
                    </p>
                    <p
                      key={active}
                      className="process-caption mt-2 font-display text-2xl text-offwhite"
                    >
                      {steps[active]!.title}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Steps */}
          <ol ref={listRef} className="relative min-w-0 lg:pl-12">
            {/* Rail */}
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 top-0 hidden w-px bg-offwhite/10 lg:block"
            />
            <span
              ref={railRef}
              aria-hidden="true"
              className="absolute bottom-0 left-0 top-0 hidden w-px origin-top scale-y-0 bg-gradient-to-b from-sand via-sand to-sand/40 lg:block"
            />

            {steps.map((step, i) => {
              const isActive = i === active;
              return (
                <li
                  key={step.title}
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  data-index={i}
                  className={cn(
                    "relative py-14 transition-opacity duration-700 first:pt-0 last:pb-0 lg:flex lg:min-h-[68svh] lg:flex-col lg:justify-center lg:py-16 lg:first:pt-16 lg:last:pb-16",
                    isActive ? "lg:opacity-100" : "lg:opacity-30",
                  )}
                >
                  {/* Rail node */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-12 top-1/2 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-500 lg:block",
                      isActive
                        ? "scale-100 border-sand bg-sand ring-[6px] ring-sand/15"
                        : "scale-75 border-offwhite/30 bg-navy-deep",
                    )}
                  />

                  {/* Mobile image */}
                  <Reveal className="mb-8 lg:hidden">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[2px]">
                      <img
                        src={step.image}
                        alt={step.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute bottom-3 left-4 font-display text-6xl leading-none text-offwhite drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                        {pad(i + 1)}
                      </span>
                    </div>
                  </Reveal>

                  <Reveal>
                    <p className="eyebrow flex items-center gap-4 text-sand">
                      <span className="tabular-nums">{pad(i + 1)}</span>
                      <span className="h-px w-8 bg-sand/50" />
                      {step.title}
                    </p>
                    <h3 className="mt-6 max-w-xl font-display text-3xl leading-[1.1] md:text-[2.75rem]">
                      {step.lead}
                    </h3>
                    <div className="mt-7 max-w-xl space-y-5 leading-relaxed text-silver">
                      {step.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    {step.closing && (
                      <div className="mt-10 max-w-xl border-l border-sand/60 pl-6">
                        {step.closing.map((line, lineIndex) => (
                          <p
                            key={line}
                            style={{ transitionDelay: `${lineIndex * 140}ms` }}
                            className={cn(
                              "process-closing font-display text-xl leading-snug md:text-2xl",
                              lineIndex === 0 ? "text-sand" : "text-offwhite",
                              isActive && "is-in",
                            )}
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    )}
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
