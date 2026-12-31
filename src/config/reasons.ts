export interface ConstellationReason {
  id: number;
  message: string;
  annotation: string;
  /** Position inside the constellation SVG/canvas (percentage 0-100) */
  x: number;
  y: number;
  /** Size tier for visual variety */
  size: "sm" | "md" | "lg";
}

export const reasonsConfig = {
  heading: "Reasons I want you in my 2027",
  subtitle:
    "Each glowing star holds a little truth. Tap all 12 to light up our constellation.",
  completedHeading: "Constellation complete ✨",
  completedMessage:
    "You found all 12 — though honestly, I could fill a whole galaxy with more.",
  /**
   * Connecting lines between star indices (1-based IDs) to form a romantic constellation.
   */
  connections: [
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 8],
    [8, 9],
    [9, 10],
    [10, 11],
    [11, 12],
    [12, 1],
    [2, 11],
    [4, 9],
    [6, 1],
  ] as [number, number][],
  reasons: [
    {
      id: 1,
      message: "Because your smile makes my day better.",
      annotation: "instant mood upgrade",
      x: 50,
      y: 22,
      size: "lg",
    },
    {
      id: 2,
      message: "Because you're my favourite notification.",
      annotation: "always replying too fast",
      x: 34,
      y: 16,
      size: "md",
    },
    {
      id: 3,
      message: "Because I love talking to you.",
      annotation: "even about nothing",
      x: 18,
      y: 26,
      size: "lg",
    },
    {
      id: 4,
      message: "Because even ordinary days feel special with you.",
      annotation: "little bit of magic",
      x: 15,
      y: 47,
      size: "md",
    },
    {
      id: 5,
      message: "Because I want more adventures with you.",
      annotation: "pack the snacks",
      x: 27,
      y: 66,
      size: "lg",
    },
    {
      id: 6,
      message: "Because your cuteness is honestly suspicious.",
      annotation: "under investigation",
      x: 41,
      y: 80,
      size: "md",
    },
    {
      id: 7,
      message: "Because you make me smile at my phone like an idiot.",
      annotation: "zero regrets",
      x: 55,
      y: 86,
      size: "lg",
    },
    {
      id: 8,
      message: "Because I love discovering little things about you.",
      annotation: "my favourite hobby",
      x: 69,
      y: 74,
      size: "md",
    },
    {
      id: 9,
      message: "Because I want to make more memories together.",
      annotation: "scrapbook is waiting",
      x: 82,
      y: 57,
      size: "lg",
    },
    {
      id: 10,
      message: "Because I love calling you babe.",
      annotation: "suits you way too well",
      x: 85,
      y: 35,
      size: "md",
    },
    {
      id: 11,
      message: "Because you make me look forward to tomorrow.",
      annotation: "especially 2027",
      x: 72,
      y: 18,
      size: "lg",
    },
    {
      id: 12,
      message: "Because you're simply you.",
      annotation: "the best reason of all",
      x: 50,
      y: 48,
      size: "lg",
    },
  ] as ConstellationReason[],
};
