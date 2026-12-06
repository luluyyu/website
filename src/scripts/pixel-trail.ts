// Pixel trail: square pixels that follow the cursor inside an element marked
// with `data-pixel-trail`, then fade out. Tune the effect with these values.
const PIXEL_SIZE_IN_PIXELS = 10;
const PIXEL_MAX_OPACITY = 0.3;
const PIXEL_FADE_DURATION_IN_MILLISECONDS = 400;
const MAX_PIXELS_IN_TRAIL = 24;
// The color comes from this CSS variable (set in src/styles/global.css).
const PIXEL_COLOR_CSS_VARIABLE = "--color-pixel-trail";

interface TrailPixel {
  gridColumn: number;
  gridRow: number;
  createdAtMilliseconds: number;
}

function isPixelTrailAllowed(): boolean {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasHoveringMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  return !prefersReducedMotion && hasHoveringMouse;
}

export function attachPixelTrail(panel: HTMLElement): void {
  if (!isPixelTrailAllowed()) return;

  const pixelColor = getComputedStyle(panel).getPropertyValue(PIXEL_COLOR_CSS_VARIABLE).trim();
  if (!pixelColor) {
    throw new Error(`Pixel trail: CSS variable ${PIXEL_COLOR_CSS_VARIABLE} is not set.`);
  }

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  // Sits behind the panel's text so pixels never cover it, and ignores the
  // mouse so clicks and text selection go straight through.
  Object.assign(canvas.style, {
    position: "absolute",
    inset: "0",
    // Without an explicit display size the canvas shows at its drawing
    // resolution, which is 2x the panel on high-DPI screens.
    width: "100%",
    height: "100%",
    zIndex: "-1",
    pointerEvents: "none",
  });
  // A new stacking context keeps the canvas inside the panel, behind its
  // content but in front of the page background.
  panel.style.position = "relative";
  panel.style.isolation = "isolate";
  panel.prepend(canvas);

  const drawingContext = canvas.getContext("2d");
  if (!drawingContext) throw new Error("Pixel trail: 2D canvas is not supported.");

  let trailPixels: TrailPixel[] = [];
  let animationFrameId: number | null = null;

  function resizeCanvasToPanel(): void {
    const devicePixelRatio = window.devicePixelRatio || 1;
    canvas.width = Math.round(panel.clientWidth * devicePixelRatio);
    canvas.height = Math.round(panel.clientHeight * devicePixelRatio);
    // Draw in CSS pixels; the scale keeps squares crisp on high-DPI screens.
    drawingContext!.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }

  function drawFrame(nowMilliseconds: number): void {
    trailPixels = trailPixels.filter(
      (pixel) => nowMilliseconds - pixel.createdAtMilliseconds < PIXEL_FADE_DURATION_IN_MILLISECONDS,
    );

    drawingContext!.clearRect(0, 0, panel.clientWidth, panel.clientHeight);
    drawingContext!.fillStyle = pixelColor;
    for (const pixel of trailPixels) {
      const fadeProgress =
        (nowMilliseconds - pixel.createdAtMilliseconds) / PIXEL_FADE_DURATION_IN_MILLISECONDS;
      drawingContext!.globalAlpha = PIXEL_MAX_OPACITY * (1 - fadeProgress);
      drawingContext!.fillRect(
        pixel.gridColumn * PIXEL_SIZE_IN_PIXELS,
        pixel.gridRow * PIXEL_SIZE_IN_PIXELS,
        PIXEL_SIZE_IN_PIXELS,
        PIXEL_SIZE_IN_PIXELS,
      );
    }

    // Stop the loop entirely once every pixel has faded.
    animationFrameId = trailPixels.length > 0 ? requestAnimationFrame(drawFrame) : null;
  }

  function handlePointerMove(event: PointerEvent): void {
    const panelBounds = panel.getBoundingClientRect();
    // Measure from inside the border so the grid lines up with the canvas.
    const gridColumn = Math.floor((event.clientX - panelBounds.left - panel.clientLeft) / PIXEL_SIZE_IN_PIXELS);
    const gridRow = Math.floor((event.clientY - panelBounds.top - panel.clientTop) / PIXEL_SIZE_IN_PIXELS);

    const newestPixel = trailPixels[trailPixels.length - 1];
    const isSameGridCell =
      newestPixel !== undefined && newestPixel.gridColumn === gridColumn && newestPixel.gridRow === gridRow;
    if (isSameGridCell) return;

    trailPixels.push({ gridColumn, gridRow, createdAtMilliseconds: performance.now() });
    if (trailPixels.length > MAX_PIXELS_IN_TRAIL) trailPixels.shift();

    if (animationFrameId === null) animationFrameId = requestAnimationFrame(drawFrame);
  }

  resizeCanvasToPanel();
  new ResizeObserver(resizeCanvasToPanel).observe(panel);
  panel.addEventListener("pointermove", handlePointerMove);
}
