import { PixelBackground } from "@/components/PixelBackground";
import { PixelDitherDivider } from "@/components/PixelDitherDivider";
import { HeroSection } from "../components/HeroSection";
import { StatusMarquee } from "../components/StatusMarquee";
import { AboutSection } from "../components/AboutSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";

export const Home = () => {
    return (
        <div className="min-h-screen bg-background text-foreground overflow-x-clip relative selection:bg-primary selection:text-primary-foreground">
            {/* Global CRT Scanline & Floating Pixel Motes HUD */}
            <PixelBackground />

            {/* Multi-Biome Color-Blocked 8-Bit World Sections */}
            <main className="relative z-10">
                {/* Zone 1: Overworld Sky / Midnight Cyber Indigo */}
                <HeroSection />

                {/* High-Contrast Arcade Cabinet Ticker Strip */}
                <StatusMarquee />

                {/* Zone 2: Arcade Sunlit Yellow / Pitch Arcade Black */}
                <AboutSection />

                {/* Scattered 8-Bit Square-Pixel Transition: Zone 2 -> Zone 3 */}
                <PixelDitherDivider
                    fromColor="var(--zone-about)"
                    toColor="var(--zone-skills)"
                    variant={0}
                />

                {/* Zone 3: 8-Bit Meadow Turf / Deep Matrix Forest */}
                <SkillsSection />

                {/* Scattered 8-Bit Square-Pixel Transition: Zone 3 -> Zone 4 */}
                <PixelDitherDivider
                    fromColor="var(--zone-skills)"
                    toColor="var(--zone-projects)"
                    variant={1}
                />

                {/* Zone 4: Cartridge Royal Lavender / Dark-World Plum */}
                <ProjectsSection />

                {/* Scattered 8-Bit Square-Pixel Transition: Zone 4 -> Zone 5 */}
                <PixelDitherDivider
                    fromColor="var(--zone-projects)"
                    toColor="var(--zone-contact)"
                    variant={2}
                />

                {/* Zone 5: Sunset Warm Sand / Synth Dusk Burgundy */}
                <ContactSection />

                {/* Dramatic Scattered 8-Bit Pixel Transition into Pitch Obsidian Finale */}
                <PixelDitherDivider
                    fromColor="var(--zone-contact)"
                    toColor="var(--zone-footer)"
                    variant={3}
                />
            </main>

            {/* Finale: Pitch Arcade Obsidian Footer */}
            <Footer />
        </div>
    );
};
