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
import Footer from "@/components/Footer";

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
        <Footer />
      </div>
      <PhoneWidget />
    </>
  );
}
