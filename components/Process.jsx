"use client";
import { useEffect, useRef, useState } from "react";
import { Section, Heading, Sub } from "./ui";
import { steps } from "@/data/content";

// Fires once, when the element scrolls into view.
function useSeen(margin = "0px 0px -15% 0px") {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: margin, threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [seen, margin]);
  return [ref, seen];
}

const reveal = "data-[in=false]:opacity-0 data-[in=true]:animate-rise motion-reduce:data-[in=false]:opacity-100 motion-reduce:data-[in=true]:animate-none";

function Step({ title, text, n, last }) {
  const [ref, seen] = useSeen();
  return (
    <li ref={ref} data-in={seen} className="group/step relative flex gap-5 md:flex-col md:gap-0">
      {/* number badge: lights up when this step scrolls into view */}
      <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-4 border-line bg-bg font-display text-xl font-extrabold text-mute transition duration-500 group-data-[in=true]/step:border-transparent group-data-[in=true]/step:bg-grad group-data-[in=true]/step:text-black group-data-[in=true]/step:shadow-[0_0_0_6px_rgba(0,200,83,.18)] group-hover/step:-rotate-6 group-hover/step:scale-110 motion-reduce:transition-none">
        {last && <i className="absolute inset-0 animate-ping-green rounded-full motion-reduce:animate-none" aria-hidden="true" style={{ animationPlayState: seen ? "running" : "paused" }} />}
        {n}
      </span>

      <div
        className={`relative flex-1 overflow-hidden rounded-3xl border border-line bg-soft p-6 transition duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-[0_24px_48px_-20px_rgba(0,200,83,.65)] md:mt-7 ${reveal}`}
      >
        <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[7rem] font-extrabold leading-none text-transparent opacity-[.16] transition duration-500 [-webkit-text-stroke:2px_#00c853] group-hover/step:-translate-x-1 group-hover/step:translate-y-1 group-hover/step:opacity-40">{n}</span>
        <h3 className="relative mb-2 font-display text-xl font-extrabold leading-tight">{title}</h3>
        <p className="relative text-[15px] text-mute">{text}</p>
        <i aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-0 bg-grad transition-all duration-500 group-hover/step:w-full" />
      </div>
    </li>
  );
}

export default function Process() {
  const list = useRef(null);
  const [head, headSeen] = useSeen();

  // The green line fills as you scroll through the steps.
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.8 - r.top) / (r.height + window.innerHeight * 0.25)));
      el.style.setProperty("--p", p.toFixed(3));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  return (
    <Section id="how" noPrint>
      <div ref={head} data-in={headSeen} className={reveal}>
        <Heading>What working together looks like</Heading>
        <Sub>I work in clear stages, so you always know what happens next and when.</Sub>
      </div>

      <ol
        ref={list}
        style={{ "--n": steps.length }}
        className="relative grid gap-6 [--p:0] md:gap-5 md:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]"
      >
        {/* line behind the badges: across on desktop, down the side on phones */}
        <span aria-hidden="true" className="absolute bottom-7 left-[26px] top-7 w-1 rounded-full bg-line md:hidden" />
        <span aria-hidden="true" className="absolute bottom-7 left-[26px] top-7 w-1 origin-top rounded-full bg-[linear-gradient(180deg,#00c853,#c6f600)] [transform:scaleY(var(--p))] md:hidden" />
        <span aria-hidden="true" className="absolute left-7 right-7 top-[26px] hidden h-1 rounded-full bg-line md:block" />
        <span aria-hidden="true" className="absolute left-7 right-7 top-[26px] hidden h-1 origin-left rounded-full bg-[linear-gradient(90deg,#00c853,#c6f600)] [transform:scaleX(var(--p))] md:block" />

        {steps.map(([title, text], i) => (
          <Step key={title} title={title} text={text} n={i + 1} last={i === steps.length - 1} />
        ))}
      </ol>
    </Section>
  );
}