import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactSection } from "@/components/ContactSection";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-zinc-950 relative selection:bg-cyan-500/30 flex flex-col">
            <Navbar />
            <div className="flex-grow flex items-center justify-center relative pt-32">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-zinc-950/50 to-zinc-950 blur-[100px] pointer-events-none" />
                <div className="w-full">
                    <ContactSection />
                </div>
            </div>
            <Footer />
        </main>
    );
}
