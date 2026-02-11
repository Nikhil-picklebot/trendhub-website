import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 relative selection:bg-cyan-500/30">
      <Navbar />

      {/* Global Background Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] left-[50%] -translate-x-[50%] w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-zinc-950/50 to-zinc-950 blur-[100px]" />
      </div>

      <div className="relative z-10">
        <Hero />
        <ServicesSection />
        <PortfolioSection />
        <div className="relative">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <ContactSection />
        </div>
        <Footer />
      </div>
    </main>
  );
}
