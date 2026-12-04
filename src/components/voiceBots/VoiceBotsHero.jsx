import { ROUTES } from "@/config/routes";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import HeroWave from "./HeroWave";

// Voice bots opening, laid out like the Platform hero: a badge and the title
// on the left, the line, buttons and note on the right, then a voice wave
// with a ringing phone where other pages show a picture.
//   t  content.voiceBots.hero
export default function VoiceBotsHero({ t }) {
    return (
        <section aria-labelledby="page-title" className="bg-bg pb-14 pt-11 md:pb-24 md:pt-20">
            <Container className="flex flex-col gap-9 md:gap-12">
                <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
                    <div className="flex animate-rise flex-col gap-5">
                        <span className="inline-flex min-h-[34px] items-center gap-2 self-start rounded-full border border-rule bg-soft px-[15px] text-[14.5px] font-medium text-fg-muted">
                            <span aria-hidden="true" className="size-2 rounded-full bg-tide" />{t.badge}
                        </span>
                        <h1 id="page-title"
                            className="m-0 max-w-[14ch] text-balance text-[46px] font-semibold leading-[.98] tracking-[-0.045em] text-fg [font-variation-settings:'wdth'_90] md:text-[68px] lg:text-[80px]">
                            {t.title}
                        </h1>
                    </div>
                    <div className="flex animate-rise flex-col gap-5 [animation-delay:120ms]">
                        <p className="m-0 max-w-[30em] text-pretty text-[17px] leading-relaxed text-fg-muted md:text-[19px]">{t.subtitle}</p>
                        <div className="flex flex-wrap items-center gap-3">
                            <Button href={ROUTES.sales} size="lg">{t.primary}</Button>
                            <Button href="#fit" variant="secondary" size="lg">{t.secondary}</Button>
                        </div>
                        <span className="text-[14.5px] leading-[1.45] text-fg-muted">{t.note}</span>
                    </div>
                </div>
                <div className="animate-rise [animation-delay:200ms]">
                    <HeroWave />
                </div>
            </Container>
        </section>
    );
}
