import { useRef } from "react";
import { ArrowDown, Terminal, Sparkles, Send, Cpu, MapPin, Activity } from "lucide-react";
import { m, useMotionValue, useSpring, useTransform } from "motion/react";
import { useScrambleText } from "@/hooks/use-scramble";

const TECH_TAGS = ["REACT", "TYPESCRIPT", "PYTHON", "FASTAPI", "TAILWIND", "SUPABASE"];

const ORBITAL_CARDS = [
    {
        id: "quest",
        label: "ACTIVE_FOCUS",
        value: "FULL-STACK & AI",
        icon: Cpu,
        accent: "text-primary",
        position: "top-28 left-2 xl:left-8",
        factorX: 16,
        factorY: 12,
        floatDuration: 4.2,
        delay: 0.35,
    },
    {
        id: "role",
        label: "SEEKING_ROLES",
        value: "JULY INTERN // AI DATA",
        icon: Sparkles,
        accent: "text-emerald-500",
        position: "top-32 right-2 xl:right-8",
        factorX: -18,
        factorY: 14,
        floatDuration: 4.8,
        delay: 0.45,
        hasPulse: true,
    },
    {
        id: "loc",
        label: "BASE_STATION",
        value: "MALAYSIA // UTC+8",
        icon: MapPin,
        accent: "text-accent",
        position: "bottom-28 left-6 xl:left-14",
        factorX: 14,
        factorY: -14,
        floatDuration: 3.9,
        delay: 0.52,
    },
    {
        id: "fps",
        label: "UI_ENGINE",
        value: "60_FPS // 8-BIT_CRT",
        icon: Activity,
        accent: "text-primary",
        position: "bottom-28 right-6 xl:right-14",
        factorX: -15,
        factorY: -12,
        floatDuration: 4.5,
        delay: 0.6,
    },
];

const MagneticLink = ({ href, className, children }) => {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 320, damping: 20 });
    const springY = useSpring(y, { stiffness: 320, damping: 20 });

    const handleMouseMove = (e) => {
        if (!ref.current || !window.matchMedia("(pointer: fine)").matches) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) * 0.16);
        y.set((e.clientY - centerY) * 0.22);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <m.a
            ref={ref}
            href={href}
            style={{ x: springX, y: springY }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={className}
        >
            {children}
        </m.a>
    );
};

const OrbitalCard = ({ card, pointerX, pointerY }) => {
    const Icon = card.icon;
    const x = useTransform(pointerX, [-0.5, 0.5], [-card.factorX, card.factorX]);
    const y = useTransform(pointerY, [-0.5, 0.5], [-card.factorY, card.factorY]);

    return (
        <m.div
            style={{ x, y }}
            initial={{ opacity: 0, scale: 0.88, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: card.delay, type: "spring", stiffness: 320, damping: 26 }}
            className={`hidden lg:block absolute ${card.position} z-20`}
        >
            <m.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                    duration: card.floatDuration,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                whileHover={{ scale: 1.05, y: -3 }}
                className="pixel-box px-3.5 py-2.5 bg-card/95 backdrop-blur-xs text-left cursor-default select-none"
            >
                <div className="flex items-center gap-2 mb-1">
                    {card.hasPulse ? (
                        <span className="w-2 h-2 bg-emerald-500 animate-pulse inline-block" />
                    ) : (
                        <Icon className={`w-3.5 h-3.5 ${card.accent}`} />
                    )}
                    <span className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase">
                        [{card.label}]
                    </span>
                </div>
                <div className={`font-pixel text-xs font-bold ${card.accent}`}>
                    {card.value}
                </div>
            </m.div>
        </m.div>
    );
};

export const HeroSection = () => {
    const sectionRef = useRef(null);
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);
    const smoothPointerX = useSpring(rawX, { stiffness: 130, damping: 24 });
    const smoothPointerY = useSpring(rawY, { stiffness: 130, damping: 24 });

    const { displayText: roleSubtitle, replay: replayScramble } = useScrambleText(
        "> SOFTWARE_ENGINEER // FULL_STACK_BUILDER",
        { duration: 540, delay: 200 }
    );

    const handlePointerMove = (e) => {
        if (!sectionRef.current || !window.matchMedia("(pointer: fine)").matches) return;
        const rect = sectionRef.current.getBoundingClientRect();
        rawX.set((e.clientX - rect.left) / rect.width - 0.5);
        rawY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handlePointerLeave = () => {
        rawX.set(0);
        rawY.set(0);
    };

    return (
        <section
            ref={sectionRef}
            id="hero"
            onMouseMove={handlePointerMove}
            onMouseLeave={handlePointerLeave}
            className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20 overflow-hidden"
        >
            {/* Kumo-Inspired Floating Orbital HUD Cards */}
            <div className="absolute inset-0 max-w-6xl mx-auto pointer-events-none">
                {ORBITAL_CARDS.map((card) => (
                    <div key={card.id} className="pointer-events-auto">
                        <OrbitalCard
                            card={card}
                            pointerX={smoothPointerX}
                            pointerY={smoothPointerY}
                        />
                    </div>
                ))}
            </div>

            <div className="container max-w-4xl mx-auto text-center z-10">
                <div className="space-y-6">
                    {/* Retro Status Terminal Badge */}
                    <m.div
                        initial={{ opacity: 0, y: -14, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className="inline-flex items-center gap-2 pixel-badge text-xs md:text-sm text-foreground bg-secondary/85 mb-2"
                    >
                        <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                        <span className="font-pixel text-primary">[SYS_STATUS: ONLINE]</span>
                        <span className="text-muted-foreground">//</span>
                        <span>OPEN_FOR_OPPORTUNITIES</span>
                    </m.div>

                    {/* Masked Main Headline Entrance */}
                    <div className="overflow-hidden py-1">
                        <m.h1
                            initial={{ y: "100%", opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ type: "spring", stiffness: 320, damping: 28, delay: 0.08 }}
                            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground font-pixel"
                        >
                            <span>HELLO WORLD, I&apos;M </span>
                            <span className="text-primary underline decoration-4 decoration-primary/40 inline-block hover:scale-105 transition-transform">
                                KAS
                            </span>
                        </m.h1>
                    </div>

                    {/* Subtitle / Role with ASCII Decode */}
                    <m.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.16 }}
                        onMouseEnter={replayScramble}
                        title="Hover to re-decode"
                        className="font-mono text-sm sm:text-base md:text-lg text-primary font-semibold tracking-wider cursor-default select-none"
                    >
                        {roleSubtitle}
                    </m.div>

                    {/* Value Proposition Description */}
                    <m.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.24 }}
                        className="font-mono text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
                    >
                        I engineer robust web applications, interactive digital experiences, and intelligent AI tools.
                        Passionate about clean architecture, snappy interfaces, and game-inspired UI engineering.
                    </m.p>

                    {/* Staggered Tech Stack Mini Inventory */}
                    <div className="flex flex-wrap justify-center gap-2 pt-2 pb-4">
                        {TECH_TAGS.map((tech, idx) => (
                            <m.span
                                key={tech}
                                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ delay: 0.3 + idx * 0.045 }}
                                whileHover={{ y: -3, borderColor: "var(--primary)" }}
                                className="font-mono text-xs px-2.5 py-1 bg-secondary border border-border text-foreground font-medium cursor-default transition-colors hover:text-primary"
                            >
                                #{tech}
                            </m.span>
                        ))}
                    </div>

                    {/* Magnetic Retro 8-bit Action CTAs */}
                    <m.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.52 }}
                        className="flex flex-wrap justify-center gap-4 pt-2"
                    >
                        <MagneticLink
                            href="#projects"
                            className="pixel-btn pixel-btn-primary gap-2"
                        >
                            <Terminal size={16} />
                            [VIEW_PROJECTS]
                        </MagneticLink>
                        <MagneticLink
                            href="#contact"
                            className="pixel-btn gap-2"
                        >
                            <Send size={16} />
                            [INITIALIZE_CONTACT]
                        </MagneticLink>
                    </m.div>
                </div>
            </div>

            {/* Retro Scroll Indicator */}
            <m.a
                href="#about"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center group cursor-pointer"
            >
                <span className="font-pixel text-xs text-muted-foreground group-hover:text-primary transition-colors uppercase tracking-widest mb-2 animate-pulse-subtle">
                    [PRESS_START // SCROLL]
                </span>
                <ArrowDown className="h-4 w-4 text-primary animate-bounce" />
            </m.a>
        </section>
    );
};
