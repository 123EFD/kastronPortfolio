import { useRef, useState } from "react";
import { Code, Cpu, Layout, FileText, Send, Terminal } from "lucide-react";
import { m, AnimatePresence, useScroll, useSpring } from "motion/react";
import { PixelCyberDino } from "./PixelWorldSprites";

const DISCIPLINE_CHAPTERS = [
    {
        id: "01",
        code: "MOD_FULLSTACK",
        title: "FULL-STACK ARCHITECTURE",
        icon: Code,
        description:
            "Building scalable web applications and REST APIs using modern toolchains like React, Next.js, Node.js, FastAPI, and PostgreSQL.",
        metrics: ["REST & WebSockets", "Auth & RLS", "Modular Clean Code"],
    },
    {
        id: "02",
        code: "MOD_INTERACTIVE",
        title: "INTERACTIVE UI & SYSTEMS",
        icon: Layout,
        description:
            "Designing high-contrast, responsive interfaces with game-inspired feedback, spring choreography, and accessible micro-interactions.",
        metrics: ["60fps Motion", "Design Systems", "Game Loops & Unity"],
    },
    {
        id: "03",
        code: "MOD_AI_DATA",
        title: "AI & AUTOMATION PIPELINES",
        icon: Cpu,
        description:
            "Integrating LLMs, document parsing engines, and telemetry streams (Supabase, Groq, HuggingFace, Prometheus) into production workflows.",
        metrics: ["LLM Inference", "PDF Extraction", "Real-Time Diagnostics"],
    },
];

export const AboutSection = () => {
    const railRef = useRef(null);
    const [isMinimized, setIsMinimized] = useState(false);
    const [isExpandedSpecs, setIsExpandedSpecs] = useState(false);
    const [lockNotice, setLockNotice] = useState(false);
    const [activeChapter, setActiveChapter] = useState("01");

    const { scrollYProgress } = useScroll({
        target: railRef,
        offset: ["start 75%", "end 55%"],
    });
    const railScaleY = useSpring(scrollYProgress, { stiffness: 220, damping: 28 });

    const handleProtectedClose = () => {
        setLockNotice(true);
        setTimeout(() => setLockNotice(false), 1800);
    };

    return (
        <section
            id="about"
            style={{ backgroundColor: "var(--zone-about)" }}
            className="py-24 px-4 relative overflow-x-clip pixel-tile-arcade"
        >
            {/* Left-Edge 8-Bit Pixel Cyber-Dino Sprite (Tribute to TBD 8-bit reference) */}
            <m.div
                initial={{ x: -24, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="hidden xl:block absolute left-0 bottom-12 w-32 2xl:w-40 -translate-x-3 pointer-events-none z-0"
            >
                <PixelCyberDino className="w-full h-auto" />
            </m.div>

            <div className="container mx-auto max-w-5xl relative z-10">
                {/* Section Header */}
                <m.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    className="text-center mb-16"
                >
                    <div className="pixel-badge mb-3 text-primary">
                        [ PLAYER_PROFILE // DATA_SHEET ]
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold font-pixel text-foreground">
                        ABOUT <span className="pixel-highlight">&lt;ME&gt;</span>
                    </h2>
                    <p className="font-mono text-sm text-foreground/85 font-medium mt-4 max-w-xl mx-auto">
                        Engineering philosophy, core technical pillars, and interactive operator dossier.
                    </p>
                </m.div>

                {/* Gold Front Sticky Split-Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
                    {/* Left Column: Sticky Pinned Terminal Bio Window */}
                    <m.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        className="md:col-span-5 md:sticky md:top-24 pixel-box"
                    >
                        {/* Interactive Retro Window Header */}
                        <div className="bg-secondary px-4 py-2 border-b-2 border-border flex items-center justify-between">
                            <span className="font-pixel text-xs text-foreground font-bold flex items-center gap-1.5">
                                <span className="w-2 h-2 bg-primary inline-block animate-pulse" />
                                PROFILE_OVERVIEW.DAT
                            </span>
                            <div className="flex items-center gap-1.5 font-mono text-xs select-none">
                                <button
                                    type="button"
                                    onClick={() => setIsMinimized((prev) => !prev)}
                                    title={isMinimized ? "Restore terminal" : "Minimize terminal"}
                                    aria-label={isMinimized ? "Restore terminal" : "Minimize terminal"}
                                    className="w-5 h-5 border border-border bg-card hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors cursor-pointer"
                                >
                                    _
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsMinimized(false);
                                        setIsExpandedSpecs((prev) => !prev);
                                    }}
                                    title="Toggle operator telemetry specs"
                                    aria-label="Toggle operator telemetry specs"
                                    className={`w-5 h-5 border border-border flex items-center justify-center transition-colors cursor-pointer ${
                                        isExpandedSpecs
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-card hover:bg-primary hover:text-primary-foreground"
                                    }`}
                                >
                                    □
                                </button>
                                <button
                                    type="button"
                                    onClick={handleProtectedClose}
                                    title="System process protected"
                                    aria-label="Close terminal"
                                    className="w-5 h-5 border border-border bg-card hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-colors cursor-pointer"
                                >
                                    ×
                                </button>
                            </div>
                        </div>

                        {/* Lock Notice Banner */}
                        <AnimatePresence>
                            {lockNotice && (
                                <m.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden bg-accent/15 border-b border-accent px-4 py-1.5 font-mono text-[11px] text-accent flex items-center gap-2"
                                >
                                    <Terminal size={12} />
                                    <span>[SYS_PROTECTED]: CORE_BIO_PROCESS CANNOT BE TERMINATED</span>
                                </m.div>
                            )}
                        </AnimatePresence>

                        {/* Collapsible Terminal Body */}
                        <AnimatePresence initial={false}>
                            {!isMinimized ? (
                                <m.div
                                    key="bio-body"
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                                    className="overflow-hidden"
                                >
                                    <div className="p-6 space-y-5 text-left font-mono">
                                        <div className="flex items-center justify-between gap-2">
                                            <h3 className="text-xl font-bold font-pixel text-foreground">
                                                KAS // SOFTWARE ENGINEER
                                            </h3>
                                            <span className="font-pixel text-[10px] px-1.5 py-0.5 bg-primary/12 border border-primary/50 text-primary">
                                                CH_{activeChapter}
                                            </span>
                                        </div>

                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            Hello! I&apos;m Kas, a Software Engineering student passionate about building{" "}
                                            <span className="px-1 bg-[#38e8ff]/45 dark:bg-primary/20 text-foreground font-semibold">
                                                performant web applications
                                            </span>
                                            , game systems, and exploring modern frameworks.
                                        </p>

                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            I love translating complex problems into{" "}
                                            <span className="px-1 bg-[#38e8ff]/45 dark:bg-primary/20 text-foreground font-semibold">
                                                snappy, user-centric software
                                            </span>
                                            . My technical interests span full-stack web platforms, machine learning pipelines,
                                            and game development with Unity and web canvas engines.
                                        </p>

                                        {/* Expandable Operator Telemetry Drawer (via □ button) */}
                                        <AnimatePresence>
                                            {isExpandedSpecs && (
                                                <m.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="p-3 bg-secondary/70 border border-border text-xs space-y-1.5">
                                                        <div className="font-pixel text-[10px] text-primary mb-1">
                                                            // EXTENDED_TELEMETRY.JSON
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-muted-foreground">DISCIPLINE:</span>
                                                            <span className="text-foreground font-semibold">Software Engineering</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-muted-foreground">TIMEZONE:</span>
                                                            <span className="text-foreground font-semibold">Malaysia (UTC+8)</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-muted-foreground">MODE:</span>
                                                            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Open for July Intake</span>
                                                        </div>
                                                    </div>
                                                </m.div>
                                            )}
                                        </AnimatePresence>

                                        <div className="pt-4 border-t-2 border-border/60 flex flex-wrap gap-3">
                                            <a
                                                href="#contact"
                                                className="pixel-btn pixel-btn-primary gap-1.5 text-xs"
                                            >
                                                <Send size={14} />
                                                [CONTACT_ME]
                                            </a>

                                            <a
                                                href="/resume.pdf"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="pixel-btn gap-1.5 text-xs"
                                            >
                                                <FileText size={14} />
                                                [ACCESS_RESUME_PDF]
                                            </a>
                                        </div>
                                    </div>
                                </m.div>
                            ) : (
                                <m.div
                                    key="bio-minimized"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="px-4 py-3 font-mono text-xs text-muted-foreground flex items-center justify-between"
                                >
                                    <span>[TERMINAL_MINIMIZED]</span>
                                    <button
                                        type="button"
                                        onClick={() => setIsMinimized(false)}
                                        className="font-pixel text-primary hover:underline cursor-pointer"
                                    >
                                        [RESTORE]
                                    </button>
                                </m.div>
                            )}
                        </AnimatePresence>
                    </m.div>

                    {/* Right Column: Scroll-Illuminated Circuit Rail + Staggered Discipline Chapters */}
                    <div ref={railRef} className="md:col-span-7 relative pl-6 sm:pl-8 space-y-7">
                        {/* Vertical Circuit Track */}
                        <div className="absolute left-1.5 sm:left-2 top-3 bottom-3 w-[2px] bg-border/50" />
                        <m.div
                            style={{ scaleY: railScaleY }}
                            className="absolute left-1.5 sm:left-2 top-3 bottom-3 w-[2px] bg-border dark:bg-primary origin-top"
                        />

                        {DISCIPLINE_CHAPTERS.map((chapter, idx) => {
                            const Icon = chapter.icon;
                            const isCurrent = activeChapter === chapter.id;

                            return (
                                <div key={chapter.id} className="relative">
                                    {/* Circuit Node Connector on Left Rail */}
                                    <span
                                        aria-hidden="true"
                                        className={`absolute -left-[22px] sm:-left-[28px] top-7 w-3 h-3 border-2 z-10 transition-colors ${
                                            isCurrent
                                                ? "bg-[#38e8ff] dark:bg-primary border-border shadow-[2px_2px_0_0_var(--border)]"
                                                : "bg-card border-border"
                                        }`}
                                    />

                                    <m.div
                                        initial={{ opacity: 0, y: 24 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        onViewportEnter={() => setActiveChapter(chapter.id)}
                                        onMouseEnter={() => setActiveChapter(chapter.id)}
                                        viewport={{ once: true, margin: "-60px" }}
                                        transition={{ delay: idx * 0.08 }}
                                        whileHover={{ x: 5 }}
                                        className="pixel-box p-6 text-left relative overflow-hidden group transition-colors"
                                    >
                                        {/* Subtle Radar Scan Beam on Hover */}
                                        <div
                                            aria-hidden="true"
                                            className="radar-sweep-beam pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-primary/10 to-transparent opacity-0"
                                        />

                                        {/* Chapter Top Meta Bar */}
                                        <div className="flex items-center justify-between mb-3 font-mono text-[11px]">
                                            <span className="font-pixel text-primary">
                                                [CHAPTER_{chapter.id} // {chapter.code}]
                                            </span>
                                            <span
                                                className={`w-2 h-2 transition-colors ${
                                                    isCurrent ? "bg-primary animate-pulse" : "bg-border"
                                                }`}
                                            />
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div
                                                className={`p-2.5 border-2 transition-colors shrink-0 ${
                                                    isCurrent
                                                        ? "bg-primary text-primary-foreground border-border"
                                                        : "bg-primary/10 border-border text-primary"
                                                }`}
                                            >
                                                <Icon className="h-5 w-5" />
                                            </div>
                                            <div className="space-y-3">
                                                <h4 className="font-pixel text-base md:text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                                                    {chapter.title}
                                                </h4>
                                                <p className="font-mono text-xs md:text-sm text-muted-foreground leading-relaxed">
                                                    {chapter.description}
                                                </p>

                                                {/* Capability Sub-Chips */}
                                                <div className="flex flex-wrap gap-1.5 pt-1">
                                                    {chapter.metrics.map((metric) => (
                                                        <span
                                                            key={metric}
                                                            className="font-mono text-[10px] px-2 py-0.5 bg-secondary border border-border text-foreground"
                                                        >
                                                            + {metric}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </m.div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};
