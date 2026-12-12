import { useEffect } from "react";
import { m, useMotionValue, useSpring } from "motion/react";

const PIXEL_MOTES = [
  { id: 1, left: "7%", top: "78%", size: "w-2 h-2", color: "bg-foreground/20 dark:bg-primary/35", duration: "10s", delay: "0s", drift: "16px" },
  { id: 2, left: "21%", top: "64%", size: "w-1.5 h-1.5", color: "bg-foreground/15 dark:bg-accent/35", duration: "8.5s", delay: "1.4s", drift: "-12px" },
  { id: 3, left: "36%", top: "86%", size: "w-2 h-2", color: "bg-foreground/15 dark:bg-primary/30", duration: "11s", delay: "2.8s", drift: "10px" },
  { id: 4, left: "58%", top: "82%", size: "w-1.5 h-1.5", color: "bg-foreground/15 dark:bg-accent/30", duration: "12s", delay: "3.2s", drift: "14px" },
  { id: 5, left: "77%", top: "70%", size: "w-2 h-2", color: "bg-foreground/20 dark:bg-primary/35", duration: "9.5s", delay: "1.9s", drift: "-10px" },
  { id: 6, left: "91%", top: "60%", size: "w-1.5 h-1.5", color: "bg-foreground/15 dark:bg-primary/30", duration: "8s", delay: "2.3s", drift: "-15px" },
];

/**
 * Global HUD & CRT overlay layer (no blurred radial gradients — each section renders its own crisp 8-bit biome color & pixel tile).
 */
export const PixelBackground = () => {
  const mouseX = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 26 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || isReduced) return;

    const handleMouseMove = (e) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * -14);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX]);

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden" aria-hidden="true">
      {/* Crisp CRT Scanlines (no soft gradient blobs) */}
      <div className="absolute inset-0 retro-scanlines pointer-events-none opacity-30" />

      {/* Floating 8-Bit Square Pixel Motes */}
      <m.div style={{ x: smoothX }} className="absolute inset-0">
        {PIXEL_MOTES.map((mote) => (
          <span
            key={mote.id}
            style={{
              left: mote.left,
              top: mote.top,
              "--mote-duration": mote.duration,
              "--mote-delay": mote.delay,
              "--mote-drift": mote.drift,
            }}
            className={`absolute ${mote.size} ${mote.color} animate-pixel-mote`}
          />
        ))}
      </m.div>

      {/* Retro decorative HUD corner markers */}
      <div className="hidden xl:flex items-center gap-1.5 absolute top-20 left-5 font-mono text-[11px] text-foreground/40 select-none">
        <span className="w-1.5 h-1.5 bg-foreground/40 inline-block" />
        <span>+---+---+[WORLD_MAP]</span>
      </div>
      <div className="hidden xl:block absolute top-20 right-5 font-mono text-[11px] text-foreground/40 select-none">
        [8BIT_MODE]+---+---+
      </div>
      <div className="hidden xl:block absolute bottom-5 left-5 font-mono text-[11px] text-foreground/40 select-none">
        +---+---+[SYS_OK]
      </div>
      <div className="hidden xl:block absolute bottom-5 right-5 font-mono text-[11px] text-foreground/40 select-none">
        [CRT_ON]+---+---+
      </div>
    </div>
  );
};
