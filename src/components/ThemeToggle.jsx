import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { m, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

export const ThemeToggle = ({ className, showLabel = false }) => {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme) {
            return savedTheme === "dark";
        }
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    });

    useEffect(() => {
        const root = document.documentElement;
        if (isDarkMode) {
            root.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            root.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [isDarkMode]);

    const handleToggle = () => {
        const nextMode = !isDarkMode;
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (!document.startViewTransition || prefersReduced) {
            setIsDarkMode(nextMode);
            return;
        }

        document.startViewTransition(() => {
            flushSync(() => {
                setIsDarkMode(nextMode);
            });
        });
    };

    return (
        <button
            onClick={handleToggle}
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            className={cn(
                "pixel-btn py-1 px-2.5 text-xs font-pixel flex items-center gap-1.5 transition-colors overflow-hidden",
                isDarkMode
                    ? "bg-secondary text-primary border-border hover:text-white"
                    : "bg-secondary text-foreground border-border hover:bg-muted",
                className
            )}
        >
            <AnimatePresence mode="wait" initial={false}>
                {isDarkMode ? (
                    <m.span
                        key="sun"
                        initial={{ y: -12, opacity: 0, rotate: -45 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        exit={{ y: 12, opacity: 0, rotate: 45 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center gap-1.5"
                    >
                        <Sun className="h-3.5 w-3.5 text-primary animate-pulse-subtle" />
                        {showLabel && <span>[LIGHT_MODE]</span>}
                    </m.span>
                ) : (
                    <m.span
                        key="moon"
                        initial={{ y: -12, opacity: 0, rotate: 45 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        exit={{ y: 12, opacity: 0, rotate: -45 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center gap-1.5"
                    >
                        <Moon className="h-3.5 w-3.5 text-foreground" />
                        {showLabel && <span>[DARK_MODE]</span>}
                    </m.span>
                )}
            </AnimatePresence>
        </button>
    );
};
