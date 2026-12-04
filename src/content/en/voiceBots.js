// Text for the voice bots page (/voice-bots).
export const voiceBots = {
    meta: {
        title: "Voice bots",
        description: "Early access: a voice bot that answers the phone in Urdu, Pashto, Punjabi or Sindhi, understands the dialect, answers in it, and hands over to a person when it should.",
    },

    hero: {
        badge: "Early access",
        title: "Answer the phone in their language.",
        subtitle: "A voice bot that takes the call in Urdu, Pashto, Punjabi or Sindhi, understands the dialect, answers in it, and hands over to a person when it should.",
        primary: "Request early access",
        secondary: "See where it fits",
        note: "Pilots start with one number and one call flow.",
    },

    does: {
        title: "What it does on a call",
        body: "The same models behind the platform, answering in real time instead of after the fact.",
        items: [
            { title: "Understands the dialect", body: "Not textbook Urdu. A caller from Makran or Waziristan is understood as they actually speak." },
            { title: "Answers in the same language", body: "In a voice you choose, or one cloned from a person on your team." },
            { title: "Holds the thread", body: "Keeps what was already said, so the caller never repeats an address or a date." },
            { title: "Hands over to a person", body: "On anything it should not decide, it transfers with the transcript so far." },
        ],
    },

    fit: {
        title: "Where it fits",
        body: "Anywhere a queue forms because there aren’t enough people who speak the caller’s language.",
        items: [
            { lead: "Contact centres:", text: "take the routine calls, in every dialect, at any hour" },
            { lead: "Public services:", text: "replace press-1-for-English menus with a conversation" },
            { lead: "Surveys and outreach:", text: "call thousands and record the answers as data" },
            { lead: "Clinics and field teams:", text: "book, confirm and remind without a literate form" },
        ],
    },

    turn: {
        title: "How a turn works",
        body: "Three steps, every time the caller stops speaking.",
        steps: [
            { tag: "Hears", title: "Speech to text", body: "The caller’s words in their own language and dialect, as they speak." },
            { tag: "Decides", title: "Your call flow", body: "What to ask next, what to look up, when to pass the call to a person." },
            { tag: "Speaks", title: "Text to speech", body: "The answer, spoken in the same language, in a chosen or cloned voice." },
        ],
        roundTrip: "Round trip",
        roundTripBody: "Measured from the end of the caller’s sentence to the first word back.",
        link: "See the API",
    },

    languages: {
        title: "Languages it answers in",
        body: "Starting with the four we have the most speech for.",
        next: "Balochi, Brahui and English next",
        link: "All 15+ languages and dialects",
    },

    cta: {
        title: "Put it on one number first.",
        body: "Tell us the calls you get today and the languages they come in, and we’ll set up a pilot on a single number.",
        primary: "Request early access",
        secondary: "Talk to sales",
    },
};
