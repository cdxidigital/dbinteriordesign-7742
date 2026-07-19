import { Nav } from "../components/nav";
import { Hero } from "../components/sections/hero";
import { About } from "../components/sections/about";
import { FeaturedWork } from "../components/sections/featured-work";
import { Philosophy } from "../components/sections/philosophy";
import { Services } from "../components/sections/services";
import { Contact } from "../components/sections/contact";
import { Footer } from "../components/sections/footer";
import { Concierge } from "../components/concierge";

function Index() {
  return (
    <div className="bg-[var(--parchment)]">
      <Nav />
      <Hero />
      <About />
      <FeaturedWork />
      <Philosophy />
      <Services />
      <Contact />
      <Footer />
      <Concierge />
    </div>
  );
}

export default Index;
