import { ROUTES } from "@/config/routes";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import TextLink from "@/components/ui/TextLink";

// How we build opening: the claim and why, two buttons, and a note for
// native speakers.
// `t` is content.build.hero.
export default function BuildHero({ t }) {
    return (
        <section aria-labelledby="page-title" className="bg-bg pb-10 pt-11 md:pb-[72px] md:pt-20">
            <Container className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
                <h1 id="page-title"
                    className="m-0 max-w-[15ch] animate-rise text-balance text-[46px] font-semibold leading-[.98] tracking-[-0.045em] text-fg [font-variation-settings:'wdth'_90] md:text-[68px] lg:text-[80px]">
                    {t.title}
                </h1>
                <div className="flex animate-rise flex-col gap-[22px] [animation-delay:120ms]">
                    <p className="m-0 max-w-[32em] text-pretty text-[17px] leading-relaxed text-fg-muted md:text-[19px]">{t.body}</p>
                    <div className="flex flex-wrap items-center gap-3">
                        <Button href={ROUTES.sales} size="lg">{t.primary}</Button>
                        <Button href={ROUTES.buildStory} variant="secondary" size="lg">{t.secondary}</Button>
                    </div>
                    <span className="flex flex-wrap items-center gap-x-1.5 text-[14.5px] leading-[1.45] text-fg-muted">
                        {t.note} <TextLink href={ROUTES.speakers}>{t.join}</TextLink>
                    </span>
                </div>
            </Container>
        </section>
    );
}
