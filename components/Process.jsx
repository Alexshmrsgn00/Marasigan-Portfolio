import { Section, Heading, Sub } from "./ui";
import { steps } from "@/data/content";

export default function Process() {
  return (
    <Section id="how" noPrint>
      <Heading>What working together looks like</Heading>
      <Sub>I work in clear stages, so you always know what happens next and when.</Sub>
      <div className="relative grid gap-7 sm:grid-cols-2 md:grid-cols-4 md:gap-0 before:absolute before:left-[22px] before:right-[calc(25%-22px)] before:top-5 before:hidden before:h-1 before:rounded-full before:bg-[linear-gradient(90deg,#00c853,#c6f600)] md:before:block">
        {steps.map(([title, text], i) => (
          <div key={title} className="group/step pr-5">
            <span className="relative z-10 mb-4 grid size-11 place-items-center rounded-full bg-ink font-display text-lg font-extrabold text-bg shadow-[0_0_0_5px_#00c853] transition-transform duration-300 group-hover/step:rotate-[-8deg] group-hover/step:scale-110">{i + 1}</span>
            <h3 className="mb-1.5 font-display text-xl font-extrabold">{title}</h3>
            <p className="text-[15px] text-mute">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
