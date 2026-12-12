import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { m, AnimatePresence, useScroll, useSpring } from "motion/react";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
    { id: "hero", name: "Home", href: "/#hero" },
    { id: "about", name: "About", href: "/#about" },
    { id: "skills", name: "Skills", href: "/#skills" },
    { id: "projects", name: "Projects", href: "/#projects" },
    { id: "contact", name: "Contact", href: "/#contact" },
    {
        id: "blog",
        name: "Food Blog",
        href: "https://food-challenge-jet.vercel.app",
        target: "_blank",
        rel: "noopener noreferrer",
    },
];

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 260,
        damping: 30,
        restDelta: 0.001,
    });

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Active section scroll-spy
    useEffect(() => {
        const sectionIds = ["hero", "about", "skills", "projects", "contact"];
        const observers = [];

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            setActiveSection(id);
                        }
                    });
                },
                { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
            );

            observer.observe(el);
            observers.push(observer);
        });

        return () => observers.forEach((obs) => obs.disconnect());
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 w-full z-50 transition-all duration-200 border-b-2 border-border bg-background/90 backdrop-blur-md",
                isScrolled
                    ? "py-2.5 shadow-[0_4px_0_0_rgba(0,0,0,0.1)] dark:shadow-[0_4px_0_0_rgba(0,0,0,0.5)]"
                    : "py-3.5"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                {/* Retro Brand / Logo */}
                <a
                    className="font-pixel text-lg md:text-xl font-bold flex items-center gap-2 text-foreground group"
                    href="/#hero"
                >
                    <span className="text-primary group-hover:text-accent transition-colors">&gt;</span>
                    <span>
                        <span className="text-primary font-bold">KAS</span>_DEV
                    </span>
                    <span className="inline-block w-2 h-4 bg-primary animate-pulse ml-0.5" />
                </a>

                {/* Desktop Nav with Shared-Layout Sliding Active Pill */}
                <div className="flex max-md:hidden space-x-2 items-center">
                    {navItems.map((item) => {
                        const isActive = item.id === activeSection && !item.target;
                        const content = (
                            <span className="relative z-10 flex items-center gap-1">
                                {isActive && <span className="text-primary">[</span>}
                                <span>{item.name}</span>
                                {isActive && <span className="text-primary">]</span>}
                            </span>
                        );

                        return (
                            <div key={item.id} className="relative">
                                {isActive && (
                                    <m.span
                                        layoutId="navbar-active-pill"
                                        className="absolute inset-0 bg-primary/12 border border-primary/50"
                                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                                    />
                                )}
                                {item.isRoute ? (
                                    <Link
                                        to={item.href}
                                        className={cn(
                                            "relative block px-2.5 py-1 font-mono text-xs lg:text-sm tracking-wide transition-colors duration-150 font-semibold uppercase",
                                            isActive
                                                ? "text-primary"
                                                : "text-foreground/80 hover:text-primary"
                                        )}
                                    >
                                        {content}
                                    </Link>
                                ) : (
                                    <a
                                        href={item.href}
                                        target={item.target}
                                        rel={item.rel}
                                        className={cn(
                                            "relative block px-2.5 py-1 font-mono text-xs lg:text-sm tracking-wide transition-colors duration-150 font-semibold uppercase",
                                            isActive
                                                ? "text-primary"
                                                : "text-foreground/80 hover:text-primary"
                                        )}
                                    >
                                        {content}
                                    </a>
                                )}
                            </div>
                        );
                    })}

                    {/* Integrated Theme Toggle (Desktop) */}
                    <div className="pl-3 ml-1 border-l-2 border-border">
                        <ThemeToggle />
                    </div>
                </div>

                {/* Mobile Nav Top Bar Controls (Theme Toggle + Hamburger) */}
                <div className="flex md:hidden items-center gap-3">
                    <ThemeToggle />

                    <button
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        className="pixel-btn p-1.5 text-foreground z-[110]"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    >
                        {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                {/* Mobile Menu Drawer with CRT Shutter Wipe & Stagger */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <m.div
                            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="fixed inset-0 h-dvh bg-background/98 z-[100] flex flex-col items-center justify-center border-b-4 border-border md:hidden"
                        >
                            <m.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.08 }}
                                className="pixel-badge mb-8 text-primary"
                            >
                                [ MENU_SYSTEM_v2.0 ]
                            </m.div>

                            <div className="flex flex-col space-y-5 text-center items-center">
                                {navItems.map((item, idx) => {
                                    const isActive = item.id === activeSection && !item.target;
                                    return (
                                        <m.div
                                            key={item.id}
                                            initial={{ opacity: 0, x: -16 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.1 + idx * 0.045 }}
                                        >
                                            {item.isRoute ? (
                                                <Link
                                                    to={item.href}
                                                    className={cn(
                                                        "font-pixel text-xl uppercase tracking-wider transition-colors",
                                                        isActive ? "text-primary" : "text-foreground hover:text-primary"
                                                    )}
                                                    onClick={() => setIsMenuOpen(false)}
                                                >
                                                    &gt; {item.name}
                                                </Link>
                                            ) : (
                                                <a
                                                    href={item.href}
                                                    target={item.target}
                                                    rel={item.rel}
                                                    className={cn(
                                                        "font-pixel text-xl uppercase tracking-wider transition-colors",
                                                        isActive ? "text-primary" : "text-foreground hover:text-primary"
                                                    )}
                                                    onClick={() => setIsMenuOpen(false)}
                                                >
                                                    &gt; {item.name}
                                                </a >
                                            )}
                                        </m.div>
                                    );
                                })}
                            </div>

                            <m.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.36 }}
                                className="mt-10 pt-6 border-t-2 border-border w-48 flex justify-center"
                            >
                                <ThemeToggle showLabel={true} />
                            </m.div>
                        </m.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Scrubbed Quest Progress Bar along Bottom Edge */}
            <m.div
                style={{ scaleX }}
                className="absolute bottom-[-2px] left-0 right-0 h-[3px] bg-primary origin-left pointer-events-none"
            />
        </nav>
    );
};
