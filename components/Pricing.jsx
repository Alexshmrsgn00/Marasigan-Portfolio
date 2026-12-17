"use client";
import { useEffect, useRef, useState } from "react";
import { Section, Heading, Sub } from "./ui";
import { plans } from "@/data/content";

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

function Plan({ plan: p, i }) {
  const [ref, seen] = useSeen();
  const pop = !!p.pop;

  // The glow follows the mouse inside the card.
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      data-in={seen}
      onMouseMove={move}
      style={seen ? { animationDelay: `${i * 120}ms` } : undefined}
      className={`group/p relative flex flex-col overflow-hidden rounded-[28px] p-7 transition duration-300 hover:-translate-y-2 md:p-8 ${reveal} ${
        pop
          ? "border-2 border-transparent shadow-[0_0_0_4px_rgba(0,200,83,.2),0_30px_60px_-28px_rgba(0,200,83,.7)] [background:linear-gradient(var(--bg),var(--bg))_padding-box,var(--grad)_border-box] hover:shadow-[0_0_0_4px_rgba(0,200,83,.3),0_40px_70px_-26px_rgba(0,200,83,.9)] md:-my-4 md:py-12"
          : "border border-line bg-soft hover:border-brand hover:shadow-[0_24px_48px_-22px_rgba(0,200,83,.6)]"
      }`}
    >
      {/* mouse glow */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/p:opacity-100" style={{ background: `radial-gradient(340px circle at var(--mx,50%) var(--my,50%),rgba(0,200,83,.2),transparent 70%)` }} />

      {/* big number behind */}
      <span aria-hidden="true" className={`pointer-events-none absolute -right-2 -top-6 select-none font-display text-[9rem] font-extrabold leading-none text-transparent opacity-[.16] transition duration-500 group-hover/p:-translate-x-2 group-hover/p:translate-y-2 group-hover/p:opacity-40 [-webkit-text-stroke:2px_#00c853]`}>{String(i + 1).padStart(2, "0")}</span>

      {pop && (
        <span className="relative mb-4 flex w-fit items-center gap-2 rounded-full bg-grad px-3.5 py-1 text-[13px] font-bold text-black">
          <i className="size-1.5 animate-ping-green rounded-full bg-black motion-reduce:animate-none" aria-hidden="true" />
          Most popular
        </span>
      )}

      <h3 className="relative font-display text-[24px] font-extrabold leading-tight">{p.name}</h3>
      <p className="relative mt-1 text-sm text-mute">{p.meta}</p>

      <div className="relative mb-6 mt-6">
        <span className="text-xs font-bold uppercase tracking-[.18em] text-deep">Starting at</span>
        <div className="bg-grad bg-clip-text font-display text-[52px] font-extrabold leading-none text-transparent">{p.price}</div>
      </div>

      <ul className="relative mb-8 flex-1 space-y-3 border-t border-line pt-6">
        {p.items.map((it, k) => (
          <li key={it} className="flex items-start gap-3 text-[15.5px]">
            {/* the tick draws itself when the card appears */}
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-grad text-black">
              <svg viewBox="0 0 24 24" className="size-3.5 fill-none stroke-current stroke-[3.5] [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true">
                <path
                  d="M5 12.5l4.5 4.5L19 7.5"
                  style={{ strokeDasharray: 24, strokeDashoffset: seen ? 0 : 24, transition: `stroke-dashoffset .5s ease ${400 + i * 120 + k * 150}ms` }}
                />
              </svg>
            </span>
            {it}
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className={`relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold transition duration-200 hover:-translate-y-0.5 active:scale-95 ${
          pop
            ? "bg-grad text-black hover:shadow-[0_14px_26px_-10px_rgba(0,200,83,.8)]"
            : "border-2 border-line hover:border-transparent hover:bg-grad hover:text-black"
        }`}
      >
        Choose this
        <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-[2.5] [stroke-linecap:round] [stroke-linejoin:round] transition duration-300 group-hover/p:translate-x-1" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </a>

      <i aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-0 bg-grad transition-all duration-500 group-hover/p:w-full" />
    </div>
  );
}

export default function Pricing() {
  const [ref, seen] = useSeen();
  return (
    <Section id="pricing" noPrint>
      <div ref={ref} data-in={seen} className={reveal}>
        <Heading>What it costs</Heading>
        <Sub>Starting prices for common projects. Every quote is fixed after we agree on the scope.</Sub>
      </div>

      <div className="grid items-stretch gap-5 md:grid-cols-3 md:gap-6">
        {plans.map((p, i) => <Plan key={p.name} plan={p} i={i} />)}
      </div>
    </Section>
  );
}