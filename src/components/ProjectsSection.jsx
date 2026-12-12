import { useRef, useState, useEffect } from "react";
import { ExternalLink, Github, ArrowRight, Gamepad2, Brain, Sparkles, Activity, Terminal, Cpu, X } from "lucide-react";
import { m, AnimatePresence, useMotionValue, useSpring, useTransform } from "motion/react";

const projects = [
    {
        id: 1,
        missionId: "MISSION_01",
        title: "Flappytron",
        status: "COMPLETED",
        description: "An arcade evolution of the classic Flappy Bird built with Unity. Engineered responsive input polling, audio triggers, custom physics curves, and high-score persistence.",
        image: "/projects/flappytron.png?v=2",
        tags: ["Unity", "C#", "Game Physics", "Audio FX"],
        demoUrl: "https://khytron.itch.io/kastron",
        githubUrl: "https://github.com/Khytron/Flappytron.git",
        icon: Gamepad2,
        archSpecs: [
            "Frame-independent rigidbody gravity & impulse curves",
            "Event-driven SFX trigger bus for collision & score ticks",
            "Local state serialization for persistent arcade high-scores"
        ]
    },
    {
        id: 2,
        missionId: "MISSION_02",
        title: "Booklonian AI",
        status: "LIVE",
        description: "An AI-driven learning companion platform enabling users to create topic-focused conversational agents. Integrated Clerk authentication, Supabase backend, and Vapi audio pipelines.",
        image: "/projects/booklonian.png?v=2",
        tags: ["Next.js", "React", "Clerk", "Supabase", "Vapi", "Tailwind"],
        demoUrl: "https://booklovian.vercel.app/",
        githubUrl: "https://github.com/123EFD/saas-app.git",
        icon: Brain,
        archSpecs: [
            "Low-latency Vapi voice streaming for interactive AI tutors",
            "Clerk session middleware + Supabase Row-Level Security",
            "Dynamic companion persona builder with saved session history"
        ]
    },
    {
        id: 3,
        missionId: "MISSION_03",
        title: "Student Performance Predictor",
        status: "IN_PROGRESS",
        description: "Predictive academic evaluation suite utilizing automated PDF parsing and Groq LLM inference to extract student records and generate customized curriculum interventions.",
        image: "/projects/student-predictor.png?v=2",
        tags: ["Python", "FastAPI", "HuggingFace", "Groq LLM", "Flutter"],
        demoUrl: "https://suluh-ai.vercel.app/",
        githubUrl: "https://github.com/123EFD/recommender-api",
        icon: Sparkles,
        archSpecs: [
            "Automated PDF transcript parser extracting structured grades",
            "FastAPI async inference pipeline powered by Groq LLMs",
            "Personalized intervention recommendations across web & mobile"
        ]
    },
    {
        id: 4,
        missionId: "MISSION_04",
        title: "Glance-mini",
        status: "COMPLETED",
        description: "Lightweight, real-time system contention diagnostic tool built in Python. Identifies CPU/memory spikes and process I/O bottlenecks with automated incident snapshots, streaming metrics via WebSockets and Prometheus.",
        image: null,
        tags: ["Python", "FastAPI", "WebSockets", "Prometheus", "Docker", "asyncio"],
        demoUrl: null,
        githubUrl: "https://github.com/123EFD/glances-mini",
        icon: Activity,
        fallbackBadge: "SYS_TELEMETRY // V1.0",
        fallbackSubtitle: "REAL-TIME CONTENTION ENGINE",
        metrics: [
            { label: "CPU%", val: "LIVE" },
            { label: "WS", val: "STREAM" },
            { label: "PROM", val: "9090" }
        ],
        archSpecs: [
            "1s non-blocking asyncio poller + O(1) deque ring buffer",
            "Auto-snapshots culprit processes crossing >85% contention",
            "FastAPI WebSocket live broadcast + Prometheus /metrics endpoint"
        ]
    },
];

const INITIAL_BARS = [28, 42, 35, 64, 52, 38, 76, 48, 33, 58, 44, 62];

// Retro 8-bit System Cover component with live animated telemetry sparkline & spec drawer
const ProjectCover = ({ project, showSpecs, isCardHovered }) => {
    const [imgError, setImgError] = useState(false);
    const [bars, setBars] = useState(INITIAL_BARS);
    const IconComponent = project.icon || Terminal;

    // Live telemetry tick when card is hovered on fallback monitor
    useEffect(() => {
        if ((project.image && !imgError) || !isCardHovered) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const interval = setInterval(() => {
            setBars((prev) => {
                const nextVal = Math.floor(22 + Math.random() * 66);
                return [...prev.slice(1), nextVal];
            });
        }, 420);

        return () => clearInterval(interval);
    }, [project.image, imgError, isCardHovered]);

    const latestCpu = bars[bars.length - 1];

    return (
        <div className="h-52 overflow-hidden border-b-2 border-border bg-card relative select-none">
            {project.image && !imgError ? (
                <div className="w-full h-full bg-muted/40 relative">
                    <img
                        src={project.image}
                        alt={project.title}
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 pointer-events-none retro-scanlines opacity-25" />
                </div>
            ) : (
                // Default 8-bit / Live Telemetry Front Page cover
                <div className="w-full h-full flex flex-col justify-between p-4 font-mono relative">
                    <div className="absolute inset-0 retro-grid-bg opacity-35" />
                    <div className="absolute inset-0 retro-scanlines opacity-30 pointer-events-none" />

                    {/* Top diagnostic status bar */}
                    <div className="relative z-10 flex items-center justify-between text-[11px] text-muted-foreground border-b border-border/50 pb-1.5">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-none bg-emerald-400 animate-pulse inline-block" />
                            <span className="font-pixel text-[10px] text-primary">
                                [{project.fallbackBadge || "SYS_DIAGNOSTIC // ONLINE"}]
                            </span>
                        </div>
                        <span className="text-[10px] text-primary font-mono">
                            LOAD:{latestCpu}%
                        </span>
                    </div>

                    {/* Center: System Glyph + Title + Live Pixel Sparkline */}
                    <div className="relative z-10 flex items-center justify-between gap-3 my-auto py-1">
                        <div className="flex items-center gap-3 text-left">
                            <div className="w-11 h-11 border-2 border-primary bg-secondary/80 flex items-center justify-center shadow-[3px_3px_0px_0px_var(--primary)] shrink-0 group-hover:scale-105 transition-transform">
                                <IconComponent className="w-5 h-5 text-primary animate-pulse-subtle" />
                            </div>
                            <div>
                                <div className="font-pixel text-sm sm:text-base text-foreground tracking-wider uppercase">
                                    &gt; {project.title}
                                </div>
                                <div className="text-[10px] font-mono text-muted-foreground tracking-tight">
                                    [{project.fallbackSubtitle || "SYSTEM_SERVICE_MODULE"}]
                                </div>
                            </div>
                        </div>

                        {/* 12-Bar Live Pixel Sparkline */}
                        <div
                            className="hidden sm:flex items-end gap-1 h-11 px-2 py-1.5 bg-secondary/70 border border-border/80"
                            aria-hidden="true"
                        >
                            {bars.map((val, idx) => (
                                <span
                                    key={idx}
                                    style={{ height: `${Math.max(18, val)}%` }}
                                    className={`w-1.5 transition-all duration-300 ${
                                        val > 72 ? "bg-accent" : "bg-primary"
                                    }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Bottom telemetry readouts */}
                    <div className="relative z-10 grid grid-cols-3 gap-1.5 text-[10px] border-t border-border/50 pt-2 text-center">
                        {(project.metrics || [
                            { label: "STATUS", val: "ACTIVE" },
                            { label: "STREAM", val: "ONLINE" },
                            { label: "TELEMETRY", val: "OK" }
                        ]).map((metric, i) => (
                            <div key={i} className="bg-secondary/60 border border-border/70 py-1 px-1 flex flex-col items-center justify-center">
                                <span className="text-[9px] text-muted-foreground font-mono uppercase">{metric.label}</span>
                                <span className="text-primary font-pixel text-[11px] font-bold">
                                    {i === 0 && isCardHovered ? `${latestCpu}%` : metric.val}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Kumo-Inspired In-Place Architecture Spec Drawer */}
            <AnimatePresence>
                {showSpecs && (
                    <m.div
                        initial={{ y: "100%", opacity: 0.9 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: "100%", opacity: 0.9 }}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 z-20 bg-card/98 backdrop-blur-xs p-4 flex flex-col justify-between text-left font-mono"
                    >
                        <div className="flex items-center justify-between border-b border-border pb-2">
                            <span className="font-pixel text-xs text-primary flex items-center gap-1.5">
                                <Cpu size={13} />
                                [ARCHITECTURE_SPEC // {project.missionId}]
                            </span>
                            <span className="text-[10px] text-muted-foreground">SYS_READOUT</span>
                        </div>

                        <ul className="space-y-2 my-auto py-1">
                            {(project.archSpecs || []).map((spec, i) => (
                                <m.li
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.05 + i * 0.05 }}
                                    className="text-xs text-foreground flex items-start gap-2 leading-snug"
                                >
                                    <span className="text-primary font-pixel shrink-0">&gt;</span>
                                    <span>{spec}</span>
                                </m.li>
                            ))}
                        </ul>

                        <div className="text-[10px] text-muted-foreground border-t border-border/50 pt-1.5 flex justify-between">
                            <span>STACK_VERIFIED: TRUE</span>
                            <span className="text-primary">{project.tags.slice(0, 3).join(" • ")}</span>
                        </div>
                    </m.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// 2.5D Tactile Project Cartridge Card
const ProjectCartridge = ({ project, index }) => {
    const cardRef = useRef(null);
    const [showSpecs, setShowSpecs] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const smoothX = useSpring(mouseX, { stiffness: 260, damping: 24 });
    const smoothY = useSpring(mouseY, { stiffness: 260, damping: 24 });

    const rotateX = useTransform(smoothY, [-0.5, 0.5], [2.6, -2.6]);
    const rotateY = useTransform(smoothX, [-0.5, 0.5], [-2.6, 2.6]);

    const handleMouseMove = (e) => {
        if (!cardRef.current || !window.matchMedia("(pointer: fine)").matches) return;
        const rect = cardRef.current.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <m.div
            ref={cardRef}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ delay: (index % 2) * 0.1 }}
            style={{
                rotateX,
                rotateY,
                transformPerspective: 1000,
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="pixel-box flex flex-col group transition-colors hover:border-primary"
        >
            {/* Retro Header Bar */}
            <div className="bg-secondary px-4 py-2 border-b-2 border-border flex items-center justify-between font-mono text-xs">
                <span className="font-pixel text-primary font-bold">
                    [{project.missionId}]
                </span>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setShowSpecs((prev) => !prev)}
                        className={`font-pixel text-[10px] px-1.5 py-0.5 border transition-colors cursor-pointer flex items-center gap-1 ${
                            showSpecs
                                ? "bg-primary text-primary-foreground border-border"
                                : "bg-card text-foreground border-border hover:border-primary hover:text-primary"
                        }`}
                    >
                        {showSpecs ? (
                            <>
                                <X size={10} />
                                <span>CLOSE_SPEC</span>
                            </>
                        ) : (
                            <span>+ INSPECT_SPEC</span>
                        )}
                    </button>

                    <span
                        className={`font-pixel text-[10px] px-1.5 py-0.5 border border-border ${
                            project.status === "IN_PROGRESS"
                                ? "bg-amber-500/20 text-amber-500"
                                : "bg-emerald-500/20 text-emerald-500"
                        }`}
                    >
                        {project.status}
                    </span>
                </div>
            </div>

            {/* Image Preview / Live 8-bit Front Page / Architecture Drawer */}
            <ProjectCover
                project={project}
                showSpecs={showSpecs}
                isCardHovered={isHovered}
            />

            {/* Content Body */}
            <div className="p-6 flex flex-col flex-grow text-left">
                <h3 className="text-xl font-bold font-pixel mb-2 text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                </h3>

                <p className="font-mono text-xs md:text-sm text-muted-foreground mb-5 leading-relaxed flex-grow">
                    {project.description}
                </p>

                {/* Tag Badges */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="font-mono text-[11px] px-2 py-0.5 bg-secondary border border-border text-foreground font-medium transition-colors group-hover:border-border"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-3 border-t-2 border-border/60 mt-auto">
                    <div className="flex gap-2.5 flex-wrap">
                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pixel-btn pixel-btn-primary py-1.5 px-3 text-xs gap-1.5"
                            >
                                <ExternalLink size={14} />
                                [LIVE_DEMO]
                            </a>
                        )}

                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pixel-btn py-1.5 px-3 text-xs gap-1.5"
                        >
                            <Github size={14} />
                            [SOURCE]
                        </a>
                    </div>
                </div>
            </div>
        </m.div>
    );
};

export const ProjectsSection = () => {
    return (
        <section
            id="projects"
            style={{ backgroundColor: "var(--zone-projects)" }}
            className="py-24 px-4 relative pixel-tile-cartridge"
        >
            <div className="container mx-auto max-w-5xl">
                {/* Section Header */}
                <m.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    className="text-center mb-16"
                >
                    <div className="pixel-badge mb-3 text-primary">
                        [ DEPLOYED_SOFTWARE // QUEST_LOG ]
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold font-pixel text-foreground">
                        FEATURED <span className="pixel-highlight">&lt;PROJECTS&gt;</span>
                    </h2>
                    <p className="font-mono text-sm text-foreground/85 font-medium mt-4 max-w-xl mx-auto">
                        Production applications, experimental prototypes, and interactive systems built from scratch.
                    </p>
                </m.div>

                {/* 2x2 Grid of 2.5D 8-bit Project Cartridges */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCartridge
                            key={project.id}
                            project={project}
                            index={index}
                        />
                    ))}
                </div>

                {/* Bottom GitHub Archive CTA */}
                <m.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-14"
                >
                    <a
                        className="pixel-btn pixel-btn-primary gap-2 text-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://github.com/123EFD"
                    >
                        [EXPLORE_ALL_REPOSITORIES_ON_GITHUB]
                        <ArrowRight size={16} />
                    </a>
                </m.div>
            </div>
        </section>
    );
};
