import { Section, Heading, Sub } from "./ui";
import { services } from "@/data/content";

export default function Services() {
  return (
    <Section id="services" noPrint>
      <Heading>How I can help your business</Heading>
      <Sub>Pick one service or combine them. Every project is responsive, fast and easy for your team to manage.</Sub>
      <div className="grid gap-4 md:grid-cols-3">
        {services.map(([tag, title, text]) => (
          <div key={title} className="rounded-[14px] border border-line bg-soft p-6 transition duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-[0_16px_32px_-16px_rgba(0,200,83,.55)]">
            <span className="mb-3.5 inline-block rounded-full bg-grad px-3 py-0.5 text-[13px] font-bold text-black">{tag}</span>
            <h3 className="mb-2 font-display text-[21px] font-extrabold leading-tight">{title}</h3>
            <p className="text-[15.5px] text-mute">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
