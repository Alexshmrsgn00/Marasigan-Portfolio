"use client";
import { useEffect, useRef, useState } from "react";
import { Section, Heading } from "./ui";
import PrintButton from "./PrintButton";
import Tools from "./Tools";
import { jobs } from "@/data/content";

// Fires once, when the element scrolls into view.
function useSeen(margin = "0px 0px -12% 0px") {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: margin, threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [seen, margin]);
  return [ref, seen];
}

// Hidden until seen, then it rises in. Visible straight away for reduced motion and print.
const reveal = "data-[in=false]:opacity-0 data-[in=true]:animate-rise motion-reduce:data-[in=false]:opacity-100 motion-reduce:data-[in=true]:animate-none print:opacity-100";

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, seen] = useSeen();
  return (
    <div ref={ref} data-in={seen} style={seen ? { animationDelay: `${delay}ms` } : undefined} className={`${reveal} ${className}`}>
      {children}
    </div>
  );
}

const briefcase = "M3 8h18v12H3zM8 8V5h8v3";
const cap = "M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5";

function Item({ job }) {
  const [ref, seen] = useSeen("0px 0px -18% 0px");
  const isNow = /present/i.test(job.when);
  const isEdu = job.kind === "education" || /^(BS|B\.S|Bachelor)/i.test(job.role);

  return (
    <li ref={ref} data-in={seen} className={`group/item relative pb-8 last:pb-0 ${reveal}`}>
      {/* the dot lights up when this step scrolls into view */}
      <span className="absolute -left-[49px] top-5 grid size-9 place-items-center rounded-full border-2 border-line bg-bg text-mute transition duration-500 group-data-[in=true]/item:border-transparent group-data-[in=true]/item:bg-grad group-data-[in=true]/item:text-black print:border-transparent print:bg-grad print:text-black">
        {isNow && <i className="absolute inset-0 animate-ping-green rounded-full motion-reduce:animate-none" aria-hidden="true" />}
        <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true"><path d={isEdu ? cap : briefcase} /></svg>
      </span>

      <div className={`rounded-2xl border-2 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-16px_rgba(0,200,83,.55)] ${isNow ? "border-transparent [background:linear-gradient(var(--bg),var(--bg))_padding-box,var(--grad)_border-box]" : "border-line bg-soft hover:border-brand"}`}>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <time className="text-sm font-bold text-deep">{job.when}</time>
          {isNow && (
            <span className="flex items-center gap-1.5 rounded-full bg-grad px-2.5 py-0.5 text-xs font-bold text-black">
              <i className="size-1.5 rounded-full bg-black" />Now
            </span>
          )}
        </div>
        <h3 className="font-display text-xl font-extrabold leading-tight">{job.role}</h3>
        <p className="text-mute">{job.org}</p>
        {job.note && <p className="mt-2 text-[15px] text-mute">{job.note}</p>}
        {job.tags?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {job.tags.map((t) => <span key={t} className="rounded-full border border-line bg-bg px-3 py-0.5 text-xs font-semibold">{t}</span>)}
          </div>
        )}
      </div>
    </li>
  );
}

function Timeline() {
  const ol = useRef(null);

  // The green line fills down as you scroll through my career.
  useEffect(() => {
    const el = ol.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height));
      el.style.setProperty("--p", p.toFixed(3));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  return (
    <ol ref={ol} className="relative ml-[18px] pl-8 [--p:0]">
      <span className="absolute inset-y-0 left-0 w-[2px] bg-line" aria-hidden="true" />
      <span className="absolute inset-y-0 left-0 w-[2px] origin-top bg-[linear-gradient(180deg,#00c853,#c6f600)] [transform:scaleY(var(--p))] print:[transform:scaleY(1)]" aria-hidden="true" />
      {jobs.map((j) => <Item key={j.role + j.when} job={j} />)}
    </ol>
  );
}

export default function Experience() {
  return (
    <Section id="experience">
      {/* Career timeline: heading left, timeline right */}
      <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
        <div className="self-start md:sticky md:top-28">
          <Heading>Where I’ve worked</Heading>
          <p className="mb-7 mt-4 max-w-[34ch] text-mute">
            Seven years of web work, from keeping 500+ websites running to building dashboards and apps. Scroll to follow along.
          </p>
          <PrintButton className="btn btn-ghost print:hidden">Save resume as PDF</PrintButton>
        </div>
        <Timeline />
      </div>

      <Tools />
    </Section>
  );
}
