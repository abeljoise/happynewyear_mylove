export interface MemoryMilestone {
  id: string;
  dateLabel: string;
  yearLabel: string;
  title: string;
  subtitle: string;
  shortNote: string;
  /** Keep personal memories editable; do not invent details. */
  expandedNote: string;
  handwrittenCaption: string;
  locationPlaceholder?: string;
  /** Put your image in `public/images/` and set the path here, e.g. "/images/us3.jpeg" */
  imageSrc?: string;
  imageAlt: string;
  /** Decorative accent when no photo has been added yet */
  placeholderTheme: "lavender" | "blush" | "gold" | "midnight" | "cream";
  featured?: boolean;
  /** Optional custom badge label for special dates */
  badgeLabel?: string;
  tiltDegrees: number;
  tapeColor: "dusty-pink" | "gold" | "lavender" | "cream";
}

export const memoriesConfig = {
  heading: "Well, this was unexpected...",
  subtitle: "How a random Hinge match became someone special.",
  annotation: "December really outdid itself this year",
  milestones: [
    {
      id: "dec-5",
      dateLabel: "December 5",
      yearLabel: "2026",
      title: "The beginning of our story.",
      subtitle: "One random Hinge match.",
      shortNote:
        "The day a simple match quietly turned into the start of something I didn't know I was looking for.",
      expandedNote:
        "Funny how one small notification on a random December day can change the whole mood of your year. So glad I matched with you, babe. ❤️",
      handwrittenCaption: "dec 5 — plot twist begins",
      locationPlaceholder: "Hinge",
      imageSrc: "/images/dec-5.jpg",
      imageAlt:
        "Dreamy illustration of a starry evening notification sparking a new beginning on December 5",
      placeholderTheme: "lavender",
      featured: false,
      tiltDegrees: -2.2,
      tapeColor: "gold",
    },
    {
      id: "dec-8",
      dateLabel: "December 8",
      yearLabel: "2026",
      title: "Our first date.",
      subtitle: "The day everything felt a little brighter.",
      shortNote:
        "Three days after matching, we finally met in person — and suddenly December 8 became a date I'll always remember.",
      expandedNote:
        "Our very first date — and somehow everything felt easy, warm, and genuinely worth remembering right from the start.",
      handwrittenCaption: "dec 8 — my favourite plot twist ★",
      locationPlaceholder: "First Date",
      imageSrc: "/images/dec-8.jpg",
      imageAlt:
        "Dreamy illustration of a cozy twilight café table for two under fairy lights for December 8",
      placeholderTheme: "blush",
      featured: true,
      badgeLabel: "First Date",
      tiltDegrees: 1.4,
      tapeColor: "dusty-pink",
    },
    {
      id: "dec-29",
      dateLabel: "December 29",
      yearLabel: "2026",
      title: "I asked you to be mine.",
      subtitle: "The bravest (and best) question I asked all year.",
      shortNote:
        "We met again on December 29, and I finally proposed to you — because honestly, there was no one else I wanted stepping into 2027 with me.",
      expandedNote:
        "December 29 will always be one of my favourite dates. Asking you to be mine was easily the best decision I made in 2026.",
      handwrittenCaption: "dec 29 — officially us ❤️",
      locationPlaceholder: "Proposal Day",
      imageSrc: "/images/us2.jpeg",
      imageAlt: "Our photo together from December 29, the day I proposed",
      placeholderTheme: "gold",
      featured: true,
      badgeLabel: "The Proposal",
      tiltDegrees: -1.3,
      tapeColor: "gold",
    },
    {
      id: "dec-30",
      dateLabel: "December 30",
      yearLabel: "2026",
      title: "Our first kiss.",
      subtitle: "Okay, now the movie is officially real.",
      shortNote:
        "We met again the very next day, and December 30 gave us our very first kiss — the sweetest way to end 2026.",
      expandedNote:
        "December 30 — our very first kiss, and officially one of my favourite memories saved right here in our little scrapbook. 😘",
      handwrittenCaption: "dec 30 — our first kiss 😘",
      locationPlaceholder: "Best Day Ever",
      imageSrc: "/images/us3.jpeg",
      imageAlt: "Our photo from December 30, the day of our first kiss",
      placeholderTheme: "midnight",
      featured: true,
      badgeLabel: "First Kiss",
      tiltDegrees: 1.6,
      tapeColor: "lavender",
    },
    {
      id: "milestone-next",
      dateLabel: "Next Chapter",
      yearLabel: "Someday ✨",
      title: "It's us.",
      subtitle: "No pressure, babe... just manifesting a little.",
      shortNote:
        "Okay, maybe I'm jumping a few chapters ahead, but honestly? I already like the sound of forever with you.",
      expandedNote:
        "Until then, let's collect every silly date, late-night laugh, and unforgettable memory between December 2026 and this picture. ❤️",
      handwrittenCaption: "spoiler alert: it's us 💍",
      locationPlaceholder: "Somewhere magical",
      imageSrc: "/images/future-us.jpg",
      imageAlt:
        "Dreamy illustration of a happy married couple holding hands under starry fairy lights",
      placeholderTheme: "cream",
      featured: true,
      badgeLabel: "It's Us 💍",
      tiltDegrees: -1.2,
      tapeColor: "dusty-pink",
    },
  ] as MemoryMilestone[],
};
