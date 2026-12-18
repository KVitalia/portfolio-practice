type PixelGridProps = {
  /** Tiles per row/column. Osmo's default pixelated-image-reveal grid is 7×7. */
  gridSize?: number;
  className?: string;
};

/**
 * Absolutely-positioned grid of solid tiles meant to sit over a photo inside
 * a `relative overflow-hidden` container (as a sibling after the image).
 * Plain `display: block` divs, so the server-rendered markup already shows
 * the photo fully covered — nothing flashes uncovered before the reveal.
 * `useFirstScreenReveal` hides each tile (tagged `data-reveal-pixel`) in a
 * random stagger to dissolve the mosaic into the photo underneath.
 */
export function PixelGrid({ gridSize = 7, className }: PixelGridProps) {
  const pixelSize = 100 / gridSize;
  const tiles = Array.from({ length: gridSize * gridSize });

  return (
    <div className={`pointer-events-none absolute inset-0 ${className ?? ""}`}>
      {tiles.map((_, index) => {
        const row = Math.floor(index / gridSize);
        const col = index % gridSize;
        return (
          <div
            key={index}
            data-reveal-pixel
            className="absolute bg-accent"
            style={{
              width: `${pixelSize}%`,
              height: `${pixelSize}%`,
              left: `${col * pixelSize}%`,
              top: `${row * pixelSize}%`,
            }}
          />
        );
      })}
    </div>
  );
}
