import Header from "./components/Header";
import BannerSec from "./components/Hero";
import { About } from "./components/About";
import { Footer } from "./components/Footer";
import WhyChooseUs from "./components/WhyChoose";
import ConstructionProcess from "./components/HowItWork";
import Testimonials from "./components/Testimonial";
import NewsBlog from "./components/Blog";
import AboutSection from "./components/AboutOne";

export function App() {
  return (
    <div className="min-h-screen bg-white text-[#243344] selection:bg-[#ff5e15] selection:text-white">
      {/* 1. Header and nav */}
      <Header />

      <main>
        {/* 2. Banner section */}
        <BannerSec />
        <AboutSection />
        {/* 3. About Company section */}
        <About />
        <WhyChooseUs />
        <ConstructionProcess />
        <Testimonials />
        <NewsBlog />
      </main>

      {/* 4. Footer */}
      <Footer />
    </div>
  );
}

export default App;
