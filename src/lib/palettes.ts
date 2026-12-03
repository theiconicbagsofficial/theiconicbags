export type PaletteId =
  | "warm-neutrals"
  | "black-gold"
  | "navy-ivory"
  | "sage-cream"
  | "rose-burgundy"
  | "terracotta-sand";

export interface PaletteOption {
  id: PaletteId;
  number: number;
  name: string;
  isDefault?: boolean;
  tokens: {
    blush: string; // page background
    cream: string; // surface
    ink: string; // main text
    rose: string; // main accent
    berry: string; // dark accent (buttons, links, high-contrast surfaces)
    roseSoft: string; // soft accent
    gold: string; // secondary accent
    line: string; // borders
    muted: string; // secondary text
  };
}

export const PALETTE_OPTIONS: PaletteOption[] = [
  {
    id: "warm-neutrals",
    number: 1,
    name: "Warm Beige",
    isDefault: true,
    tokens: {
      blush: "#FAF6EE",
      cream: "#EFE4D2",
      ink: "#2B2118",
      rose: "#A67C52",
      berry: "#5C4028",
      roseSoft: "#E3D2B8",
      gold: "#6E4A2C",
      line: "#DFD2BE",
      muted: "#635547",
    },
  },
  {
    id: "black-gold",
    number: 2,
    name: "Black & Gold",
    tokens: {
      blush: "#FAF7F0",
      cream: "#F3EDE0",
      ink: "#141210",
      rose: "#B8923A",
      berry: "#141210",
      roseSoft: "#E9D9A8",
      gold: "#745714",
      line: "#E4DCC8",
      muted: "#5E584F",
    },
  },
  {
    id: "navy-ivory",
    number: 3,
    name: "Navy & Ivory",
    tokens: {
      blush: "#FBF8F3",
      cream: "#F2ECE2",
      ink: "#1B2236",
      rose: "#B08D57",
      berry: "#1F2A44",
      roseSoft: "#E6D8BE",
      gold: "#1F2A44",
      line: "#E3DACB",
      muted: "#575F6F",
    },
  },
  {
    id: "sage-cream",
    number: 4,
    name: "Sage & Cream",
    tokens: {
      blush: "#FAF8F1",
      cream: "#EEF1E6",
      ink: "#1F2D24",
      rose: "#6F8F72",
      berry: "#3F5F47",
      roseSoft: "#CFDDCB",
      gold: "#3F5F47",
      line: "#DDE3D2",
      muted: "#526055",
    },
  },
  {
    id: "rose-burgundy",
    number: 5,
    name: "Rose & Burgundy",
    tokens: {
      blush: "#FDF5F5",
      cream: "#F8E6E8",
      ink: "#3A1520",
      rose: "#8E2F46",
      berry: "#5E1A2B",
      roseSoft: "#EFC9D0",
      gold: "#5E1A2B",
      line: "#EBD3D6",
      muted: "#6B5056",
    },
  },
  {
    id: "terracotta-sand",
    number: 6,
    name: "Terracotta & Sand",
    tokens: {
      blush: "#FBF3E8",
      cream: "#F3E4D0",
      ink: "#3B2A22",
      rose: "#C0603E",
      berry: "#8E3F24",
      roseSoft: "#F4D5C3",
      gold: "#8E3F24",
      line: "#E6D3BC",
      muted: "#67544A",
    },
  },
];

export const DEFAULT_PALETTE_ID: PaletteId = "warm-neutrals";
