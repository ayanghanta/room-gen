import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import MainNav from "@/components/MainNav";
import PrimaryFooter from "@/components/PrimaryFooter";
import ShowcaseSection from "@/components/ShowcaseSection";
import StatSection from "@/components/StatSection";
import TestimonialSection from "@/components/TestimonialSection";

function Home() {
  return (
    <div className="min-h-screen bg-[#F9FBFA] text-[#2D3436]">
      <MainNav />
      <HeroSection />
      <HowItWorksSection />
      <ShowcaseSection />
      <StatSection />
      <TestimonialSection />
      <PrimaryFooter />
    </div>
  );
}

export default Home;
