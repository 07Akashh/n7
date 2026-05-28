import { Header } from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";
import Solutions from "./components/sections/Solutions";
import CB7Section from "./components/sections/CB7Section";
import N7Section from "./components/sections/N7Section";
import Insights from "./components/sections/Insights";
import CaseStudies from "./components/sections/CaseStudies";
import Footer from "./components/sections/Footer";
import Contact from "./components/sections/Contact";
import MarqueeBar from "./components/ui/MarqueeBar";

export default function Home() {
  return (
    <main className="bg-background min-h-screen text-white overflow-clip selection:text-white">
      <Header />
      <Hero />
      <Solutions />
      <CB7Section />
      <MarqueeBar />
      <N7Section />
      <Insights />
      <CaseStudies />
      <Contact />
      <Footer />
    </main>
  );
}
