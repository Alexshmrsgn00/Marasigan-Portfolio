"use client";
import { useEffect, useRef, useState } from "react";
import { Section, Heading, Sub } from "./ui";
import { services } from "@/data/content";

// Fires once, when the element scrolls into view.
function useSeen() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen];
}

const reveal = "data-[in=false]:opacity-0 data-[in=true]:animate-rise motion-reduce:data-[in=false]:opacity-100 motion-reduce:data-[in=true]:animate-none";

function Card({ tag, title, text, n, i }) {
  const [ref, seen] = useSeen();
  // The green glow follows the mouse inside the card.
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <article
      ref={ref}
      data-in={seen}
      onMouseMove={move}
      style={seen ? { animationDelay: `${(i % 3) * 110}ms` } : undefined}
      className={`group/s relative flex min-h-[290px] flex-col overflow-hidden rounded-3xl border border-line bg-soft p-7 transition duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-[0_24px_48px_-20px_rgba(0,200,83,.65)] ${reveal}`}
    >
      {/* mouse glow */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/s:opacity-100 [background:radial-gradient(320px_circle_at_var(--mx,50%)_var(--my,50%),rgba(0,200,83,.2),transparent_70%)]" />
      {/* big outlined number behind */}
      <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[9rem] font-extrabold leading-none text-transparent opacity-[.16] transition duration-500 [-webkit-text-stroke:2px_#00c853] group-hover/s:-translate-x-2 group-hover/s:translate-y-2 group-hover/s:opacity-40">{n}</span>

      <span className="relative w-fit rounded-full bg-grad px-3.5 py-1 text-[13px] font-bold text-black">{tag}</span>

      <h3 className="relative mt-10 font-display text-[26px] font-extrabold leading-[1.1]">{title}</h3>
      <p className="relative mt-3 text-[15.5px] text-mute">{text}</p>

      <a href="#contact" className="relative mt-auto inline-flex w-fit pt-6 items-center gap-2 text-sm font-bold text-deep">
        <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-[position:0_100%] bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover/s:bg-[length:100%_2px]">Get a quote</span>
        <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-[2.5] [stroke-linecap:round] [stroke-linejoin:round] transition duration-300 group-hover/s:translate-x-1.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </a>

      <i aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-0 bg-grad transition-all duration-500 group-hover/s:w-full" />
    </article>
  );
}

export default function Services() {
  const [ref, seen] = useSeen();
  return (
    <Section id="services" noPrint>
      <div ref={ref} data-in={seen} className={reveal}>
        <Heading>How I can help your business</Heading>
        <Sub>Pick one service or combine them. Every project is responsive, fast and easy for your team to manage.</Sub>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map(([tag, title, text], i) => (
          <Card key={title} tag={tag} title={title} text={text} n={String(i + 1).padStart(2, "0")} i={i} />
        ))}
      </div>

      {/* closing call to action */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-5 rounded-3xl border-2 border-transparent p-6 [background:linear-gradient(var(--bg),var(--bg))_padding-box,var(--grad)_border-box] sm:px-8">
        <div>
          <h3 className="font-display text-xl font-extrabold">Not sure which one you need?</h3>
          <p className="text-mute">Tell me about your project and I’ll suggest the simplest way to get it done.</p>
        </div>
        <a href="#contact" className="btn">Get a free quote</a>
      </div>
    </Section>
  );
}