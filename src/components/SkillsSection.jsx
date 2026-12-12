import { useState } from "react";
import { m, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

const skillCategories = [
    { id: "all", label: "ALL_ITEMS" },
    { id: "frontend", label: "FRONTEND" },
    { id: "backend", label: "BACKEND" },
    { id: "ai_data", label: "AI_&_DATA" },
    { id: "tools", label: "TOOLS_&_ENGINE" },
];

const skills = [
    // Frontend
    { name: "React", category: "frontend", desc: "Component Architecture, Hooks, State", tag: "CORE", pips: 4 },
    { name: "TypeScript", category: "frontend", desc: "Strict Types, Interfaces, Tooling", tag: "CORE", pips: 4 },
    { name: "Next.js", category: "frontend", desc: "SSR, SSG, App Router, Full-Stack", tag: "FRAMEWORK", pips: 3 },
    { name: "Tailwind CSS", category: "frontend", desc: "Design Systems, Responsive, v4", tag: "STYLING", pips: 4 },
    { name: "HTML5 / Canvas", category: "frontend", desc: "Semantic Markup, 2D Rendering", tag: "GRAPHICS", pips: 3 },
    { name: "JavaScript (ES6+)", category: "frontend", desc: "Async/Await, DOM, Event Loop", tag: "CORE", pips: 4 },

    // Backend
    { name: "Node.js / Express", category: "backend", desc: "RESTful APIs, Middleware, Auth", tag: "RUNTIME", pips: 3 },
    { name: "Python / FastAPI", category: "backend", desc: "Async Endpoints, Pydantic, ML", tag: "BACKEND", pips: 4 },
    { name: "PostgreSQL", category: "backend", desc: "Relational Modeling, Indexing, SQL", tag: "DATABASE", pips: 3 },
    { name: "Supabase", category: "backend", desc: "Auth, RLS, Edge Functions, Postgres", tag: "BAAS", pips: 4 },

    // AI & Data
    { name: "Groq & HuggingFace", category: "ai_data", desc: "LLM Inference, Model Pipelines", tag: "AI_LLM", pips: 4 },
    { name: "PDF AI Analysis", category: "ai_data", desc: "Document Parsing, Information Extraction", tag: "PIPELINE", pips: 3 },
    { name: "Streamlit / Plotly", category: "ai_data", desc: "Data Viz, Interactive Dashboards", tag: "ANALYTICS", pips: 3 },

    // Tools & Game Engines
    { name: "Unity & C#", category: "tools", desc: "2D/3D Game Loops, Physics, Mechanics", tag: "GAME_DEV", pips: 3 },
    { name: "Git & GitHub", category: "tools", desc: "Branching, CI/CD, Content Pipelines", tag: "DEV_OPS", pips: 4 },
    { name: "Docker", category: "tools", desc: "Containerization, Microservices", tag: "DEVOPS", pips: 3 },
    { name: "Vite / Modern Tooling", category: "tools", desc: "Fast Bundling, Polyfills, Plugins", tag: "BUILD", pips: 4 },
];

const SkillSlotCard = ({ skill, index }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <m.div
            layout
            initial={{ opacity: 0, scale: 0.92, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.14 } }}
            transition={{
                layout: { type: "spring", stiffness: 400, damping: 30 },
                opacity: { duration: 0.2 },
            }}
            whileHover={{ y: -4 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="pixel-box p-4 text-left relative overflow-hidden group hover:border-primary transition-colors"
        >
            {/* Subtle Radar Sweep on Hover */}
            <div
                aria-hidden="true"
                className="radar-sweep-beam pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-primary/10 to-transparent opacity-0"
            />

            <div className="flex items-center justify-between mb-2 relative z-10">
                <span className="font-mono text-[10px] text-muted-foreground uppercase">
                    SLOT_{String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-pixel text-[10px] px-1.5 py-0.5 bg-primary/10 border border-border group-hover:border-primary text-primary transition-colors">
                    {skill.tag}
                </span>
            </div>

            <h3 className="font-pixel text-base font-bold text-foreground group-hover:text-primary transition-colors relative z-10">
                {skill.name}
            </h3>

            <p className="font-mono text-xs text-muted-foreground mt-1.5 leading-relaxed relative z-10">
                {skill.desc}
            </p>

            {/* Sequential Animated 8-bit Power Pips */}
            <div className="flex items-center gap-1.5 mt-3 pt-2.5 border-t border-border/50 text-[10px] relative z-10">
                {[0, 1, 2, 3].map((pipIdx) => {
                    const isLit = isHovered || pipIdx < skill.pips;
                    return (
                        <m.span
                            key={pipIdx}
                            initial={{ opacity: 0.2, scale: 0.7 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.08 + pipIdx * 0.06 }}
                            className={cn(
                                "inline-block w-2.5 h-2.5 border border-border transition-colors duration-150",
                                isLit
                                    ? isHovered
                                        ? "bg-accent border-accent"
                                        : "bg-primary border-border"
                                    : "bg-muted/60"
                            )}
                        />
                    );
                })}
                <span
                    className={cn(
                        "ml-auto font-mono text-[10px] transition-colors",
                        isHovered ? "text-accent font-bold" : "text-muted-foreground"
                    )}
                >
                    {isHovered ? "OVERDRIVE" : "READY"}
                </span>
            </div>
        </m.div>
    );
};

export const SkillsSection = () => {
    const [activeCategory, setActiveCategory] = useState("all");

    const filteredSkills = skills.filter(
        (skill) => activeCategory === "all" || skill.category === activeCategory
    );

    const getCategoryCount = (catId) =>
        catId === "all"
            ? skills.length
            : skills.filter((s) => s.category === catId).length;

    return (
        <section
            id="skills"
            style={{ backgroundColor: "var(--zone-skills)" }}
            className="py-24 px-4 relative pixel-tile-turf"
        >
            <div className="container mx-auto max-w-5xl">
                {/* Section Header */}
                <m.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    className="text-center mb-12"
                >
                    <div className="pixel-badge mb-3 text-primary">
                        [ INVENTORY_MATRIX // TECH_TREE ]
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold font-pixel text-foreground">
                        SKILLS &amp; <span className="pixel-highlight">&lt;LOADOUT&gt;</span>
                    </h2>
                    <p className="font-mono text-sm text-foreground/85 font-medium mt-4 max-w-lg mx-auto">
                        Equipped tools, frameworks, and runtime environments deployed across production &amp; side projects.
                    </p>
                </m.div>

                {/* Filter Tabs with Shared-Layout Sliding Active Pill */}
                <div className="flex flex-wrap justify-center gap-2.5 mb-12">
                    {skillCategories.map((cat) => {
                        const isActive = activeCategory === cat.id;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={cn(
                                    "relative pixel-btn text-xs py-1.5 px-3 font-pixel uppercase transition-colors overflow-hidden",
                                    isActive
                                        ? "text-primary-foreground border-border"
                                        : "bg-card text-foreground hover:text-primary"
                                )}
                            >
                                {isActive && (
                                    <m.span
                                        layoutId="skills-active-tab"
                                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                                        className="absolute inset-0 bg-primary z-0"
                                    />
                                )}
                                <span className="relative z-10 flex items-center gap-1.5">
                                    <span>[{cat.label}]</span>
                                    <span
                                        className={cn(
                                            "font-mono text-[10px]",
                                            isActive ? "opacity-90" : "text-muted-foreground"
                                        )}
                                    >
                                        {getCategoryCount(cat.id)}
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* 8-bit FLIP Animated Inventory Slot Grid */}
                <m.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredSkills.map((skill, index) => (
                            <SkillSlotCard
                                key={skill.name}
                                skill={skill}
                                index={index}
                            />
                        ))}
                    </AnimatePresence>
                </m.div>
            </div>
        </section>
    );
};
