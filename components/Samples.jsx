"use client";
import { useEffect, useRef, useState } from "react";
import { Section, Heading, Sub } from "./ui";
import { samples, sampleTabs, typeLabel } from "@/data/content";

export default function Samples() {
  const [filter, setFilter] = useState("all");
  const [seen, setSeen] = useState(false);
  const box = useRef(null);
  const shown = samples.filter((s) => filter === "all" || s.type === filter);
  const count = (key) => (key === "all" ? samples.length : samples.filter((s) => s.type === key).length);

  // Cards animate in once the grid scrolls into view, and again each time the filter changes.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Section id="samples" noPrint>
      <Heading>Some of what I’ve made</Heading>
      <Sub>A look at the websites, posters and interface designs I create. Use the filters to browse by type.</Sub>

      {/* filters: wrap on phones, so nothing is hidden off-screen */}
      <div className="mb-8 flex flex-wrap gap-2 sm:gap-2.5" role="group" aria-label="Filter samples">
        {sampleTabs.map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
            className="group/f flex cursor-pointer items-center gap-2 rounded-full border-2 border-line py-1.5 pl-4 pr-2 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 hover:border-brand active:scale-95 aria-pressed:border-transparent aria-pressed:bg-grad aria-pressed:text-black sm:py-2 sm:pl-5 sm:text-base"
          >
            {label}
            <span className="grid min-w-6 place-items-center rounded-full bg-soft px-1.5 py-0.5 text-xs font-bold text-mute group-aria-pressed/f:bg-black group-aria-pressed/f:text-white">{count(key)}</span>
          </button>
        ))}
      </div>

      <div ref={box} key={filter} className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {shown.map((s, i) => (
          <article
            key={s.title}
            style={{ animationDelay: `${i * 80}ms` }}
            className={`group/c relative ${seen ? "animate-pop" : "opacity-0"} motion-reduce:animate-none motion-reduce:opacity-100`}
          >
            <div className={`relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl border transition duration-300 group-hover/c:-translate-y-1.5 group-hover/c:border-brand group-hover/c:shadow-[0_24px_48px_-20px_rgba(0,200,83,.65)] ${s.dark ? "border-[#1d2a21] bg-black" : "border-line bg-soft"}`}>
              {/* number */}
              <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-black/60 px-2.5 py-0.5 font-display text-xs font-extrabold text-white/80">{String(i + 1).padStart(2, "0")}</span>

              {/* Screenshot: shows whole, with a little space around it. On hover it zooms in to fill the card. */}
              {s.image ? (
                <div className="grid size-full place-items-center p-4 sm:p-5">
                  <img
                    src={s.image}
                    alt={`${s.title} preview`}
                    loading="lazy"
                    draggable="false"
                    className="h-auto max-h-full w-full rounded-xl object-contain shadow-[0_14px_30px_-12px_rgba(0,0,0,.6)] transition duration-500 ease-out group-hover/c:scale-[1.3] group-hover/c:rounded-md"
                  />
                </div>
              ) : (
                <p className="px-6 text-center text-sm text-mute">Add an <code>image</code> for this sample in data/content.js</p>
              )}

              {/* On touch screens there is no hover, so a small arrow is always visible. The label shows on hover. */}
              <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-grad p-1.5 text-[13px] font-bold text-black shadow-[0_10px_24px_-10px_rgba(0,200,83,.9)] transition duration-300">
                <span className="hidden overflow-hidden whitespace-nowrap md:block md:max-w-0 md:opacity-0 md:transition-all md:duration-300 md:group-hover/c:max-w-[7rem] md:group-hover/c:pl-2.5 md:group-hover/c:opacity-100">View details</span>
                <svg viewBox="0 0 24 24" className="size-5 rounded-full bg-black p-1 text-white fill-none stroke-current stroke-[2.5] [stroke-linecap:round] [stroke-linejoin:round] transition duration-300 group-hover/c:rotate-45" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
              </span>
              <i aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-0 bg-grad transition-all duration-500 group-hover/c:w-full" />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <h3 className="font-display text-lg font-extrabold leading-tight sm:text-xl">{s.title}</h3>
              <span className="whitespace-nowrap rounded-full border border-line px-3 py-0.5 text-[13px] text-mute transition group-hover/c:border-brand group-hover/c:text-deep">{typeLabel[s.type]}</span>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}