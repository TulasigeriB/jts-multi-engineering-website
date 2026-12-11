import { SmoothScroll } from "./components/layout/SmoothScroll";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Products } from "./components/sections/Products";
import { About } from "./components/sections/About";
import { Infrastructure } from "./components/sections/Infrastructure";
import { Quality } from "./components/sections/Quality";
import { Industries } from "./components/sections/Industries";
import { Contact } from "./components/sections/Contact";
import { Faq } from "./components/sections/Faq";
import { useReveal } from "./lib/reveal";

export default function App() {
  useReveal();
  return (
    <SmoothScroll>
      <a href="#main" className="sr-only z-[60] rounded-md bg-navy px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Products />
        <About />
        <Infrastructure />
        <Quality />
        <Industries />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
