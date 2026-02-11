"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Lightbulb, Compass, Cog, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
    {
        title: "Discovery",
        description: "We dive deep into your existing data ecosystem to identify bottlenecks and opportunities.",
        icon: Compass,
    },
    {
        title: "Strategy",
        description: "Our experts architect a tailored solution blueprint aligned with your business KPIs.",
        icon: Lightbulb,
    },
    {
        title: "Implementation",
        description: "Agile development of automation scripts, dashboards, and analytical models.",
        icon: Cog,
    },
    {
        title: "Optimization",
        description: "Continuous monitoring and refinement to ensure maximum efficiency and ROI.",
        icon: Rocket,
    },
];

export const ProcessTimeline = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Animate line width based on scroll
    const lineWidth = useTransform(scrollYProgress, [0.1, 0.6], ["0%", "100%"]);

    return (
        <section ref={containerRef} className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">How We Work</h2>
                    <p className="text-zinc-400 max-w-2xl mx-auto">
                        A proven 4-step methodology to transform your business operations.
                    </p>
                </div>

                <div className="relative">
                    {/* Base Line */}
                    <div className="absolute top-12 left-0 w-full h-1 bg-white/10 hidden md:block" />

                    {/* Animated Glowing Line */}
                    <motion.div
                        style={{ width: lineWidth }}
                        className="absolute top-12 left-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 shadow-[0_0_15px_rgba(6,182,212,0.5)] hidden md:block"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                viewport={{ once: true }}
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="w-24 h-24 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center mb-6 relative z-10 group-hover:border-cyan-500/50 transition-colors shadow-xl">
                                    <div className="absolute inset-0 bg-cyan-500/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                                    <step.icon size={32} className="text-zinc-400 group-hover:text-cyan-400 transition-colors relative z-10" />

                                    {/* Number Badge */}
                                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center text-sm font-bold text-white">
                                        {index + 1}
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
