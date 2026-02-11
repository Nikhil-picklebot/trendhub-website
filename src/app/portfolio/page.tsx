import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PortfolioPage() {
    return (
        <main className="min-h-screen bg-zinc-950 relative selection:bg-cyan-500/30 flex flex-col">
            <Navbar />
            <div className="flex-grow flex items-center justify-center relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-900/10 via-zinc-950/50 to-zinc-950 blur-[100px] pointer-events-none" />
                <div className="relative z-10 text-center">
                    <h1 className="text-5xl font-bold text-white mb-4">Portfolio</h1>
                    <p className="text-zinc-500">Full case studies coming soon.</p>
                </div>
            </div>
            <Footer />
        </main>
    );
}
