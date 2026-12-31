/**
 * Editable relationship details & global site settings.
 * Change anything here without touching component code.
 */
export const relationshipConfig = {
  partnerName: "Lenita",
  partnerNickname: "babe",
  yourName: "Abel",
  yourSignOff: "your favourite idiot",
  upcomingYear: 2027,
  siteTitle: "A Little Universe, Just For You",
  siteDescription:
    "A romantic, playful New Year little universe made by Abel for Lenita.",

  /**
   * Optional password gate before entering the site.
   * Set `enabled: true` and change `password` to protect the entrance.
   */
  passwordGate: {
    enabled: false,
    password: "dec8", // e.g., date of your first date
    hint: "Hint: The date of our first date (e.g., dec8).",
    heading: "Psst... private universe.",
    subtitle: "Only one very specific human is allowed inside.",
    buttonLabel: "Unlock our little universe",
    wrongMessage: "Nope, nice try. Are you sure you're Lenita?",
  },

  /**
   * Background music settings.
   * Place your MP3 file in `public/audio/` and update `src` below.
   * Music ONLY plays after the visitor explicitly toggles it on.
   */
  music: {
    enabled: true,
    src: "/audio/Edd_Sheeran_-_Perfect_(mp3.pm).mp3",
    title: "Perfect — Ed Sheeran",
    artist: "For Lenita & Abel",
  },

  /**
   * Welcome hero copy (Section 1)
   */
  hero: {
    heading: "Hey, my favourite human.",
    subtitleLine1:
      "Before we step into another year, I made a little something for you.",
    subtitleLine2:
      "Actually, it's a whole little universe. And yes, you have to explore it.",
    buttonLabel: "Enter our little universe",
    annotation:
      "Made with love, a little madness, and an unreasonable amount of affection.",
  },
} as const;
