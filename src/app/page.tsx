import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import ReadingRooms from "./components/ReadingRooms";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import Sessions from "./components/Sessions";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Marquee />
      <Features />
      <HowItWorks />
      <ReadingRooms />
      <Stats />
      <Testimonials />
      <Sessions />
      <CTA />
      <Footer />
    </>
  );
}
