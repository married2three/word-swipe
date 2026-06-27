export interface ThemeVars {
  background: string;
  foreground: string;
  card: string;
  "card-foreground": string;
  primary: string;
  "primary-foreground": string;
  secondary: string;
  "secondary-foreground": string;
  muted: string;
  "muted-foreground": string;
  accent: string;
  "accent-foreground": string;
  border: string;
  ring: string;
  tile: string;
  "tile-foreground": string;
  "tile-border": string;
  coin: string;
  "coin-foreground": string;
}

export interface Theme {
  id: string;
  name: string;
  emoji: string;
  cost: number;
  preview: string[]; // 4 swatches for the shop
  vars: ThemeVars;
}

export const THEMES: Theme[] = [
  {
    id: "default",
    name: "Lemon Lavender",
    emoji: "🍋",
    cost: 0,
    preview: ["#f1f9b9", "#e7ddfb", "#f3e9b6", "#e6cf6a"],
    vars: {
      background: "72 90% 92%",
      foreground: "260 20% 15%",
      card: "0 0% 100%",
      "card-foreground": "260 20% 15%",
      primary: "72 95% 68%",
      "primary-foreground": "260 20% 15%",
      secondary: "245 100% 88%",
      "secondary-foreground": "260 20% 15%",
      muted: "72 40% 85%",
      "muted-foreground": "260 10% 40%",
      accent: "245 100% 88%",
      "accent-foreground": "260 20% 15%",
      border: "72 30% 80%",
      ring: "72 95% 68%",
      tile: "40 60% 82%",
      "tile-foreground": "30 40% 20%",
      "tile-border": "40 40% 65%",
      coin: "45 100% 55%",
      "coin-foreground": "30 60% 20%",
    },
  },
  {
    id: "bubblegum",
    name: "Bubblegum",
    emoji: "🍬",
    cost: 200,
    preview: ["#ffd6ec", "#ff8fc7", "#ffc2e0", "#d63384"],
    vars: {
      background: "330 100% 95%",
      foreground: "330 40% 18%",
      card: "0 0% 100%",
      "card-foreground": "330 40% 18%",
      primary: "330 90% 70%",
      "primary-foreground": "0 0% 100%",
      secondary: "290 80% 85%",
      "secondary-foreground": "330 40% 18%",
      muted: "330 60% 90%",
      "muted-foreground": "330 20% 40%",
      accent: "290 80% 85%",
      "accent-foreground": "330 40% 18%",
      border: "330 60% 85%",
      ring: "330 90% 70%",
      tile: "340 90% 88%",
      "tile-foreground": "330 50% 25%",
      "tile-border": "330 70% 75%",
      coin: "45 100% 60%",
      "coin-foreground": "30 60% 20%",
    },
  },
  {
    id: "midnight",
    name: "Midnight",
    emoji: "🌙",
    cost: 300,
    preview: ["#13132b", "#2d2d6e", "#7a6bff", "#f0c64a"],
    vars: {
      background: "245 35% 12%",
      foreground: "245 40% 92%",
      card: "245 30% 18%",
      "card-foreground": "245 40% 92%",
      primary: "250 90% 70%",
      "primary-foreground": "245 35% 10%",
      secondary: "280 70% 65%",
      "secondary-foreground": "0 0% 100%",
      muted: "245 25% 22%",
      "muted-foreground": "245 20% 70%",
      accent: "280 70% 65%",
      "accent-foreground": "0 0% 100%",
      border: "245 25% 28%",
      ring: "250 90% 70%",
      tile: "245 30% 25%",
      "tile-foreground": "245 40% 95%",
      "tile-border": "250 50% 40%",
      coin: "45 100% 60%",
      "coin-foreground": "30 60% 15%",
    },
  },
  {
    id: "sunset",
    name: "Sunset Glow",
    emoji: "🌅",
    cost: 400,
    preview: ["#ffd1a4", "#ff7a59", "#ff4775", "#7a1a6b"],
    vars: {
      background: "25 100% 92%",
      foreground: "320 50% 18%",
      card: "0 0% 100%",
      "card-foreground": "320 50% 18%",
      primary: "12 95% 62%",
      "primary-foreground": "0 0% 100%",
      secondary: "340 90% 70%",
      "secondary-foreground": "0 0% 100%",
      muted: "25 70% 88%",
      "muted-foreground": "320 30% 35%",
      accent: "340 90% 70%",
      "accent-foreground": "0 0% 100%",
      border: "25 60% 80%",
      ring: "12 95% 62%",
      tile: "35 90% 80%",
      "tile-foreground": "320 50% 20%",
      "tile-border": "20 70% 65%",
      coin: "45 100% 55%",
      "coin-foreground": "30 60% 20%",
    },
  },
  {
    id: "emoji",
    name: "Emoji Pop",
    emoji: "🎉",
    cost: 500,
    preview: ["#fff9c4", "#80deea", "#ff80ab", "#a5d6a7"],
    vars: {
      background: "55 100% 92%",
      foreground: "230 40% 18%",
      card: "0 0% 100%",
      "card-foreground": "230 40% 18%",
      primary: "190 80% 60%",
      "primary-foreground": "0 0% 100%",
      secondary: "340 90% 78%",
      "secondary-foreground": "230 40% 18%",
      muted: "55 70% 85%",
      "muted-foreground": "230 20% 40%",
      accent: "120 50% 75%",
      "accent-foreground": "230 40% 18%",
      border: "55 50% 78%",
      ring: "190 80% 60%",
      tile: "55 100% 85%",
      "tile-foreground": "230 40% 18%",
      "tile-border": "45 70% 60%",
      coin: "45 100% 55%",
      "coin-foreground": "30 60% 20%",
    },
  },
  {
    id: "forest",
    name: "Forest Mint",
    emoji: "🌿",
    cost: 350,
    preview: ["#dff5e1", "#4caf7d", "#2e7d52", "#a8e6c3"],
    vars: {
      background: "140 60% 92%",
      foreground: "160 50% 12%",
      card: "0 0% 100%",
      "card-foreground": "160 50% 12%",
      primary: "150 60% 45%",
      "primary-foreground": "0 0% 100%",
      secondary: "180 60% 75%",
      "secondary-foreground": "160 50% 15%",
      muted: "140 40% 85%",
      "muted-foreground": "160 20% 35%",
      accent: "180 60% 75%",
      "accent-foreground": "160 50% 15%",
      border: "140 35% 78%",
      ring: "150 60% 45%",
      tile: "130 60% 82%",
      "tile-foreground": "160 50% 18%",
      "tile-border": "140 40% 60%",
      coin: "45 100% 55%",
      "coin-foreground": "30 60% 20%",
    },
  },
];

export function getTheme(id: string): Theme {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}

export function applyTheme(id: string) {
  if (typeof document === "undefined") return;
  const theme = getTheme(id);
  const root = document.documentElement;
  Object.entries(theme.vars).forEach(([k, v]) => {
    root.style.setProperty(`--${k}`, v);
  });
}