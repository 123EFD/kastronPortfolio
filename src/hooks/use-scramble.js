import { useEffect, useState, useCallback, useRef } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_/#<>[]*+";

/**
 * Arcade / Hacker ASCII character-scramble text decoder hook.
 * Respects prefers-reduced-motion automatically.
 */
export function useScrambleText(targetText, { duration = 480, delay = 0, autoStart = true } = {}) {
    const [displayText, setDisplayText] = useState(targetText);
    const frameRef = useRef(null);
    const timeoutRef = useRef(null);

    const trigger = useCallback(() => {
        if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setDisplayText(targetText);
            return;
        }

        if (frameRef.current) cancelAnimationFrame(frameRef.current);
        const startTime = performance.now();
        const length = targetText.length;

        const step = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const lockedCount = Math.floor(progress * length);

            let next = "";
            for (let i = 0; i < length; i++) {
                const char = targetText[i];
                if (char === " " || i < lockedCount) {
                    next += char;
                } else {
                    next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
                }
            }

            setDisplayText(next);

            if (progress < 1) {
                frameRef.current = requestAnimationFrame(step);
            } else {
                setDisplayText(targetText);
            }
        };

        frameRef.current = requestAnimationFrame(step);
    }, [targetText, duration]);

    useEffect(() => {
        if (!autoStart) return;
        timeoutRef.current = setTimeout(() => {
            trigger();
        }, delay);

        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            if (frameRef.current) cancelAnimationFrame(frameRef.current);
        };
    }, [autoStart, delay, trigger]);

    return { displayText, replay: trigger };
}
