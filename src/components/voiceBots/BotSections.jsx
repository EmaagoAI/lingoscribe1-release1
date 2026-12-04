import { Check } from "lucide-react";
import { ROUTES } from "@/config/routes";
import { LANGUAGES } from "@/data/languages";
import { CALL_LANGUAGES } from "@/data/voiceBots";
import Container from "@/components/ui/Container";
import NativeText from "@/components/ui/NativeText";
import { SectionLead, SectionTitle } from "@/components/ui/SectionHeading";
import TextLink from "@/components/ui/TextLink";

// The voice bots page's middle sections. Each takes its own part of
// content.voiceBots as `t`.

const CARD = "flex flex-col rounded-2xl border border-rule bg-panel px-6 py-[26px]";

function Heading({ id, t }) {
    return (
        <div className="flex flex-col gap-3.5">
            <SectionTitle id={id} size="md">{t.title}</SectionTitle>
            <SectionLead className="max-w-[34em]">{t.body}</SectionLead>
        </div>
    );
}

// Four cards: what the bot does.
export function DoesSection({ t }) {
    return (
        <section aria-labelledby="does-title" className="bg-soft py-14 md:py-[104px]">
            <Container className="flex flex-col gap-10 md:gap-11">
                <Heading id="does-title" t={t} />
                <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
                    {t.items.map((item) => (
                        <li key={item.title} className={`${CARD} gap-3`}>
                            <h3 className="m-0 text-[19px] font-semibold leading-tight tracking-[-0.015em] text-fg">{item.title}</h3>
                            <p className="m-0 text-pretty text-[15.5px] leading-relaxed text-fg-muted">{item.body}</p>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}

// Where it fits: the line on the left, a ticked list on the right.
export function FitSection({ t }) {
    return (
        <section id="fit" aria-labelledby="fit-title" className="scroll-mt-20 bg-bg py-14 md:py-[104px]">
            <Container className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
                <Heading id="fit-title" t={t} />
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0 lg:pt-2">
                    {t.items.map((item) => (
                        <li key={item.lead} className="flex items-start gap-2.5 text-[16.5px] leading-normal text-fg-muted">
                            <Check size={18} strokeWidth={2.4} className="mt-[3px] shrink-0 text-tide" aria-hidden="true" />
                            <span><span className="font-semibold text-fg">{item.lead}</span> {item.text}</span>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}

// How a turn works: hears, decides, speaks, then the round trip.
export function TurnSection({ t }) {
    return (
        <section aria-labelledby="turn-title" className="bg-soft py-14 md:py-[104px]">
            <Container className="flex flex-col gap-10 md:gap-11">
                <Heading id="turn-title" t={t} />
                <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
                    {t.steps.map((step) => (
                        <li key={step.tag} className={`${CARD} gap-2.5`}>
                            <span className="text-sm font-semibold text-link">{step.tag}</span>
                            <h3 className="m-0 text-[19px] font-semibold leading-tight tracking-[-0.015em] text-fg">{step.title}</h3>
                            <p className="m-0 text-pretty text-[15.5px] leading-relaxed text-fg-muted">{step.body}</p>
                        </li>
                    ))}
                </ol>
                <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-rule pt-6">
                    <span className="text-[17px] font-semibold text-fg">{t.roundTrip}</span>
                    <span className="min-w-0 flex-[999_1_260px] text-[15.5px] leading-normal text-fg-muted">{t.roundTripBody}</span>
                    <TextLink href={ROUTES.developers} className="text-[15.5px]">{t.link}</TextLink>
                </div>
            </Container>
        </section>
    );
}

// The languages it answers in today, and what's next.
//   tl  content.languages
export function BotLanguagesSection({ t, tl }) {
    return (
        <section aria-labelledby="lang-title" className="bg-bg py-14 md:py-[104px]">
            <Container className="flex flex-col gap-8">
                <Heading id="lang-title" t={t} />
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {CALL_LANGUAGES.map(({ id }) => (
                        <li key={id} className="inline-flex min-h-10 items-center gap-2.5 rounded-full border border-primary bg-chip-on px-4 text-[14.5px] font-medium text-fg">
                            {tl.names[id]}
                            <NativeText lang={id} className="opacity-70">{LANGUAGES[id].native}</NativeText>
                        </li>
                    ))}
                    <li className="inline-flex min-h-10 items-center rounded-full border border-rule bg-panel px-4 text-[14.5px] font-medium text-fg-muted">{t.next}</li>
                </ul>
                <TextLink href={ROUTES.languages} className="text-[15.5px]">{t.link}</TextLink>
            </Container>
        </section>
    );
}
