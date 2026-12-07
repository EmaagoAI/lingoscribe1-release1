"use client";
import { getRecording } from "@/data/recordings";
import { clock } from "@/lib/format";
import NativeText from "@/components/ui/NativeText";
import PlayButton from "@/components/player/PlayButton";
import Waveform from "@/components/player/Waveform";
import { PlayerProvider, usePlayer } from "@/components/player/PlayerProvider";

// The site's Arabic sample: its audio and Arabic text, with the same sentences in Urdu and English.
const CLIP = getRecording("arabic");
const URDU = CLIP.segments.map((s) => s.urdu).join(" ");
const ENGLISH = CLIP.segments.map((s) => s.translation).join(" ");
const ARABIC = CLIP.segments.map((s) => s.text).join(" ");
const LABEL = "m-0 text-[12.5px] font-semibold uppercase tracking-[0.03em] text-fg-muted";
const NATIVE = "m-0 text-[19px] leading-[1.85] text-fg";

// Play button, wave and time, the same player as the home page hero.
function Player({ t }) {
    const { state, recording, toggle } = usePlayer();
    return (
        <div className="flex items-center gap-4">
            <PlayButton playing={state.playing} onClick={toggle} label={state.playing ? t.pause : t.play} size={48}
                invite={!state.started && !state.finished} />
            <Waveform label={t.seek} height={40} />
            <span className="shrink-0 text-[15px] font-semibold tabular-nums text-fg">
                {clock(state.time)}<span className="font-normal text-fg-muted"> / {clock(Math.round(recording.duration))}</span>
            </span>
        </div>
    );
}

// Platform hero: a sample result from the playground, Urdu speech turned into Arabic speech, in the screenshot
// frame. "Urdu → Arabic" on top, then four boxes: the Urdu transcript and its English, the Arabic text and the
// Arabic speech.
//   t  content.platform.hero.demo
export default function HeroResult({ t }) {
    return (
        <PlayerProvider recordingId={CLIP.id}>
            <div className="animate-rise rounded-[18px] border border-rule bg-panel p-1.5 shadow-card [animation-delay:200ms]">
                <div className="grid overflow-hidden rounded-[13px] border border-rule bg-panel md:grid-cols-2">
                    <div className="flex items-center justify-end gap-2.5 border-b border-rule px-6 py-4 text-[14.5px] font-semibold text-fg md:col-span-2">
                        {t.from}
                        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" className="stroke-fg-muted" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13M13 7l5 5-5 5" /></svg>
                        {t.to}
                    </div>
                    <div className="flex flex-col gap-2.5 border-b border-rule px-6 py-[22px] md:border-r">
                        <p className={LABEL}>{t.urdu}</p>
                        <NativeText lang="ur" as="p" className={NATIVE}>{URDU}</NativeText>
                    </div>
                    <div className="flex flex-col gap-2 border-b border-rule bg-soft px-6 py-[22px]">
                        <p className={LABEL}>{t.english}</p>
                        <p className="m-0 font-serif text-[19px] leading-normal text-fg">{ENGLISH}</p>
                    </div>
                    <div className="flex flex-col gap-2.5 border-b border-rule px-6 py-[22px] md:border-b-0 md:border-r">
                        <p className={LABEL}>{t.arabic}</p>
                        <NativeText lang="ar" as="p" className={NATIVE}>{ARABIC}</NativeText>
                    </div>
                    <div className="flex flex-col gap-4 bg-soft px-6 py-[22px]">
                        <p className={LABEL}>{t.speech}</p>
                        <Player t={t} />
                    </div>
                </div>
            </div>
        </PlayerProvider>
    );
}
