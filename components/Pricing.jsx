import { Section, Heading, Sub } from "./ui";
import { plans } from "@/data/content";

export default function Pricing() {
  return (
    <Section id="pricing" noPrint>
      <Heading>What it costs</Heading>
      <Sub>Starting prices for common projects. Every quote is fixed after we agree on the scope.</Sub>
      <div className="grid items-stretch gap-4 md:grid-cols-3">
        {plans.map((p) => (
          <div key={p.name} className={`flex flex-col rounded-2xl border-2 p-7 transition duration-300 hover:-translate-y-1.5 ${p.pop ? "border-transparent shadow-[0_0_0_4px_rgba(0,200,83,.25)] [background:linear-gradient(var(--bg),var(--bg))_padding-box,var(--grad)_border-box]" : "border-line hover:border-brand"}`}>
            <h3 className="font-display text-[22px] font-extrabold">{p.name}</h3>
            <div className="mb-1 mt-2.5 font-display text-[40px] font-extrabold">{p.price}</div>
            <small className="text-mute">{p.meta}</small>
            <ul className="mb-6 mt-3.5 flex-1">
              {p.items.map((it) => (
                <li key={it} className="relative py-1.5 pl-[26px] text-[15.5px] before:absolute before:left-0 before:top-3.5 before:h-[7px] before:w-3 before:-rotate-45 before:border-b-[3px] before:border-l-[3px] before:border-deep">{it}</li>
              ))}
            </ul>
            <a href="#contact" className={`btn text-center ${p.pop ? "" : "btn-ghost"}`}>Choose this</a>
          </div>
        ))}
      </div>
    </Section>
  );
}
