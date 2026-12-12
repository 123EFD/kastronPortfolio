import { useId } from "react";

// 32-column x 6-row organic 8-bit scattered pixel dither matrix ('1' = toColor, '.' = fromColor)
// Inspired by classic 1-bit / TBD brutalist 8-bit pixel transitions
const BASE_DITHER_ROWS = [
    "..1.....11....1......1....11....",
    ".111..1.111..11.1..111..1.11..1.",
    "11.11.111.11.1111.11.11.1111.11.",
    "111.111.111111.11111.11111.11111",
    "11111.1111.111111.111111.111.111",
    "11111111.11111111111.111111111.1",
];

const PIXEL_SIZE = 12; // 12px x 12px crisp square pixels
const COLS = 32;
const ROWS = BASE_DITHER_ROWS.length;
const TILE_WIDTH = COLS * PIXEL_SIZE; // 384px repeating tile
const TILE_HEIGHT = ROWS * PIXEL_SIZE; // 72px tall transition band

const rotateRow = (rowStr, offset, flipHorizontal) => {
    const len = rowStr.length;
    const shift = ((offset % len) + len) % len;
    const rotated = rowStr.slice(shift) + rowStr.slice(0, shift);
    return flipHorizontal ? rotated.split("").reverse().join("") : rotated;
};

/**
 * Crisp 8-bit scattered square-pixel transition band between two distinct section background colors.
 * Uses userSpaceOnUse SVG tiling so every pixel stays a true 1:1 square across mobile and 4K screens.
 */
export const PixelDitherDivider = ({
    fromColor = "var(--zone-about)",
    toColor = "var(--zone-skills)",
    variant = 0,
}) => {
    const rawId = useId().replace(/:/g, "");
    const patternId = `pixel-dither-${rawId}-${variant}`;

    const colShift = (variant * 9) % COLS;
    const flip = variant % 2 === 1;

    const toPixels = [];
    BASE_DITHER_ROWS.forEach((row, rIdx) => {
        const transformed = rotateRow(row, colShift + rIdx * 2, flip);
        for (let cIdx = 0; cIdx < COLS; cIdx++) {
            if (transformed[cIdx] === "1") {
                toPixels.push({
                    x: cIdx * PIXEL_SIZE,
                    y: rIdx * PIXEL_SIZE,
                });
            }
        }
    });

    return (
        <div
            aria-hidden="true"
            style={{ backgroundColor: fromColor }}
            className="relative w-full overflow-hidden select-none leading-none -my-[1px] z-10 pointer-events-none"
        >
            <svg
                width="100%"
                height={TILE_HEIGHT}
                className="block w-full"
                shapeRendering="crispEdges"
            >
                <defs>
                    <pattern
                        id={patternId}
                        x="0"
                        y="0"
                        width={TILE_WIDTH}
                        height={TILE_HEIGHT}
                        patternUnits="userSpaceOnUse"
                    >
                        <rect width={TILE_WIDTH} height={TILE_HEIGHT} fill={fromColor} />
                        {toPixels.map((px, idx) => (
                            <rect
                                key={idx}
                                x={px.x}
                                y={px.y}
                                width={PIXEL_SIZE}
                                height={PIXEL_SIZE}
                                fill={toColor}
                            />
                        ))}
                    </pattern>
                </defs>
                <rect width="100%" height={TILE_HEIGHT} fill={`url(#${patternId})`} />
            </svg>
            {/* 2px bottom anchor prevents subpixel DPI hairline seams */}
            <div style={{ backgroundColor: toColor }} className="w-full h-[2px]" />
        </div>
    );
};
