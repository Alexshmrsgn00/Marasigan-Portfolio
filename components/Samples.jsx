"use client";
import { useEffect, useRef, useState } from "react";
import { Section, Heading, Sub } from "./ui";
import { samples, sampleTabs, typeLabel } from "@/data/content";

// "All" shows only the first few samples. Picking a category shows every sample of that type.
const ALL_LIMIT = 6;

// Posters and videos open in a pop-up. Websites open their link in a new tab (no pop-up for websites).
const viewable = (s) => s.type === "poster" || s.type === "video";
const opensPopup = (s) => viewable(s);

// same look for every picture in a card
const mediaClass = "h-auto max-h-full w-full rounded-xl object-contain shadow-[0_14px_30px_-12px_rgba(0,0,0,.6)] transition duration-500 ease-out group-hover/c:scale-[1.3] group-hover/c:rounded-md";

const ico = "fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]";

function Lightbox({ item, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => { closeRef.current?.focus(); }, []);

  const isVideo = item.type === "video";
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-[100] grid place-items-center bg-black/85 p-4 backdrop-blur-md animate-rise motion-reduce:animate-none sm:p-8"
    >
      <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-5xl">
        {/* the picture or the video */}
        <div className="overflow-hidden rounded-2xl border border-[#1d2a21] bg-black shadow-[0_30px_80px_-20px_rgba(0,200,83,.5)]">
          {isVideo && item.video && (
            <video key={item.video} src={item.video} poster={item.image} controls autoPlay playsInline className="max-h-[78vh] w-full bg-black" />
          )}
          {isVideo && !item.video && item.embed && (
            <iframe key={item.embed} src={item.embed} title={item.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="aspect-video w-full bg-black" />
          )}
          {(!isVideo || (!item.video && !item.embed)) && (
            <img src={item.image} alt={item.title} className="mx-auto max-h-[78vh] w-auto max-w-full object-contain" />
          )}
        </div>

        {/* title */}
        <h3 className="mt-4 font-display text-lg font-extrabold leading-tight text-white sm:text-xl">{item.title}</h3>

        {/* close */}
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="absolute -top-3 right-0 grid size-11 -translate-y-full place-items-center rounded-full border-2 border-white/25 bg-black text-white transition duration-200 hover:rotate-90 hover:border-transparent hover:bg-grad hover:text-black active:scale-90 sm:-right-3 sm:-top-3 sm:translate-y-0">
          <svg viewBox="0 0 24 24" className={`size-5 ${ico}`} aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>

      </div>
    </div>
  );
}

export default function Samples() {
  const [filter, setFilter] = useState("all");
  const [seen, setSeen] = useState(false);
  const [open, setOpen] = useState(null); // title of the poster or video in the pop-up
  const box = useRef(null);
  const shown = filter === "all" ? samples.slice(0, ALL_LIMIT) : samples.filter((s) => s.type === filter);
  const hidden = filter === "all" ? Math.max(0, samples.length - ALL_LIMIT) : 0;
  const current = open ? shown.find((x) => x.title === open) : null;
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

  // Pop-up: Esc closes it, and the page behind does not scroll.
  useEffect(() => {
    if (!current) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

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

              {/* Websites, posters and videos all use the same framing: shown whole with a little space around.
                  On hover the picture zooms in to fill the card. */}
              {s.image || s.video ? (
                <div className="grid size-full place-items-center p-4 sm:p-5">
                  {s.image ? (
                    <img
                      src={s.image}
                      alt={`${s.title} preview`}
                      loading="lazy"
                      draggable="false"
                      onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                      className={mediaClass}
                    />
                  ) : (
                    /* no thumbnail given: use a frame from the video itself */
                    <video src={`${s.video}#t=1`} muted playsInline preload="metadata" aria-hidden="true" className={`pointer-events-none ${mediaClass}`} />
                  )}
                </div>
              ) : (
                <p className="px-6 text-center text-sm text-mute">Add an <code>image</code> for this sample in data/content.js</p>
              )}

              {/* play button on videos */}
              {s.type === "video" && (s.image || s.video || s.embed) && (
                <span aria-hidden="true" className="absolute left-1/2 top-1/2 z-10 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-grad text-black shadow-[0_14px_30px_-8px_rgba(0,200,83,.9)] transition duration-300 group-hover/c:scale-110">
                  <svg viewBox="0 0 24 24" className="ml-0.5 size-7 fill-current" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                </span>
              )}

              {/* Hover label on every card. On touch screens there is no hover, so the round button is always visible. */}
              <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-grad p-1.5 text-[13px] font-bold text-black shadow-[0_10px_24px_-10px_rgba(0,200,83,.9)] transition duration-300">
                <span className="hidden overflow-hidden whitespace-nowrap md:block md:max-w-0 md:opacity-0 md:transition-all md:duration-300 md:group-hover/c:max-w-[7rem] md:group-hover/c:pl-2.5 md:group-hover/c:opacity-100">
                  {s.type === "video" ? "Watch" : s.type === "poster" ? "View" : "View site"}
                </span>
                {!viewable(s) ? (
                  <svg viewBox="0 0 24 24" className={`size-5 rounded-full bg-black p-1 text-white stroke-[2.5] transition duration-300 group-hover/c:rotate-45 ${ico}`} aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" className={`size-5 rounded-full bg-black p-1 text-white stroke-[2.5] transition duration-300 group-hover/c:scale-110 ${ico}`} aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg>
                )}
              </span>
              <i aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-0 bg-grad transition-all duration-500 group-hover/c:w-full" />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <h3 className="line-clamp-2 font-display text-lg font-extrabold leading-tight sm:text-xl">
                {s.url ? (
                  // The link covers the whole card, so clicking the picture opens it too.
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.title} (opens in a new tab)`} className="outline-none after:absolute after:inset-0 after:z-20 after:rounded-3xl focus-visible:underline">
                    {s.title}
                  </a>
                ) : s.title}
              </h3>
              <span className="whitespace-nowrap rounded-full border border-line px-3 py-0.5 text-[13px] text-mute transition group-hover/c:border-brand group-hover/c:text-deep">{typeLabel[s.type]}</span>
            </div>
            {/* Whole card opens the pop-up (posters and videos only) */}
            {opensPopup(s) && (s.image || s.video || s.embed) && (
              <button type="button" onClick={() => setOpen(s.title)} aria-label={`${s.type === "video" ? "Watch" : "View"} ${s.title}`} className="absolute inset-0 z-20 cursor-pointer rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-brand" />
            )}
          </article>
        ))}
      </div>

      {current && <Lightbox item={current} onClose={() => setOpen(null)} />}

      {/* tells visitors there is more behind the filters */}
      {hidden > 0 && (
        <p className="mt-8 text-center text-mute">
          Showing {ALL_LIMIT} of {samples.length}. Choose a category above to see everything in it.
        </p>
      )}
    </Section>
  );
}