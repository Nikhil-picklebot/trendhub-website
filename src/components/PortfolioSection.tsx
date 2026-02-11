"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const projects = [
    {
        id: 1,
        category: "Data Analysis",
        title: "Retail Performance Dashboard",
        description: "Real-time sales tracking across 500+ locations with predictive inventory modeling.",
    },
    {
        id: 2,
        category: "Automation",
        title: "HR Onboarding Pipeline",
        description: "Automated document generation and email workflows reducing manual effort by 80%.",
    },
    {
        id: 3,
        category: "Excel Solutions",
        title: "Financial Modeling Suite",
        description: "Complex macro-enabled toolkit for 5-year financial projections and scenario analysis.",
    },
    {
        id: 4,
        category: "Consulting",
        title: "Supply Chain Optimization",
        description: "Strategic overhaul of logistics data flow resulting in 15% cost reduction.",
    },
    {
        id: 5,
        category: "Data Analysis",
        title: "Customer Sentiment Engine",
        description: "NLP-driven analysis of customer feedback for a major e-commerce platform.",
    },
    {
        id: 6,
        category: "Automation",
        title: "Invoice Processing Bot",
        description: "OCR integration to automatically extract and process vendor invoices.",
    },
];

const categories = ["All Projects", "Data Analysis", "Automation", "Excel Solutions", "Consulting"];

export const PortfolioSection = () => {
    const [activeCategory, setActiveCategory] = useState("All Projects");

    const filteredProjects = projects.filter(
        (project) => activeCategory === "All Projects" || project.category === activeCategory
    );

    return (
        <section id="portfolio" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16 text-center space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                        Selected Work
                    </h2>
                    <p className="text-zinc-400">
                        Explore how we've helped businesses transform operations.
                    </p>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={cn(
                                "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border",
                                activeCategory === category
                                    ? "bg-cyan-500/10 border-cyan-500 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                                    : "bg-white/5 border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white"
                            )}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence>
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                key={project.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                whileHover={{ y: -5 }}
                                className="group relative p-8 rounded-2xl bg-zinc-900/50 border border-white/10 backdrop-blur-md hover:border-cyan-500/30 transition-colors"
                            >
                                <div className="mb-4 text-xs font-medium text-cyan-500 uppercase tracking-wider">
                                    {project.category}
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                                    {project.description}
                                </p>

                                <div className="flex items-center gap-2 text-sm font-medium text-white group-hover:text-cyan-400 transition-colors cursor-pointer">
                                    View Case Study <ArrowUpRight className="w-4 h-4" />
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};
