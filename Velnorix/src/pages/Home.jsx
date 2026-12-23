import Hero from "../components/home/Hero";
import ServicesOverview from "../components/home/ServicesOverview";
import AboutPreview from "../components/home/AboutPreview";
import WhyChooseUs from "../components/home/WhyChooseUs";
import DryFruitsHighlight from "../components/home/DryFruitsHighlight";
import FAQ from "../components/home/FAQ";
import FinalCTA from "../components/home/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <AboutPreview />
      <WhyChooseUs />
      <DryFruitsHighlight />
      <FAQ />
      <FinalCTA />
    </>
  );
}