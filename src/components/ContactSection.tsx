"use client";

import React from "react";
import { ShimmerButton } from "./ui/ShimmerButton";
import { Mail, Clock, Linkedin, Send } from "lucide-react";
import { motion } from "framer-motion";

export const ContactSection = () => {
    return (
        <section id="contact" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16">

                    {/* Left: Info */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-4xl font-bold text-white mb-4">Let's Discuss Your Project</h2>
                            <p className="text-zinc-400 text-lg">
                                Ready to optimize your business? Fill out the form and our team will get back to you with a tailored plan.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {/* Email Card */}
                            <motion.div
                                whileHover={{ x: 5 }}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-4 group hover:border-cyan-500/30 transition-colors"
                            >
                                <div className="p-3 rounded-xl bg-cyan-900/20 text-cyan-400 group-hover:scale-110 transition-transform">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Email Us</p>
                                    <p className="text-white text-lg font-medium">contact@trendhub.uk</p>
                                </div>
                            </motion.div>

                            {/* Response Time Card */}
                            <motion.div
                                whileHover={{ x: 5 }}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-4 group hover:border-cyan-500/30 transition-colors"
                            >
                                <div className="p-3 rounded-xl bg-cyan-900/20 text-cyan-400 group-hover:scale-110 transition-transform">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Response Time</p>
                                    <div className="flex items-center gap-2">
                                        <span className="text-white text-lg font-medium">Within 24 hours</span>
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                        </span>
                                    </div>
                                </div>
                            </motion.div>

                            {/* LinkedIn Card */}
                            <motion.div
                                whileHover={{ x: 5 }}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-4 group hover:border-cyan-500/30 transition-colors"
                            >
                                <div className="p-3 rounded-xl bg-cyan-900/20 text-cyan-400 group-hover:scale-110 transition-transform">
                                    <Linkedin size={24} />
                                </div>
                                <div>
                                    <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Social</p>
                                    <p className="text-white text-lg font-medium">Connect on LinkedIn</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div className="bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-[50px] pointer-events-none" />

                        <form className="space-y-6 relative z-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-zinc-400">Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-zinc-600"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-zinc-400">Email</label>
                                    <input
                                        type="email"
                                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-zinc-600"
                                        placeholder="john@company.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-zinc-400">Company</label>
                                <input
                                    type="text"
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-zinc-600"
                                    placeholder="TrendHub Inc."
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-zinc-400">Service Type</label>
                                    <select className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all appearance-none">
                                        <option className="bg-zinc-900">Data Analysis</option>
                                        <option className="bg-zinc-900">Automation</option>
                                        <option className="bg-zinc-900">Excel Solution</option>
                                        <option className="bg-zinc-900">Consulting</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-zinc-400">Budget Range</label>
                                    <select className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all appearance-none">
                                        <option className="bg-zinc-900">$1k - $5k</option>
                                        <option className="bg-zinc-900">$5k - $10k</option>
                                        <option className="bg-zinc-900">$10k+</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-zinc-400">Description</label>
                                <textarea
                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-zinc-600 h-32 resize-none"
                                    placeholder="Tell us about your project goals..."
                                />
                            </div>

                            <button className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2 group">
                                Send Inquiry <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};
