import { Phone } from "lucide-react";

// The voice bots hero's picture: a voice wave breathing across the page with
// a ringing phone at its centre. Decorative.

// Bar heights: tallest in the middle, tapering out, with a fixed speech-like
// jitter so server and browser draw the same thing.
const COUNT = 96;
const BARS = Array.from({ length: COUNT }, (_, i) => {
    const pos = i / (COUNT - 1);
    const bell = Math.exp(-((pos - 0.5) ** 2) / 0.06);
    const jitter = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    return {
        height: Math.round(10 + bell * (40 + jitter * 70) + jitter * 14),
        mix: Math.round(pos * 100),
        duration: (2.2 + (i % 6) * 0.35).toFixed(2),
        delay: (-((i * 0.23) % 3)).toFixed(2),
    };
});

export default function HeroWave() {
    return (
        <div aria-hidden="true" className="relative w-full">
            <div className="fade-edges flex h-[150px] items-center justify-between gap-[3px]">
                {BARS.map((b, i) => (
                    <span key={i} className="max-w-1.5 flex-1 animate-breath rounded-full opacity-80"
                        style={{
                            height: b.height,
                            background: `color-mix(in oklab, var(--primary), var(--tide) ${b.mix}%)`,
                            animationDuration: `${b.duration}s`,
                            animationDelay: `${b.delay}s`,
                        }} />
                ))}
            </div>
            <span className="absolute left-1/2 top-1/2 grid size-[76px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-bg">
                <span className="grid size-[60px] animate-ping-soft place-items-center rounded-full bg-primary text-on-primary shadow-[0_14px_32px_var(--glow)]">
                    <Phone size={24} className="animate-ring" />
                </span>
            </span>
        </div>
    );
}
