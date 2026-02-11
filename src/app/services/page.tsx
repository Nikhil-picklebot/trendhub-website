"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { motion } from "framer-motion";
import { BarChart3, Bot, FileSpreadsheet, Briefcase, CheckCircle2 } from "lucide-react";
import { ShimmerButton } from "@/components/ui/ShimmerButton";

const servicesList = [
    {
        title: "Data Analysis & Insights",
        description: "Transform raw data into actionable insights.",
        points: ["Statistical Analysis", "Data Visualization", "Performance Metrics"],
        icon: BarChart3,
        color: "from-blue-500 to-cyan-500",
    },
    {
        title: "Process Automation",
        description: "Streamline operations with custom automation solutions.",
        points: ["Workflow Automation", "Report Generation", "Task Scheduling"],
        icon: Bot,
        color: "from-purple-500 to-pink-500",
    },
    {
        title: "Excel Solutions",
        description: "Custom spreadsheets, macros, and tools.",
        points: ["Advanced Formulas", "Custom Macros", "Dashboards"],
        icon: FileSpreadsheet,
        color: "from-green-500 to-emerald-500",
    },
    {
        title: "Business Consulting",
        description: "Strategic guidance to optimize processes.",
        points: ["Strategy Development", "Process Optimization"],
        icon: Briefcase,
        color: "from-orange-500 to-red-500",
    },
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-zinc-950 relative selection:bg-cyan-500/30">
            <Navbar />

            {/* Page Header */}
            <section className="pt-40 pb-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/30 via-zinc-950/80 to-zinc-950 pointer-events-none" />
                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-bold text-white mb-6"
                    >
                        Our Expertise <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                            Comprehensive Solutions
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-zinc-400 max-w-2xl mx-auto"
                    >
                        Comprehensive data solutions tailored for you.
                    </motion.p>
                </div>
            </section>

            {/* Zig-Zag Services List */}
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto space-y-32">
                    {servicesList.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className={`flex flex-col md:flex-row gap-12 items-center ${index % 2 === 1 ? "md:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Content Card */}
                            <div className="flex-1 w-full">
                                <div className="p-8 md:p-12 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden group hover:border-white/20 transition-colors">
                                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.color}`} />

                                    <div className="mb-6 w-16 h-16 rounded-2xl bg-zinc-900 flex items-center justify-center border border-white/10 shadow-lg">
                                        <service.icon className="w-8 h-8 text-white" />
                                    </div>

                                    <h3 className="text-3xl font-bold text-white mb-4">{service.title}</h3>
                                    <p className="text-zinc-400 text-lg mb-8">{service.description}</p>

                                    <ul className="space-y-3">
                                        {service.points.map((point, i) => (
                                            <li key={i} className="flex items-center gap-3 text-zinc-300">
                                                <CheckCircle2 className="w-5 h-5 text-cyan-500" />
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Abstract Graphic */}
                            <div className="flex-1 w-full flex justify-center relative">
                                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20 blur-[100px] rounded-full`} />
                                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border border-white/10 bg-zinc-900/50 backdrop-blur-md flex items-center justify-center animate-[float_6s_ease-in-out_infinite]">
                                    <service.icon className="w-32 h-32 text-white/20" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            <ProcessTimeline />

            {/* CTA Section */}
            <section className="py-32 px-6">
                <div className="max-w-5xl mx-auto text-center bg-gradient-to-br from-zinc-900 to-black rounded-[3rem] p-12 md:p-20 border border-white/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-900/20 blur-[120px] rounded-full pointer-events-none" />

                    <div className="relative z-10 space-y-8">
                        <h2 className="text-4xl md:text-5xl font-bold text-white">Ready to streamline your business?</h2>
                        <p className="text-xl text-zinc-400">Join the future of intelligence and automation today.</p>
                        <div className="flex justify-center">
                            <ShimmerButton text="Book a Consultation" className="scale-125" />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
