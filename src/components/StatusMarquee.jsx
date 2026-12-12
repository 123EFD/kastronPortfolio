const MARQUEE_ITEMS = [
    { badge: "ROLE_01", text: "OPEN FOR PART-TIME REMOTE AI DATA ANNOTATOR" },
    { badge: "ROLE_02", text: "JULY SWE INTERNSHIP (3 MONTHS // VOLUNTARY)" },
    { badge: "LOADOUT", text: "REACT • TYPESCRIPT • FASTAPI • PYTHON • SUPABASE" },
    { badge: "TELEMETRY", text: "MALAYSIA (UTC+8) // REMOTE & HYBRID READY" },
    { badge: "QUEST_LOG", text: "FULL-STACK ARCHITECTURE & LLM AUTOMATION PIPELINES" },
];

export const StatusMarquee = () => {
    const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

    return (
        <div
            className="marquee-wrapper relative z-10 w-full border-y-2 border-border bg-secondary/90 py-2.5 overflow-hidden select-none"
            aria-label="Current availability and stack highlights"
        >
            <div className="animate-marquee flex items-center">
                {repeated.map((item, index) => (
                    <div
                        key={`${item.badge}-${index}`}
                        className="flex items-center gap-3 px-5 whitespace-nowrap"
                    >
                        <span className="font-pixel text-[11px] px-1.5 py-0.5 bg-primary/15 border border-primary/50 text-primary">
                            [{item.badge}]
                        </span>
                        <span className="font-mono text-xs font-semibold tracking-wider text-foreground">
                            {item.text}
                        </span>
                        <span className="font-pixel text-xs text-accent ml-2" aria-hidden="true">
                            ◆
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};
