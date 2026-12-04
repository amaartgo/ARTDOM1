import React from 'react';

export const SIGNATURE_VIEWBOX = { width: 600, height: 220 } as const;

/**
 * Faithful vector paths of the official ARTDOM management handwritten signature.
 * Rendered in both the interactive SVG certificate stage and the high-res PNG exporter.
 */
export const ARTDOM_SIGNATURE_PATHS: readonly string[] = [
  // 1. Sweeping upper-right oval dome & long horizontal top bar + diagonal crossing swoop
  'M 248 36 C 254 14, 345 6, 448 22 C 534 36, 582 54, 578 66 C 574 76, 512 76, 396 74 C 266 72, 140 78, 72 90 C 58 93, 58 99, 74 100 C 110 101, 152 100, 192 99',
  'M 248 36 C 242 52, 268 74, 314 106 C 362 138, 412 174, 456 198',

  // 2. Right-side vertical curly flourish connecting down to the sharp lower-right loop
  'M 468 86 C 446 86, 434 92, 440 97 C 446 101, 464 98, 456 102 C 444 108, 434 118, 434 134 C 434 156, 452 180, 462 196 C 466 202, 456 202, 446 195 C 432 186, 416 176, 418 172 C 420 168, 438 170, 458 170',

  // 3. Central calligraphic script, top chevron accent, & middle extended loop
  'M 272 95 C 274 82, 278 75, 281 80 C 284 85, 286 92, 290 96',
  'M 192 99 C 166 98, 144 104, 146 111 C 148 118, 178 122, 198 115 C 186 122, 194 126, 214 118 C 204 126, 216 128, 236 118 C 228 128, 240 130, 260 120 C 254 130, 272 132, 305 122 C 344 110, 384 102, 398 106 C 406 110, 384 122, 336 128 C 292 134, 262 136, 258 140 C 254 144, 335 144, 508 144',

  // 4. Sweeping lower double-underline loop spanning left to right
  'M 508 144 C 370 144, 155 152, 42 168 C 22 172, 24 180, 48 179 C 170 176, 360 166, 514 162',
  'M 64 175 C 175 162, 345 150, 502 146',

  // 5. Left handwritten "2020" mark
  'M 22 142 C 26 134, 42 133, 40 141 C 38 148, 22 153, 20 156 C 28 155, 39 152, 46 150',
  'M 66 135 C 56 136, 51 144, 57 149 C 64 153, 76 146, 74 139 C 72 135, 68 134, 66 135',
  'M 82 132 C 88 125, 102 125, 100 133 C 97 140, 82 145, 80 148 C 88 147, 99 144, 106 142',
  'M 124 131 C 114 132, 109 139, 115 144 C 122 148, 134 142, 132 135 C 130 131, 126 130, 124 131',

  // 6. Subtle lower accent marks (tiny loop under center-left, short dash, & figure-8 mark)
  'M 226 152 C 216 149, 205 154, 207 160 C 209 165, 222 162, 225 155 C 223 163, 219 169, 217 173',
  'M 234 206 C 246 198, 266 194, 286 196',
  'M 340 185 C 328 183, 326 191, 340 194 C 358 197, 368 201, 356 206 C 344 209, 330 206, 332 199 C 334 194, 350 190, 356 186 C 358 183, 348 183, 340 185',
];

interface ArtdomSignatureProps {
  className?: string;
  ariaLabel?: string;
}

export function ArtdomSignature({
  className = '',
  ariaLabel = 'توقيع إدارة ARTDOM',
}: ArtdomSignatureProps) {
  return (
    <svg
      viewBox={`0 0 ${SIGNATURE_VIEWBOX.width} ${SIGNATURE_VIEWBOX.height}`}
      fill="none"
      role="img"
      aria-label={ariaLabel}
      data-testid="artdom-handwritten-signature"
      className={className}
    >
      {ARTDOM_SIGNATURE_PATHS.map((d, index) => (
        <path
          key={index}
          d={d}
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

/**
 * Draws the exact same ARTDOM handwritten signature onto a Canvas 2D context for PNG export.
 */
export function drawArtdomSignatureOnCanvas(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  topY: number,
  targetWidth: number,
  strokeColor: string,
): void {
  const scale = targetWidth / SIGNATURE_VIEWBOX.width;
  const startX = centerX - targetWidth / 2;
  ctx.save();
  ctx.translate(startX, topY);
  ctx.scale(scale, scale);
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const d of ARTDOM_SIGNATURE_PATHS) {
    ctx.stroke(new Path2D(d));
  }
  ctx.restore();
}
