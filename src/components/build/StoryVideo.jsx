"use client";

import { useRef, useState } from "react";
import { STORY_VIDEO } from "@/data/build";
import PlayButton from "@/components/player/PlayButton";

// The story video with the site's pulsing play button in the middle. Until
// it is first played only that button shows; after that the browser's own
// controls take over (pause, seek, volume), so there is never a second play
// button on screen.
// `t` is content.build.story.video.
export default function StoryVideo({ t }) {
    const ref = useRef(null);
    const [started, setStarted] = useState(false);
    return (
        <div className="relative flex flex-1 items-center overflow-hidden rounded-[14px] bg-black">
            {/* plays only when asked, so it never moves on its own */}
            <video ref={ref} controls={started} preload="none" playsInline poster={STORY_VIDEO.poster}
                width={STORY_VIDEO.width} height={STORY_VIDEO.height}
                onPlay={() => setStarted(true)}
                className="block aspect-video h-auto w-full bg-black object-contain lg:aspect-auto lg:h-full">
                <source src={STORY_VIDEO.src} type="video/mp4" />
                {t.fallback}
            </video>
            {!started && (
                <PlayButton playing={false} invite size={72} label={t.play} onClick={() => ref.current?.play()}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hover:-translate-y-1/2" />
            )}
        </div>
    );
}
