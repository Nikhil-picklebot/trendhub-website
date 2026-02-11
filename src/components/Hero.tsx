"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShimmerButton } from "./ui/ShimmerButton";
import { ArrowRight, BarChart3, PieChart, TrendingUp } from "lucide-react";

export const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full opacity-50 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center w-full z-10">
                {/* Left: Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-8"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-medium backdrop-blur-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                        </span>
                        Accepting New Projects
                    </div>

                    <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-white leading-[1.1]">
                        Transform Your <br />
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
                            Data Into Success
                        </span>
                    </h1>

                    <p className="text-lg text-zinc-400 max-w-lg leading-relaxed">
                        Professional data analysis, automation, and Excel solutions to drive your business forward. We turn complexity into clarity.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <ShimmerButton text="Start Your Project" />
                        <button className="px-6 py-3 rounded-full text-white font-medium hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                            View Portfolio <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    <div className="pt-8 flex items-center gap-8 border-t border-white/5">
                        <div>
                            <h4 className="text-3xl font-bold text-white">200+</h4>
                            <p className="text-zinc-500 text-sm">Successful Projects</p>
                        </div>
                        <div>
                            <h4 className="text-3xl font-bold text-white">10+</h4>
                            <p className="text-zinc-500 text-sm">Years Experience</p>
                        </div>
                    </div>
                </motion.div>

                {/* Right: Abstract Visualization */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative hidden lg:block"
                >
                    {/* Floating Live Chart Card */}
                    <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="relative z-20 bg-zinc-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-8 w-full max-w-lg ml-auto shadow-2xl shadow-cyan-900/20 overflow-hidden"
                    >
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
                                    <TrendingUp />
                                </div>
                                <div>
                                    <h3 className="text-white font-medium">Live Market Trends</h3>
                                    <p className="text-xs text-zinc-500">Real-time data stream</p>
                                </div>
                            </div>
                            <div className="flex gap-2 text-xs">
                                <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-zinc-400">1H</span>
                                <span className="px-2 py-1 rounded-md bg-cyan-500/20 border border-cyan-500/20 text-cyan-400">1D</span>
                                <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-zinc-400">1W</span>
                            </div>
                        </div>

                        {/* Animated SVG Chart */}
                        <div className="relative h-48 w-full">
                            <svg className="w-full h-full overflow-visible" viewBox="0 0 300 150" fill="none">
                                {/* Grid Lines */}
                                <line x1="0" y1="150" x2="300" y2="150" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                                <line x1="0" y1="100" x2="300" y2="100" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                                <line x1="0" y1="50" x2="300" y2="50" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />

                                {/* Gradient Definition */}
                                <defs>
                                    <linearGradient id="gradient-chart" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="rgba(6, 182, 212, 0.4)" />
                                        <stop offset="100%" stopColor="rgba(6, 182, 212, 0)" />
                                    </linearGradient>
                                </defs>

                                {/* Filled Area under the curve */}
                                <motion.path
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                    d="M0 150 L0 100 Q 50 50, 100 80 T 200 60 T 300 30 L 300 150 Z"
                                    fill="url(#gradient-chart)"
                                />

                                {/* The Line */}
                                <motion.path
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 2, ease: "easeInOut" }}
                                    d="M0 100 Q 50 50, 100 80 T 200 60 T 300 30"
                                    stroke="cyan"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    filter="drop-shadow(0 0 4px rgba(6, 182, 212, 0.5))"
                                />

                                {/* Floating Tooltip Point */}
                                <motion.g
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5, delay: 2 }}
                                >
                                    <circle cx="300" cy="30" r="4" fill="white" stroke="cyan" strokeWidth="2" />
                                    <circle cx="300" cy="30" r="12" fill="cyan" opacity="0.2">
                                        <animate attributeName="r" values="4;12;4" dur="2s" repeatCount="indefinite" />
                                        <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
                                    </circle>
                                </motion.g>
                            </svg>

                            {/* Tooltip Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 2.2 }}
                                className="absolute top-0 right-0 transform -translate-y-full translate-x-4 bg-zinc-800 border border-white/10 px-3 py-1.5 rounded-lg shadow-xl"
                            >
                                <span className="text-cyan-400 font-bold">+245%</span>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Floating Elements Background */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rounded-full z-10 border-dashed"
                    />
                </motion.div>
            </div>
        </section>
    );
};
