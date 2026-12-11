import { SmoothScroll } from "./components/layout/SmoothScroll";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { CustomCursor } from "./components/ui/CustomCursor";
import { Hero } from "./components/sections/Hero";
import { CompanyIntro } from "./components/sections/CompanyIntro";
import { Infrastructure } from "./components/sections/Infrastructure";
import { Capabilities } from "./components/sections/Capabilities";
import { ProductionProcess } from "./components/sections/ProductionProcess";
import { QualityControl } from "./components/sections/QualityControl";
import { Industries } from "./components/sections/Industries";
import { Gallery } from "./components/sections/Gallery";
import { Journey } from "./components/sections/Journey";
import { Leadership } from "./components/sections/Leadership";
import { Contact } from "./components/sections/Contact";

export default function App() {
  return (
    <SmoothScroll>
      <a href="#main" className="sr-only z-[60] bg-accent px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <CompanyIntro />
        <Infrastructure />
        <Capabilities />
        <ProductionProcess />
        <QualityControl />
        <Industries />
        <Gallery />
        <Journey />
        <Leadership />
        <Contact />
      </main>
      <Footer />
      <CustomCursor />
    </SmoothScroll>
  );
}
