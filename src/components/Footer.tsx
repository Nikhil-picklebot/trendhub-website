import Link from "next/link";
import { Twitter, Github, Linkedin } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="border-t border-white/10 bg-black py-12 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-md bg-gradient-to-br from-cyan-500 to-blue-600" />
                        <span className="text-lg font-bold text-white">TrendHub</span>
                    </div>
                    <p className="text-zinc-500 text-sm">
                        Empowering businesses with futuristic data solutions.
                    </p>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-4">Services</h3>
                    <ul className="space-y-2 text-sm text-zinc-500">
                        <li><Link href="#" className="hover:text-cyan-400 transition-colors">Data Analysis</Link></li>
                        <li><Link href="#" className="hover:text-cyan-400 transition-colors">Automation</Link></li>
                        <li><Link href="#" className="hover:text-cyan-400 transition-colors">Consulting</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-4">Company</h3>
                    <ul className="space-y-2 text-sm text-zinc-500">
                        <li><Link href="#" className="hover:text-cyan-400 transition-colors">About Us</Link></li>
                        <li><Link href="#" className="hover:text-cyan-400 transition-colors">Careers</Link></li>
                        <li><Link href="#" className="hover:text-cyan-400 transition-colors">Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-4">Connect</h3>
                    <div className="flex gap-4">
                        <Link href="#" className="text-zinc-500 hover:text-white transition-colors"><Twitter size={20} /></Link>
                        <Link href="#" className="text-zinc-500 hover:text-white transition-colors"><Github size={20} /></Link>
                        <Link href="#" className="text-zinc-500 hover:text-white transition-colors"><Linkedin size={20} /></Link>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-xs text-zinc-600">
                © {new Date().getFullYear()} TrendHub. All rights reserved.
            </div>
        </footer>
    );
};
