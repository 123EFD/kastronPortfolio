import { useRef } from "react";
import { ArrowDown, Terminal, Send } from "lucide-react";
import { m, useMotionValue, useSpring } from "motion/react";
import { useScrambleText } from "@/hooks/use-scramble";
import { PixelCloud } from "./PixelWorldSprites";

const TECH_TAGS = ["REACT", "TYPESCRIPT", "PYTHON", "FASTAPI", "TAILWIND", "SUPABASE"];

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

export const HeroSection = () => {
    const { displayText: roleSubtitle, replay: replayScramble } = useScrambleText(
        "> SOFTWARE_ENGINEER // FULL_STACK_BUILDER",
        { duration: 540, delay: 200 }
    );

    return (
        <section
            id="hero"
            style={{ backgroundColor: "var(--zone-hero)" }}
            className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20 overflow-hidden pixel-tile-sky"
        >
            {/* Unobstructed Floating 8-Bit Sky Clouds */}
            <m.div
                animate={{ x: [0, 22, 0] }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-24 left-[6%] lg:left-[10%] w-24 md:w-36 opacity-95 pointer-events-none"
            >
                <PixelCloud className="w-full h-auto" />
            </m.div>
            <m.div
                animate={{ x: [0, -24, 0] }}
                transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-32 right-[7%] lg:right-[11%] w-24 md:w-32 opacity-90 pointer-events-none"
            >
                <PixelCloud className="w-full h-auto" />
            </m.div>
            <m.div
                animate={{ x: [0, 16, 0] }}
                transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:block absolute bottom-28 left-[10%] lg:left-[14%] w-20 md:w-28 opacity-85 pointer-events-none"
            >
                <PixelCloud className="w-full h-auto" />
            </m.div>
            <m.div
                animate={{ x: [0, -18, 0] }}
                transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                className="hidden md:block absolute bottom-32 right-[10%] lg:right-[15%] w-20 md:w-24 opacity-85 pointer-events-none"
            >
                <PixelCloud className="w-full h-auto" />
            </m.div>

            <div className="container max-w-4xl mx-auto text-center z-10">
                <div className="space-y-6">
                    {/* Retro Status Terminal Badge */}
                    <m.div
                        initial={{ opacity: 0, y: -14, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className="inline-flex items-center gap-2 pixel-badge text-xs md:text-sm text-foreground mb-2"
                    >
                        <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                        <span className="font-pixel text-primary">[SYS_STATUS: ONLINE]</span>
                        <span className="text-muted-foreground">//</span>
                        <span>OPEN_FOR_OPPORTUNITIES</span>
                    </m.div>

                    {/* Masked Main Headline Entrance */}
                    <div className="overflow-hidden py-2">
                        <m.h1
                            initial={{ y: "100%", opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ type: "spring", stiffness: 320, damping: 28, delay: 0.08 }}
                            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground font-pixel"
                        >
                            <span>HELLO WORLD, I&apos;M </span>
                            <span className="pixel-highlight hover:scale-105 transition-transform">
                                KAS
                            </span>
                        </m.h1>
                    </div>

                    {/* Subtitle / Role Plate with ASCII Decode */}
                    <m.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.16 }}
                        onMouseEnter={replayScramble}
                        title="Hover to re-decode"
                        className="inline-block px-3.5 py-1.5 bg-card border-2 border-border shadow-[3px_3px_0_0_var(--border)] font-mono text-xs sm:text-sm md:text-base text-primary font-bold tracking-wider cursor-default select-none"
                    >
                        {roleSubtitle}
                    </m.div>

                    {/* Value Proposition Description */}
                    <m.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.24 }}
                        className="font-mono text-base md:text-lg text-foreground/85 font-medium max-w-2xl mx-auto leading-relaxed"
                    >
                        I engineer robust web applications, interactive digital experiences, and intelligent AI tools.
                        Passionate about clean architecture, snappy interfaces, and game-inspired UI engineering.
                    </m.p>

                    {/* Staggered Tech Stack Mini Inventory */}
                    <div className="flex flex-wrap justify-center gap-2.5 pt-2 pb-4">
                        {TECH_TAGS.map((tech, idx) => (
                            <m.span
                                key={tech}
                                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ delay: 0.3 + idx * 0.045 }}
                                whileHover={{ y: -3 }}
                                className="font-mono text-xs px-2.5 py-1 bg-card border-2 border-border shadow-[2px_2px_0_0_var(--border)] text-foreground font-semibold cursor-default transition-colors hover:text-primary"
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
                className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center group cursor-pointer"
            >
                <span className="font-pixel text-xs px-2 py-0.5 bg-card/90 border border-border text-foreground group-hover:text-primary transition-colors uppercase tracking-widest mb-2">
                    [PRESS_START // SCROLL]
                </span>
                <ArrowDown className="h-4 w-4 text-foreground animate-bounce" />
            </m.a>
        </section>
    );
};
