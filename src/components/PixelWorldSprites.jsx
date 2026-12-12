/**
 * Pure crisp-edge 8-bit SVG sprites driven by theme CSS variables (--dino-*, --cloud-*, --emblem-*)
 * so Light/Dark mode toggles always update colors deterministically regardless of OS color scheme.
 */

export const PixelCloud = ({ className = "" }) => (
    <svg
        viewBox="0 0 20 10"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={`select-none pointer-events-none ${className}`}
    >
        {/* Pixel Outline */}
        <path
            d="M6 1h5v1h3v2h3v1h2v3h-1v1H2V8H1V5h2V3h3V1z"
            fill="var(--cloud-outline)"
        />
        {/* Main Cloud Fill */}
        <path
            d="M6 2h5v1h3v2h3v2H2V5h2V3h2V2z"
            fill="var(--cloud-fill)"
        />
        {/* Bottom Pixel Shading */}
        <path
            d="M2 7h16v1H2V7z"
            fill="var(--cloud-shade)"
        />
    </svg>
);

// 16x16 grid 8-bit Pixel T-Rex / Cyber-Dino peeking from left margin
const DINO_ROWS = [
    ".......1111111..",
    "......11.111111.",
    "......111111111.",
    "......111111111.",
    "......11111.....",
    "......11111111..",
    "1.....11111.....",
    "1....11111111...",
    "11..1111111.1...",
    "11111111111.....",
    ".1111111111.....",
    "..11111111......",
    "...111111.......",
    "...11..11.......",
    "...1...1........",
    "...11..11.......",
];

export const PixelCyberDino = ({ className = "" }) => {
    const rects = [];
    DINO_ROWS.forEach((row, y) => {
        for (let x = 0; x < row.length; x++) {
            if (row[x] === "1") {
                rects.push({ x, y });
            }
        }
    });

    return (
        <svg
            viewBox="0 0 16 16"
            shapeRendering="crispEdges"
            aria-hidden="true"
            className={`select-none pointer-events-none ${className}`}
        >
            {rects.map((cell, idx) => (
                <rect
                    key={idx}
                    x={cell.x}
                    y={cell.y}
                    width="1"
                    height="1"
                    fill="var(--dino-body)"
                />
            ))}
            {/* Contrasting Eye Pixel */}
            <rect
                x="8"
                y="1"
                width="1"
                height="1"
                fill="var(--dino-eye)"
            />
        </svg>
    );
};

// 13x11 grid 8-bit Pixel Arcade Token Emblem
const EMBLEM_ROWS = [
    "....11111....",
    "..11.....11..",
    ".1...1.1...1.",
    ".1..11111..1.",
    "1..1..1....1.",
    "1..11111...1.",
    "1.....1..1.1.",
    "1..11111...1.",
    ".1...1.1...1.",
    "..11.....11..",
    "....11111....",
];

export const PixelArcadeEmblem = ({ className = "" }) => {
    const rects = [];
    EMBLEM_ROWS.forEach((row, y) => {
        for (let x = 0; x < row.length; x++) {
            if (row[x] === "1") {
                rects.push({ x, y });
            }
        }
    });

    return (
        <svg
            viewBox="0 0 13 11"
            shapeRendering="crispEdges"
            aria-hidden="true"
            className={`select-none pointer-events-none ${className}`}
        >
            {rects.map((cell, idx) => (
                <rect
                    key={idx}
                    x={cell.x}
                    y={cell.y}
                    width="1"
                    height="1"
                    fill="var(--emblem-fill)"
                />
            ))}
        </svg>
    );
};
