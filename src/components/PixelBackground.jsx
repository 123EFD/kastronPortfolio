import { useEffect } from "react";
import { m, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";

const PIXEL_MOTES = [
  { id: 1, left: "8%", top: "78%", size: "w-1.5 h-1.5", color: "bg-primary/45", duration: "10s", delay: "0s", drift: "16px" },
  { id: 2, left: "18%", top: "62%", size: "w-1 h-1", color: "bg-accent/45", duration: "8.5s", delay: "1.4s", drift: "-12px" },
  { id: 3, left: "29%", top: "86%", size: "w-1.5 h-1.5", color: "bg-primary/35", duration: "11s", delay: "2.8s", drift: "10px" },
  { id: 4, left: "44%", top: "74%", size: "w-1 h-1", color: "bg-primary/40", duration: "9s", delay: "0.7s", drift: "-18px" },
  { id: 5, left: "58%", top: "82%", size: "w-1.5 h-1.5", color: "bg-accent/40", duration: "12s", delay: "3.2s", drift: "14px" },
  { id: 6, left: "71%", top: "68%", size: "w-1 h-1", color: "bg-primary/45", duration: "9.5s", delay: "1.9s", drift: "-10px" },
  { id: 7, left: "83%", top: "88%", size: "w-1.5 h-1.5", color: "bg-accent/35", duration: "10.5s", delay: "4.1s", drift: "12px" },
  { id: 8, left: "91%", top: "58%", size: "w-1 h-1", color: "bg-primary/40", duration: "8s", delay: "2.3s", drift: "-15px" },
];

export const PixelBackground = () => {
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  // Pointer parallax (enabled only on fine pointer devices)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 26 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 26 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || isReduced) return;

    const handleMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * -20;
      const ny = (e.clientY / window.innerHeight - 0.5) * -20;
      mouseX.set(nx);
      mouseY.set(ny);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Grid vertical scroll drift + Gold Front chapter ambient shifts
  const gridScrollY = useTransform(smoothScroll, [0, 1], [0, -64]);
  const primaryOrbX = useTransform(smoothScroll, [0, 0.35, 0.7, 1], ["-50%", "-32%", "-65%", "-48%"]);
  const primaryOrbY = useTransform(smoothScroll, [0, 0.5, 1], ["-45%", "-25%", "-55%"]);
  const accentOrbOpacity = useTransform(smoothScroll, [0, 0.35, 0.7, 1], [0.55, 0.95, 0.7, 1]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Parallax 8-bit Grid Pattern */}
      <m.div
        style={{ x: smoothX, y: gridScrollY }}
        className="absolute -inset-16 retro-grid-bg opacity-75"
      />

      {/* Subtle CRT Scanlines */}
      <div className="absolute inset-0 retro-scanlines pointer-events-none opacity-40" />

      {/* Chapter-Driven Ambient Radial Glows */}
      <m.div
        style={{ x: primaryOrbX, y: primaryOrbY }}
        className="absolute top-1/3 left-1/2 w-[650px] h-[420px] bg-primary/12 dark:bg-primary/16 blur-[120px] rounded-full pointer-events-none"
      />
      <m.div
        style={{ opacity: accentOrbOpacity, y: smoothY }}
        className="absolute bottom-10 right-10 w-[460px] h-[320px] bg-accent/12 dark:bg-accent/16 blur-[105px] rounded-full pointer-events-none"
      />

      {/* Floating 8-Bit Pixel Motes */}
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

      {/* Retro decorative HUD corner markers */}
      <div className="hidden lg:flex items-center gap-1.5 absolute top-20 left-6 font-mono text-xs text-muted-foreground/45 select-none">
        <span className="w-1.5 h-1.5 bg-primary/50 inline-block" />
        <span>+---+---+[HUD_01]</span>
      </div>
      <div className="hidden lg:block absolute top-20 right-6 font-mono text-xs text-muted-foreground/45 select-none">
        [FPS_60]+---+---+
      </div>
      <div className="hidden lg:block absolute bottom-6 left-6 font-mono text-xs text-muted-foreground/45 select-none">
        +---+---+[SYS_OK]
      </div>
      <div className="hidden lg:block absolute bottom-6 right-6 font-mono text-xs text-muted-foreground/45 select-none">
        [CRT_ON]+---+---+
      </div>
    </div>
  );
};
