import { ArrowUp } from "lucide-react";

export const Footer = () => {
    return (
        <footer
            style={{ backgroundColor: "var(--zone-footer)" }}
            className="py-10 px-4 text-[#f4f3ff] relative z-10 font-mono text-xs"
        >
            <div className="container mx-auto max-w-5xl flex flex-wrap justify-between items-center gap-4">
                <div className="text-left space-y-1.5">
                    <p className="font-pixel text-[#ffe45e] text-xs flex items-center gap-2">
                        <span className="w-2 h-2 bg-emerald-400 animate-pulse inline-block" />
                        <span>&gt; KAS_DEV // PORTFOLIO_BUILD_2026</span>
                    </p>
                    <p className="text-[#a59fc9] text-[11px]">
                        &copy; {new Date().getFullYear()} KAS. ALL_SYSTEMS_OPERATIONAL.
                    </p>
                </div>

                <a
                    href="#hero"
                    className="inline-flex items-center gap-1.5 py-1.5 px-3.5 font-orangekid text-sm uppercase font-semibold bg-transparent text-[#ffe45e] border-2 border-[#ffe45e] shadow-[3px_3px_0px_0px_#ffe45e] hover:bg-[#ffe45e] hover:text-[#120e21] transition-colors group"
                    aria-label="Back to top"
                >
                    <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
                    <span>[TOP]</span>
                </a>
            </div>
        </footer>
    );
};
