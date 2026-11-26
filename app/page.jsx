import Sky from "@/components/Sky";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Samples from "@/components/Samples";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import PhoneWidget from "@/components/PhoneWidget";
import { profile } from "@/data/content";

export default function Home() {
  return (
    <>
      <Sky />
      <div className="mx-auto max-w-[1200px] px-6">
        <Nav />
        <Hero />
        <main>
          <About />
          <Experience />
          <Samples />
          <Services />
          <Process />
          <Pricing />
          <Contact />
        </main>
        <footer className="pb-[170px] text-center text-sm text-mute print:hidden">
          {profile.name} · Web developer based in {profile.location}
        </footer>
      </div>
      <PhoneWidget />
    </>
  );
}
