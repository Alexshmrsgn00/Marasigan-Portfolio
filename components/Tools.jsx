"use client";
import { useEffect, useRef, useState } from "react";
import { Heading } from "./ui";
import { skills } from "@/data/content";

// My main stack, shown as big cards. Only names that exist in data/content.js are used.
const featured = [
  ["React.js", "Re", "Components and interfaces"],
  ["Next.js", "Nx", "Routing, SSR and SEO"],
  ["PHP", "Ph", "Server-side logic"],
  ["MySQL", "My", "Databases and queries"],
].filter(([name]) => skills.includes(name));

// Everything else scrolls by in two rows.
const others = skills.filter((s) => !featured.some(([name]) => name === s));
const rowA = others.filter((_, i) => i % 2 === 0);
const rowB = others.filter((_, i) => i % 2 === 1);

function useSeen() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: "0px 0px -12% 0px", threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen];
}

const reveal = "data-[in=false]:opacity-0 data-[in=true]:animate-rise motion-reduce:data-[in=false]:opacity-100 motion-reduce:data-[in=true]:animate-none print:opacity-100";

function Big({ name, mono, text, i }) {
  const [ref, seen] = useSeen();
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
      style={seen ? { animationDelay: `${i * 90}ms` } : undefined}
      className={`group/t relative overflow-hidden rounded-2xl border border-line bg-soft p-6 transition duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-[0_18px_36px_-18px_rgba(0,200,83,.6)] ${reveal}`}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/t:opacity-100 [background:radial-gradient(240px_circle_at_var(--mx,50%)_var(--my,50%),rgba(0,200,83,.22),transparent_70%)]" />
      <span className="relative mb-5 grid size-12 place-items-center rounded-xl bg-grad font-display text-lg font-extrabold text-black transition duration-300 group-hover/t:rotate-6 group-hover/t:scale-110">{mono}</span>
      <h3 className="relative font-display text-xl font-extrabold">{name}</h3>
      <p className="relative mt-1 text-sm text-mute">{text}</p>
      <i aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] w-0 bg-grad transition-all duration-500 group-hover/t:w-full" />
    </div>
  );
}

function Chip({ children }) {
  return (
    <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-soft px-5 py-2.5 text-[15px] font-semibold transition duration-200 hover:-translate-y-0.5 hover:border-transparent hover:bg-grad hover:text-black">
      <i className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
      {children}
    </span>
  );
}

// A row that scrolls by itself. The list is repeated so the loop has no gap.
// Reduced motion and print show it as a plain wrapped list instead.
function Marquee({ items, reverse = false }) {
  const set = "flex shrink-0 gap-3 pr-3 motion-reduce:flex-wrap print:flex-wrap";
  return (
    <div className="group/m overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)] print:[mask-image:none]">
      <div className={`flex w-max animate-marquee group-hover/m:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none print:w-auto print:animate-none ${reverse ? "[animation-direction:reverse]" : ""}`}>
        <div className={set}>{items.map((s) => <Chip key={s}>{s}</Chip>)}</div>
        <div className={`${set} motion-reduce:hidden print:hidden`} aria-hidden="true">{items.map((s) => <Chip key={s}>{s}</Chip>)}</div>
      </div>
    </div>
  );
}

export default function Tools() {
  const [ref, seen] = useSeen();
  return (
    <div className="mt-24 grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16 print:mt-8">
      {/* Left: heading, stays in view */}
      <div className="min-w-0">
        {featured.length > 0 && (
          <div className="grid grid-cols-2 gap-4">
            {featured.map(([name, mono, text], i) => <Big key={name} name={name} mono={mono} text={text} i={i} />)}
          </div>
        )}
        <div className="mt-6 grid gap-3 print:mt-4">
          {rowA.length > 0 && <Marquee items={rowA} />}
          {rowB.length > 0 && <Marquee items={rowB} reverse />}
        </div>
      </div>

      {/* Right: main stack cards, then the scrolling rows */}
      <div ref={ref} data-in={seen} className={`self-start md:sticky md:top-28 ${reveal}`}>
        <Heading>Tools I work with</Heading>
        <p className="mt-4 max-w-[34ch] text-mute">My main stack first, then everything else I use to design, build and ship.</p>
      </div>

    </div>
  );
}
