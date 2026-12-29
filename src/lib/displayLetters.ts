export interface DisplayGlyph {
  char: string;
  x: number;
  width: number;
  d: string;
}

export interface DisplayWord {
  word: string;
  width: number;
  height: number;
  letters: DisplayGlyph[];
}

const GLYPH_WIDTHS: Record<string, number> = {
  L: 102,
  I: 52,
  V: 118,
  E: 106,
  F: 102,
  O: 124,
  W: 146,
  B: 116,
  A: 118,
  P: 112,
  S: 112,
  D: 116,
  T: 108,
  K: 116,
};

// All paths drawn on a 100-unit cap height with a 2-unit top offset (viewBox height 104)
// and evenodd fill rule so custom counters punch cleanly.
const GLYPH_PATHS: Record<string, string> = {
  L: "M0 2H34V70H102V102H0Z",
  I: "M8 2H44V102H8Z",
  V: "M0 2H35L59 68L83 2H118L76 102H42Z",
  E: "M0 2H106V30H34V39H94V65H34V74H106V102H0Z",
  F: "M0 2H102V30H34V40H90V67H34V102H0Z",
  O: "M62 2C102 2 124 21 124 52C124 83 102 102 62 102C22 102 0 83 0 52C0 21 22 2 62 2ZM62 29C42 29 33 38 33 52C33 66 42 75 62 75C82 75 91 66 91 52C91 38 82 29 62 29Z",
  W: "M0 2H32L46 65L61 2H85L100 65L114 2H146L116 102H86L73 46L60 102H30Z",
  B: "M0 2H74C100 2 114 14 114 30C114 41 106 48 96 51C108 54 116 62 116 74C116 90 101 102 75 102H0ZM33 24V42H70C80 42 84 38 84 33C84 28 80 24 70 24ZM33 60V79H72C82 79 86 75 86 70C86 64 82 60 72 60Z",
  A: "M42 2H76L118 102H84L77 83H41L34 102H0ZM59 31L48 59H70Z",
  P: "M0 2H74C100 2 112 16 112 36C112 56 100 70 74 70H34V102H0ZM34 27V45H70C79 45 83 41 83 36C83 31 79 27 70 27Z",
  S: "M96 29C86 24 72 22 57 22C43 22 36 25 36 30C36 36 46 38 66 41C95 45 112 54 112 72C112 91 93 102 58 102C35 102 15 97 2 88L15 67C27 74 42 78 58 78C73 78 80 75 80 70C80 64 71 62 50 59C20 55 4 47 4 30C4 12 23 2 58 2C78 2 96 6 109 14Z",
  D: "M0 2H64C98 2 116 20 116 52C116 84 98 102 64 102H0ZM34 28V76H62C78 76 86 67 86 52C86 37 78 28 62 28Z",
  T: "M0 2H108V30H71V102H37V30H0Z",
  K: "M0 2H34V40L74 2H114L67 49L116 102H75L34 54V102H0Z",
};

function buildWord(word: string, gap = 14, customWidths?: Record<number, number>): DisplayWord {
  const letters: DisplayGlyph[] = [];
  let cursor = 0;

  for (let i = 0; i < word.length; i++) {
    const char = word[i];
    const width = customWidths?.[i] ?? GLYPH_WIDTHS[char] ?? 100;
    letters.push({
      char,
      x: cursor,
      width,
      d: GLYPH_PATHS[char] ?? "",
    });
    cursor += width + (i < word.length - 1 ? gap : 0);
  }

  return {
    word,
    width: cursor,
    height: 104,
    letters,
  };
}

export const DISPLAY_WORDS: Record<
  "LIVE" | "FLOW" | "WEB" | "APP" | "OPS" | "ADS" | "SPOT" | "BOOK",
  DisplayWord
> = {
  // Replace I at index 1 with the chrome flower signal (generous slot width)
  LIVE: buildWord("LIVE", 14, { 1: 112 }),
  FLOW: buildWord("FLOW", 14),
  WEB: buildWord("WEB", 14),
  APP: buildWord("APP", 14),
  OPS: buildWord("OPS", 14),
  ADS: buildWord("ADS", 14),
  SPOT: buildWord("SPOT", 14),
  BOOK: buildWord("BOOK", 12),
};
