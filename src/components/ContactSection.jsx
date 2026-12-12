import { MapPin, Copy, Check, Terminal, ExternalLink, Briefcase, Calendar, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { m, AnimatePresence } from "motion/react";
import { DiscordIcon, XIcon, LinkedInIcon } from "./UI/customIcon";
import { PixelArcadeEmblem } from "./PixelWorldSprites";

const BURST_VECTORS = [
    { x: -18, y: -16, color: "bg-primary" },
    { x: 0, y: -22, color: "bg-emerald-400" },
    { x: 18, y: -15, color: "bg-accent" },
    { x: -20, y: 12, color: "bg-emerald-400" },
    { x: 4, y: 18, color: "bg-primary" },
    { x: 20, y: 13, color: "bg-primary" },
];

const formatMalaysiaTime = () => {
    try {
        return new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Kuala_Lumpur",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
        }).format(new Date());
    } catch {
        return "UTC+8";
    }
};

export const ContactSection = () => {
    const { toast } = useToast();
    const [isCopiedDiscord, setIsCopiedDiscord] = useState(false);
    const [burstId, setBurstId] = useState(0);
    const [mytClock, setMytClock] = useState(formatMalaysiaTime);

    const discordUserId = "kas0056";

    useEffect(() => {
        const timer = setInterval(() => {
            setMytClock(formatMalaysiaTime());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const handleCopyDiscord = () => {
        navigator.clipboard.writeText(discordUserId);
        setIsCopiedDiscord(true);
        setBurstId((prev) => prev + 1);
        setTimeout(() => setIsCopiedDiscord(false), 2000);
        toast({
            title: "[DISCORD_ID_COPIED]",
            description: `Handle '${discordUserId}' copied to clipboard.`,
        });
    };

    return (
        <section
            id="contact"
            style={{ backgroundColor: "var(--zone-contact)" }}
            className="py-24 px-4 relative overflow-hidden pixel-tile-radar"
        >
            {/* Decorative 8-Bit Arcade Emblem in Bottom-Right Margin */}
            <PixelArcadeEmblem className="hidden xl:block absolute right-8 bottom-8 w-28 h-24 z-0" />

            <div className="container mx-auto max-w-5xl relative z-10">
                {/* Section Header */}
                <m.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    className="text-center mb-16"
                >
                    <div className="pixel-badge mb-3 text-primary">
                        [ COMMUNICATIONS &amp; STATUS // FREQ: 2026 ]
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold font-pixel text-foreground">
                        STATUS &amp; <span className="pixel-highlight">&lt;CONNECT&gt;</span>
                    </h2>
                    <p className="font-mono text-sm text-foreground/85 font-medium mt-4 max-w-xl mx-auto">
                        Current career objectives, active availability, and verified communication channels.
                    </p>
                </m.div>

                {/* 2-Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                    {/* Left Column: Direct Communication Channels */}
                    <m.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-70px" }}
                        className="pixel-box flex flex-col justify-between"
                    >
                        <div>
                            <div className="bg-secondary px-4 py-2 border-b-2 border-border flex items-center justify-between font-mono text-xs">
                                <span className="font-pixel text-primary font-bold">
                                    COMM_CHANNELS.LOG
                                </span>
                                <span className="text-primary font-mono text-[10px]">
                                    [MYT_{mytClock}]
                                </span>
                            </div>

                            <div className="p-6 space-y-6 text-left font-mono">
                                <div>
                                    <h3 className="font-pixel text-base font-bold mb-2 text-foreground">
                                        VERIFIED CONTACT POINTS
                                    </h3>
                                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                                        To prevent spam, form transmissions are disabled.
                                        Please reach out directly through LinkedIn messaging or Discord for the fastest response!
                                    </p>
                                </div>

                                {/* Location & Live Timezone Meta */}
                                <div className="space-y-3 pt-2 text-xs">
                                    <div className="flex items-center flex-wrap gap-2">
                                        <MapPin size={15} className="text-primary shrink-0" />
                                        <span className="text-muted-foreground">LOCATION:</span>
                                        <span className="font-bold text-foreground">Malaysia (UTC+8)</span>
                                        <span className="font-pixel text-[10px] px-1.5 py-0.5 bg-primary/12 border border-primary/40 text-primary">
                                            {mytClock}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Terminal size={15} className="text-primary shrink-0" />
                                        <span className="text-muted-foreground">WORK_PREFERENCE:</span>
                                        <span className="font-bold text-foreground">Remote / Hybrid</span>
                                    </div>
                                </div>

                                {/* Discord Quick Copy with 8-Bit Pixel Burst */}
                                <div className="p-3 bg-secondary border-2 border-border flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <DiscordIcon size={20} className="text-[#5865F2]" />
                                        <div>
                                            <div className="text-[10px] text-muted-foreground">DISCORD_TAG</div>
                                            <div className="text-xs font-bold text-foreground font-mono">{discordUserId}</div>
                                        </div>
                                    </div>

                                    <div className="relative">
                                        <AnimatePresence>
                                            {isCopiedDiscord && (
                                                <div
                                                    key={burstId}
                                                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                                                    aria-hidden="true"
                                                >
                                                    {BURST_VECTORS.map((vec, i) => (
                                                        <m.span
                                                            key={i}
                                                            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                                                            animate={{
                                                                x: vec.x,
                                                                y: vec.y,
                                                                opacity: 0,
                                                                scale: 0.4,
                                                            }}
                                                            transition={{ duration: 0.45, ease: "easeOut" }}
                                                            className={`absolute w-1.5 h-1.5 ${vec.color}`}
                                                        />
                                                    ))}
                                                </div>
                                            )}
                                        </AnimatePresence>

                                        <button
                                            onClick={handleCopyDiscord}
                                            className="pixel-btn py-1 px-2.5 text-xs gap-1 relative z-10"
                                            title="Copy Discord Tag"
                                        >
                                            {isCopiedDiscord ? (
                                                <Check size={12} className="text-emerald-500" />
                                            ) : (
                                                <Copy size={12} />
                                            )}
                                            <span>{isCopiedDiscord ? "COPIED" : "COPY"}</span>
                                        </button>
                                    </div>
                                </div>

                                {/* Social Links Grid */}
                                <div className="pt-2">
                                    <div className="font-pixel text-xs text-muted-foreground mb-3 uppercase">
                                        // OFFICIAL_CHANNELS
                                    </div>
                                    <div className="flex flex-wrap gap-2.5">
                                        <a
                                            href="https://www.linkedin.com/in/shier72/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="pixel-btn pixel-btn-primary py-1.5 px-3 text-xs gap-1.5"
                                        >
                                            <LinkedInIcon size={14} />
                                            <span>LINKEDIN</span>
                                            <ExternalLink size={12} />
                                        </a>
                                        <a
                                            href="https://github.com/123EFD"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="pixel-btn py-1.5 px-2.5 text-xs gap-1.5"
                                        >
                                            <span>GITHUB</span>
                                            <ExternalLink size={12} />
                                        </a>
                                        <a
                                            href="https://twitter.com/123EFD"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="pixel-btn py-1.5 px-2.5 text-xs gap-1.5"
                                        >
                                            <XIcon size={14} />
                                            <span>X/TWITTER</span>
                                        </a>
                                        <a
                                            href="https://youtube.com/@kas-h9l?si=JLL32qSXjyJZ_yuD"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="pixel-btn py-1.5 px-2.5 text-xs gap-1.5"
                                        >
                                            <span>YOUTUBE</span>
                                        </a>
                                        <a
                                            href="https://www.instagram.com/chinshier"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="pixel-btn py-1.5 px-2.5 text-xs gap-1.5"
                                        >
                                            <span>INSTAGRAM</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </m.div>

                    {/* Right Column: 8-Bit Career Status Board */}
                    <m.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-70px" }}
                        className="pixel-box flex flex-col justify-between"
                    >
                        <div>
                            <div className="bg-secondary px-4 py-2 border-b-2 border-border flex items-center justify-between font-mono text-xs">
                                <span className="font-pixel text-primary font-bold flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
                                    AVAILABILITY_STATUS.DAT
                                </span>
                                <span className="font-pixel text-[10px] text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 border border-emerald-500/30">
                                    ACTIVE_SEEKING
                                </span>
                            </div>

                            <div className="p-6 space-y-5 text-left font-mono">
                                <div>
                                    <h3 className="font-pixel text-base font-bold text-foreground flex items-center gap-2">
                                        <Briefcase size={16} className="text-primary" />
                                        CURRENT OBJECTIVES &amp; ROLES
                                    </h3>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Actively open to the following positions:
                                    </p>
                                </div>

                                {/* Status Card 1: Remote Annotator */}
                                <m.div
                                    whileHover={{ x: 4 }}
                                    className="p-4 bg-secondary/50 border-2 border-border hover:border-primary transition-colors space-y-2 relative overflow-hidden group"
                                >
                                    <div
                                        aria-hidden="true"
                                        className="radar-sweep-beam pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-transparent via-primary/12 to-transparent opacity-0"
                                    />
                                    <div className="flex items-center justify-between relative z-10">
                                        <span className="font-pixel text-xs text-primary font-bold">
                                            [ROLE_01 // REMOTE_AI]
                                        </span>
                                        <span className="text-[10px] font-pixel px-1.5 py-0.5 bg-primary/10 border border-primary text-primary">
                                            PART-TIME
                                        </span>
                                    </div>
                                    <h4 className="font-pixel text-sm font-bold text-foreground relative z-10">
                                        Remote AI Data Annotator
                                    </h4>
                                    <p className="text-xs text-muted-foreground leading-relaxed relative z-10">
                                        AI data annotation, prompt evaluation, model output quality verification, data labeling, and ground-truth validation.
                                    </p>
                                    <div className="flex items-center gap-3 pt-1 text-[11px] text-foreground font-semibold relative z-10">
                                        <span className="flex items-center gap-1">
                                            <Clock size={12} className="text-primary" />
                                            Flexible Hours
                                        </span>
                                        <span>•</span>
                                        <span>100% Remote</span>
                                    </div>
                                </m.div>

                                {/* Status Card 2: Voluntary Internship */}
                                <m.div
                                    whileHover={{ x: 4 }}
                                    className="p-4 bg-secondary/50 border-2 border-border hover:border-accent transition-colors space-y-2 relative overflow-hidden group"
                                >
                                    <div
                                        aria-hidden="true"
                                        className="radar-sweep-beam pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-transparent via-accent/12 to-transparent opacity-0"
                                    />
                                    <div className="flex items-center justify-between relative z-10">
                                        <span className="font-pixel text-xs text-accent font-bold">
                                            [ROLE_02 // INTERNSHIP]
                                        </span>
                                        <span className="text-[10px] font-pixel px-1.5 py-0.5 bg-accent/10 border border-accent text-accent">
                                            VOLUNTARY
                                        </span>
                                    </div>
                                    <h4 className="font-pixel text-sm font-bold text-foreground relative z-10">
                                        Software Engineering Internship
                                    </h4>
                                    <p className="text-xs text-muted-foreground leading-relaxed relative z-10">
                                        Full-Stack web development, API engineering, interactive UI systems, and backend automation pipelines.
                                    </p>
                                    <div className="flex items-center gap-3 pt-1 text-[11px] text-foreground font-semibold relative z-10">
                                        <span className="flex items-center gap-1">
                                            <Calendar size={12} className="text-accent" />
                                            July Intake
                                        </span>
                                        <span>•</span>
                                        <span className="text-primary">3 Months Duration</span>
                                    </div>
                                </m.div>
                            </div>
                        </div>

                        {/* Bottom Direct Action Trigger */}
                        <div className="p-6 pt-0">
                            <a
                                href="https://www.linkedin.com/in/shier72/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pixel-btn pixel-btn-primary w-full py-2.5 gap-2 text-sm justify-center"
                            >
                                <LinkedInIcon size={16} />
                                <span>[CONNECT_ON_LINKEDIN]</span>
                                <ExternalLink size={14} />
                            </a>
                        </div>
                    </m.div>
                </div>
            </div>
        </section>
    );
};
