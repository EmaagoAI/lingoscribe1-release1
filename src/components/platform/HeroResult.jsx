"use client";
import { getRecording } from "@/data/recordings";
import { clock, fill } from "@/lib/format";
import NativeText from "@/components/ui/NativeText";
import PlayButton from "@/components/player/PlayButton";
import Waveform from "@/components/player/Waveform";
import { PlayerProvider, usePlayer } from "@/components/player/PlayerProvider";

// The site's Arabic sample: its audio, transcript and English.
const CLIP = getRecording("arabic");
const SOURCE = CLIP.segments.map((s) => s.text).join(" ");
const ENGLISH = CLIP.segments.map((s) => s.translation).join(" ");
const LABEL = "m-0 text-[12.5px] font-semibold uppercase tracking-[0.03em] text-fg-muted";

// Play button, wave and time, the same player as the home page hero.
function Player({ t }) {
    const { state, recording, toggle } = usePlayer();
    return (
        <div className="flex items-center gap-4 border-b border-rule px-6 py-4 sm:gap-5">
            <PlayButton playing={state.playing} onClick={toggle} label={state.playing ? t.pause : t.play} size={48}
                invite={!state.started && !state.finished} />
            <Waveform label={t.seek} height={40} />
            <span className="shrink-0 text-[15px] font-semibold tabular-nums text-fg">
                {clock(state.time)}<span className="font-normal text-fg-muted"> / {clock(Math.round(recording.duration))}</span>
            </span>
        </div>
    );
}

// Platform hero: a sample result from the playground (the Arabic recording
// with its transcript and English), in the screenshot frame.
//   t  content.platform.hero.demo
export default function HeroResult({ t }) {
    return (
        <PlayerProvider recordingId={CLIP.id}>
            <div className="animate-rise rounded-[18px] border border-rule bg-panel p-1.5 shadow-card [animation-delay:200ms]">
                <div className="overflow-hidden rounded-[13px] border border-rule bg-panel">
                    <div className="flex flex-wrap items-center gap-3 border-b border-rule px-6 py-4 text-[14.5px]">
                        <span className="inline-flex items-center gap-2.5 text-fg-muted">
                            <span aria-hidden="true" className="size-[7px] rounded-full bg-tide" />
                            {fill(t.recording, { time: clock(CLIP.duration) })}
                        </span>
                        <span className="ml-auto inline-flex items-center gap-2.5 font-semibold text-fg">
                            {t.from}
                            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" className="stroke-fg-muted" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13M13 7l5 5-5 5" /></svg>
                            {t.to}
                        </span>
                    </div>
                    <Player t={t} />
                    <div className="grid md:grid-cols-2">
                        <div className="flex flex-col gap-2.5 border-b border-rule px-6 py-[22px] md:border-b-0 md:border-r">
                            <p className={LABEL}>{t.transcription}</p>
                            <NativeText lang="ar" as="p" className="m-0 text-[19px] leading-[1.85] text-fg">{SOURCE}</NativeText>
                        </div>
                        <div className="flex flex-col gap-2 bg-soft px-6 py-[22px]">
                            <p className={LABEL}>{t.translation}</p>
                            <p className="m-0 font-serif text-[19px] leading-normal text-fg">{ENGLISH}</p>
                        </div>
                    </div>
                </div>
            </div>
        </PlayerProvider>
    );
}
