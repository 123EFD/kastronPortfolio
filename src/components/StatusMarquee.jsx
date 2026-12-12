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
            className="marquee-wrapper relative z-20 w-full border-y-4 border-[#181226] dark:border-border bg-[#181226] dark:bg-[#0d0a1c] text-[#fbf8ee] py-3 overflow-hidden select-none"
            aria-label="Current availability and stack highlights"
        >
            <div className="animate-marquee flex items-center">
                {repeated.map((item, index) => (
                    <div
                        key={`${item.badge}-${index}`}
                        className="flex items-center gap-3 px-5 whitespace-nowrap"
                    >
                        <span className="font-pixel text-[11px] px-2 py-0.5 bg-[#ffe45e] text-[#181226] font-bold">
                            [{item.badge}]
                        </span>
                        <span className="font-mono text-xs font-semibold tracking-wider text-[#fbf8ee]">
                            {item.text}
                        </span>
                        <span className="font-pixel text-xs text-[#38e8ff] ml-2" aria-hidden="true">
                            ◆
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};
