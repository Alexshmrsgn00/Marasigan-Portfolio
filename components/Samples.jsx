"use client";
import { useState } from "react";
import { Section, Heading, Sub } from "./ui";
import { samples, sampleTabs, typeLabel } from "@/data/content";

const Browser = ({ children }) => (
  <div className="flex h-[76%] w-4/5 flex-col overflow-hidden rounded-[10px] bg-white shadow-[0_14px_30px_-12px_rgba(0,0,0,.5)]">
    <i className="h-4 flex-none bg-[#e9ece9]" />
    <div className="grid flex-1 content-start gap-[7px] p-2.5">{children}</div>
  </div>
);
const Banner = () => <div className="h-10 rounded-md bg-grad" />;
const Line = ({ short }) => <div className={`h-[7px] rounded bg-[#d5dad6] ${short ? "w-3/5" : ""}`} />;
const Blocks = ({ accent }) => (
  <div className="grid grid-cols-3 gap-1.5">
    {[0, 1, 2].map((i) => <b key={i} className={`h-7 rounded-[5px] ${accent && i === 1 ? "bg-brand" : "bg-black"}`} />)}
  </div>
);
const posterBase = "relative flex aspect-[3/4] w-[44%] flex-col justify-end overflow-hidden rounded-md p-2.5 font-display text-[clamp(14px,2.4vw,22px)] font-extrabold leading-[1.05] shadow-[0_14px_30px_-12px_rgba(0,0,0,.55)] transition duration-300 group-hover:-rotate-3";
const small = "mt-1.5 font-sans text-[9px] font-medium opacity-80";

function Art({ kind }) {
  switch (kind) {
    case "site": return <Browser><Banner /><Line /><Line short /><Blocks /></Browser>;
    case "site2": return <Browser><Blocks /><Banner /><Line /><Line short /></Browser>;
    case "posterA": return (
      <div className={`${posterBase} border border-[#26302a] bg-black text-white`}>
        <span className="absolute -right-[18%] -top-[12%] aspect-square w-[70%] rounded-full bg-grad" />
        Launch night<small className={small}>Fresh looks. Fast sites.</small>
      </div>);
    case "posterB": return (
      <div className={`${posterBase} border border-line bg-white text-black`}>
        <span className="absolute inset-x-0 bottom-[45%] top-0 bg-black" />
        <span className="relative mb-auto text-white">Sale</span>Big savings week<small className={small}>Up to 40% off</small>
      </div>);
    case "phone": return (
      <div className="grid aspect-[9/17] w-[34%] content-start gap-1.5 rounded-2xl border-4 border-[#26302a] bg-black p-2 shadow-[0_14px_30px_-12px_rgba(0,0,0,.55)]">
        <b className="block h-[52px] rounded-lg bg-grad" />
        {[0, 1, 2].map((i) => <b key={i} className="block h-[26px] rounded-lg bg-[#1a221c]" />)}
      </div>);
    default: return (
      <Browser>
        <Blocks accent />
        <div className="flex h-14 items-end gap-[5px]">
          {[30, 50, 42, 70, 60, 90].map((h) => <u key={h} style={{ height: `${h}%`, backgroundImage: "linear-gradient(to top,#00c853,#c6f600)" }} className="flex-1 rounded-t-[3px]" />)}
        </div>
      </Browser>);
  }
}

export default function Samples() {
  const [filter, setFilter] = useState("all");
  const shown = samples.filter((s) => filter === "all" || s.type === filter);

  return (
    <Section id="samples" noPrint>
      <Heading>Some of what I’ve made</Heading>
      <Sub>A look at the websites, posters and interface designs I create. Use the filters to browse by type.</Sub>
      <div className="mb-7 flex flex-wrap gap-2.5" role="group" aria-label="Filter samples">
        {sampleTabs.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}
            className="cursor-pointer rounded-full border-2 border-line px-5 py-2 font-semibold transition hover:-translate-y-0.5 hover:border-brand aria-pressed:border-transparent aria-pressed:bg-grad aria-pressed:text-black">
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((s) => (
          <article key={s.title} className="group">
            <div className={`relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl border transition group-hover:border-brand ${s.dark ? "border-[#1d2a21] bg-black" : "border-line bg-soft"}`}>
              <div className="grid size-full place-items-center transition-transform duration-300 group-hover:scale-[1.06]"><Art kind={s.kind} /></div>
              <span className="absolute bottom-3 right-3 translate-y-3 rounded-full bg-grad px-3.5 py-1.5 text-[13px] font-bold text-black opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">View details</span>
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-extrabold">{s.title}</h3>
              <span className="whitespace-nowrap rounded-full border border-line px-3 text-[13px] text-mute">{typeLabel[s.type]}</span>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
