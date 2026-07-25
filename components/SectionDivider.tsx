/** A subtle curved transition between sections of different background
 * tones, instead of a hard flat color cut. `from` matches the section
 * BEFORE this divider (used as this element's own background, so the
 * transition looks continuous); `to` matches the section AFTER it (the
 * fill color of the curve itself). */
export function SectionDivider({ from, to, flip = false }: { from: string; to: string; flip?: boolean }) {
  return (
    <div
      className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""}`}
      style={{ background: from }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 60" className="w-full h-[36px] sm:h-[56px] block" preserveAspectRatio="none">
        <path d="M0,30 C360,68 1080,-8 1440,30 L1440,60 L0,60 Z" fill={to} />
      </svg>
    </div>
  );
}
