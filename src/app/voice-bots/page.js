import { getContent } from "@/content";
import { ROUTES } from "@/config/routes";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import VoiceBotsHero from "@/components/voiceBots/VoiceBotsHero";
import { BotLanguagesSection, DoesSection, FitSection, TurnSection } from "@/components/voiceBots/BotSections";
import CtaSection from "@/components/sections/CtaSection";

const { voiceBots } = getContent();

export const metadata = {
    title: voiceBots.meta.title,
    description: voiceBots.meta.description,
    alternates: { canonical: ROUTES.voiceBots },
    // In development: kept out of search until it's announced.
    robots: { index: false, follow: false },
};

// Voice bots: the pitch and a demo call, what it does, where it fits, how a
// turn works, its languages, and a pilot to start with.
export default function VoiceBotsPage() {
    const { common, languages } = getContent();
    return (
        <>
            <SiteHeader t={common} />
            <main>
                <VoiceBotsHero t={voiceBots.hero} />
                <DoesSection t={voiceBots.does} />
                <FitSection t={voiceBots.fit} />
                <TurnSection t={voiceBots.turn} />
                <BotLanguagesSection t={voiceBots.languages} tl={languages} />
                <CtaSection t={voiceBots.cta} trust={common.trust} links={{ primary: ROUTES.sales, secondary: ROUTES.sales }} />
            </main>
            <SiteFooter t={common} />
        </>
    );
}
