"use client";
import { useEffect, useRef, useState } from "react";
import { SiReact, SiNextdotjs, SiPhp, SiMysql } from "react-icons/si";
import { Heading } from "./ui";
import { skills } from "@/data/content";

// My main stack: big cards. [name, logo, label, grid size, watermark size]
const main = [
  ["React.js", SiReact, "Components and interfaces", "", "size-32"],
  ["Next.js", SiNextdotjs, "Routing, SSR and SEO", "", "size-32"],
  ["PHP", SiPhp, "Server-side logic", "", "size-32"],
  ["MySQL", SiMysql, "Databases and queries", "", "size-32"],
].filter(([name]) => skills.includes(name));

// Everything else.
const others = skills.filter((s) => !main.some(([name]) => name === s));

function useSeen() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: "0px 0px -12% 0px", threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen];
}

const reveal = "data-[in=false]:opacity-0 data-[in=true]:animate-rise motion-reduce:data-[in=false]:opacity-100 motion-reduce:data-[in=true]:animate-none print:opacity-100";

function Big({ name, Icon, text, span, mark, i }) {
  const [ref, seen] = useSeen();
  const lead = false; // all four cards are the same size
  // The green glow follows the mouse inside the card.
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
      style={seen ? { animationDelay: `${i * 110}ms` } : undefined}
      className={`group/t relative flex min-h-[210px] flex-col justify-end overflow-hidden rounded-3xl border border-line bg-soft p-6 transition duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-[0_24px_48px_-20px_rgba(0,200,83,.65)] ${lead ? "lg:p-9" : ""} ${span} ${reveal}`}
    >
      {/* mouse glow */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/t:opacity-100 [background:radial-gradient(320px_circle_at_var(--mx,50%)_var(--my,50%),rgba(0,200,83,.2),transparent_70%)]" />
      {/* big faded logo behind */}
      <Icon aria-hidden="true" className={`pointer-events-none absolute -right-4 -top-4 text-brand opacity-[.12] transition duration-500 group-hover/t:-translate-x-2 group-hover/t:translate-y-2 group-hover/t:rotate-6 group-hover/t:opacity-30 ${mark}`} />

      <span className={`relative mb-auto grid place-items-center rounded-2xl bg-grad font-display font-extrabold text-black transition duration-300 group-hover/t:-rotate-6 group-hover/t:scale-110 ${lead ? "size-16" : "size-14"}`}><Icon className="size-7" aria-label={name} /></span>
      <h3 className={`relative mt-6 font-display font-extrabold leading-none ${lead ? "text-4xl lg:text-5xl" : "text-2xl"}`}>{name}</h3>
      <p className={`relative mt-2 text-mute ${lead ? "text-base" : "text-sm"}`}>{text}</p>
      {lead && <span className="relative mt-4 w-fit rounded-full bg-grad px-3 py-1 text-xs font-bold text-black">Main stack</span>}
      <i aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-0 bg-grad transition-all duration-500 group-hover/t:w-full" />
    </div>
  );
}

export default function Tools() {
  const [ref, seen] = useSeen();
  const [rowRef, rowSeen] = useSeen();
  return (
    <div className="mt-24 print:mt-8">
      <div ref={ref} data-in={seen} className={reveal}>
        <Heading>Tools I work with</Heading>
        <p className="mb-9 mt-4 max-w-[52ch] text-mute">My main stack first, then everything else I use to design, build and ship.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {main.map(([name, Icon, text, span, mark], i) => <Big key={name} name={name} Icon={Icon} text={text} span={span} mark={mark} i={i} />)}
      </div>

      {others.length > 0 && (
        <div ref={rowRef} data-in={rowSeen} className="group/o mt-10">
          <div className={`mb-4 flex items-center gap-4 ${reveal}`}>
            <h3 className="font-display text-lg font-extrabold">Also in my toolbox</h3>
            <i className="h-px flex-1 bg-line" aria-hidden="true" />
            <span className="rounded-full border border-line px-3 py-0.5 text-sm font-bold text-deep">{others.length}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {others.map((s, i) => (
              <span
                key={s}
                style={rowSeen ? { animationDelay: `${i * 60}ms` } : undefined}
                className="flex items-center gap-2.5 rounded-full border border-line bg-soft px-5 py-2.5 text-[15px] font-semibold transition duration-200 hover:-translate-y-1 hover:scale-105 hover:border-transparent hover:bg-grad hover:text-black hover:shadow-[0_12px_24px_-12px_rgba(0,200,83,.7)] group-data-[in=false]/o:opacity-0 group-data-[in=true]/o:animate-pop motion-reduce:group-data-[in=false]/o:opacity-100 motion-reduce:group-data-[in=true]/o:animate-none print:opacity-100"
              >
                <i className="size-2 rounded-full bg-brand" aria-hidden="true" />
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}