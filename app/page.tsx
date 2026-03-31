import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      
      <Hero heroImage="/assets/hero.png" />
      
      <div id="about">
        <Services 
          oilImage="/assets/oil.png" 
          poultryImage="/assets/poultry.png" 
        />
      </div>

      <Testimonials />

      <Footer />
    </main>
  );
}
