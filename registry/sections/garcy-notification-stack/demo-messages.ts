const face = (id: string) => `https://images.unsplash.com/${id}?w=192&h=192&q=80&auto=format&fit=crop`;
const FACES = [
  "photo-1544005313-94ddf0286df2", "photo-1506794778202-cad84cf45f1d", "photo-1438761681033-6461ffad8d80", "photo-1500648767791-00dcc994a43e",
  "photo-1494790108377-be9c29b29330", "photo-1507003211169-0a1dd7228f2d", "photo-1472099645785-5658abf4ff4e",
];

/** Neutral sample messages (same count and lengths as the source). */
export const DEMO_MESSAGES = [
  { sender: "A familiar stranger", text: "Hey, who made your brand?" },
  { sender: "The one who left you on read", text: "Your site is great. Which studio is that?" },
  { sender: "Your old boss", text: "A friend recommended your site to me." },
  { sender: "The one who said no", text: "A friend just sent me your site." },
];

/** Sixteen portraits in four rows of four, like the source sprite. */
export const DEMO_PORTRAITS = Array.from({ length: 16 }, (_, i) => face(FACES[(i + Math.floor(i / 4)) % FACES.length]));

export const DEMO_REEL_POSTER = "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1920&q=75&auto=format&fit=crop";
