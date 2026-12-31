export interface BucketListItem {
  id: string;
  label: string;
  note: string;
  icon:
    | "heart"
    | "sunset"
    | "utensils"
    | "camera"
    | "film"
    | "compass"
    | "plane"
    | "moon"
    | "sparkles"
    | "smile";
}

export const bucketListConfig = {
  heading: "Things I want us to do in 2027.",
  subtitle:
    "Because I have a feeling we have a lot of memories waiting for us.",
  annotation: "official shared journal — tick them off as we go!",
  completedBadge: "All ticked off! Time to dream up 2028 ✨",
  items: [
    {
      id: "cute-dates",
      label: "Go on more cute dates.",
      note: "Dress up, show up, steal fries.",
      icon: "heart",
    },
    {
      id: "watch-sunsets",
      label: "Watch sunsets together.",
      note: "Golden hour hits different with you.",
      icon: "sunset",
    },
    {
      id: "new-restaurants",
      label: "Try new restaurants.",
      note: "And probably share whatever looks best.",
      icon: "utensils",
    },
    {
      id: "silly-pictures",
      label: "Take silly pictures together.",
      note: "Zero serious poses allowed.",
      icon: "camera",
    },
    {
      id: "movie-night",
      label: "Have a movie night.",
      note: "Good snacks, questionable commentary.",
      icon: "film",
    },
    {
      id: "explore-places",
      label: "Explore new places.",
      note: "Get a little lost, make it an adventure.",
      icon: "compass",
    },
    {
      id: "little-trip",
      label: "Go on a little trip together.",
      note: "Playlist ready, window seat negotiable.",
      icon: "plane",
    },
    {
      id: "late-night-talks",
      label: "Have random late-night conversations.",
      note: "Deep thoughts and complete nonsense.",
      icon: "moon",
    },
    {
      id: "celebrate-wins",
      label: "Celebrate little achievements.",
      note: "Every win deserves a mini party.",
      icon: "sparkles",
    },
    {
      id: "future-laughs",
      label: "Make memories we will laugh about later.",
      note: "The best kind of stories.",
      icon: "smile",
    },
  ] as BucketListItem[],
};
