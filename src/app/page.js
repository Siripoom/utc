import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import AssetAllocation from "@/components/AssetAllocation";
import Stats from "@/components/Stats";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <AssetAllocation />
      <Stats />
      <CTA />
      <Footer />
    </>
  );
}
