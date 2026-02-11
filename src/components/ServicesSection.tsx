"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    BarChart3,
    Bot,
    FileSpreadsheet,
    Briefcase,
    CheckCircle2,
    ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ShimmerButton } from "./ui/ShimmerButton";

const services = [
    {
        title: "Data Analysis & Insights",
        description: "Transform raw data into actionable insights.",
        icon: BarChart3,
        features: ["Statistical Analysis", "Data Visualization", "Performance Metrics", "Trend Analysis"],
        className: "md:col-span-2",
    },
    {
        title: "Process Automation",
        description: "Streamline operations with custom automation solutions.",
        icon: Bot,
        features: ["Workflow Automation", "Data Processing", "Report Generation", "Task Scheduling"],
        className: "md:col-span-1",
    },
    {
        title: "Excel Solutions",
        description: "Custom spreadsheets, macros, and tools.",
        icon: FileSpreadsheet,
        features: ["Advanced Formulas", "Custom Macros", "Dashboard Creation", "Data Modeling"],
        className: "md:col-span-1",
    },
    {
        title: "Business Consulting",
        description: "Strategic guidance to optimize processes.",
        icon: Briefcase,
        features: ["Strategy Development", "Process Optimization", "Training & Support", "Best Practices"],
        className: "md:col-span-2",
    },
];

export const ServicesSection = () => {
    return (
        <section id="services" className="py-24 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-900/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="mb-20 text-center space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                        Intelligence & Automation at Scale
                    </h2>
                    <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
                        Expert data services for your business. From analysis to automation, we provide the expertise you need.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{
                                y: -5,
                                borderColor: "rgba(6, 182, 212, 0.5)" // cyan-500/50
                            }}
                            className={cn(
                                "group relative p-8 rounded-2xl bg-zinc-900/50 border border-white/10 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between shadow-2xl shadow-black/50",
                                service.className
                            )}
                        >
                            {/* Hover Inner Glow */}
                            <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />

                            <div className="relative z-10">
                                <div className="mb-6 inline-flex p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/20 text-cyan-400 group-hover:scale-110 group-hover:text-cyan-300 transition-all duration-300">
                                    <service.icon size={32} />
                                </div>

                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                                    {service.title}
                                </h3>

                                <p className="text-zinc-400 mb-8 leading-relaxed">
                                    {service.description}
                                </p>

                                <ul className="space-y-3">
                                    {service.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                                            <CheckCircle2 className="w-5 h-5 text-cyan-500 shrink-0" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="rounded-3xl bg-zinc-900/80 border border-white/10 p-12 text-center relative overflow-hidden backdrop-blur-md">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-blue-500/10 pointer-events-none" />
                    <div className="relative z-10 space-y-8">
                        <h3 className="text-3xl font-bold text-white">Ready to Get Started?</h3>
                        <p className="text-zinc-400 max-w-xl mx-auto">
                            Let's discuss how we can transform your data into a competitive advantage.
                        </p>
                        <ShimmerButton text="Get Free Consultation" className="scale-110" />
                    </div>
                </div>
            </div>
        </section>
    );
};
