export type GridSize = 10 | 12 | 14 | 15;
export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface WordPreset {
  id: string;
  label: string;
  suggestedTitle: string;
  words: string[];
}

export interface PlacedWord {
  word: string;
  startRow: number;
  startCol: number;
  endRow: number;
  endCol: number;
  dRow: number;
  dCol: number;
}

export interface SkippedWord {
  word: string;
  reason: 'too-long' | 'no-space' | 'limit';
}

export interface WordSearchPuzzle {
  size: GridSize;
  grid: string[][];
  placedWords: PlacedWord[];
  displayWords: string[];
  skippedWords: SkippedWord[];
  solutionCellKeys: Set<string>;
}

export const GRID_SIZE_OPTIONS: GridSize[] = [10, 12, 14, 15];

export const MAX_PUZZLE_WORDS = 20;

export const DIFFICULTY_OPTIONS: {
  id: DifficultyLevel;
  label: string;
  hint: string;
}[] = [
  { id: 'easy', label: 'Easy', hint: 'Across & down' },
  { id: 'medium', label: 'Medium', hint: 'Includes diagonals' },
  { id: 'hard', label: 'Hard', hint: 'All 8 directions' },
];

export const WORD_PRESETS: WordPreset[] = [
  {
    id: 'classic-family',
    label: 'Classic Family',
    suggestedTitle: 'Family Members',
    words: [
      'SON',
      'FATHER',
      'COUSIN',
      'GRANDPA',
      'AUNT',
      'MOTHER',
      'BROTHER',
      'GRANDMA',
      'UNCLE',
      'SISTER',
      'PARENTS',
      'DAUGHTER',
    ],
  },
  {
    id: 'extended-family',
    label: 'Extended Family',
    suggestedTitle: 'Extended Family',
    words: [
      'NIECE',
      'NEPHEW',
      'INLAWS',
      'GRANDSON',
      'SIBLING',
      'RELATIVE',
      'STEPMOM',
      'STEPDAD',
      'TWINS',
      'ANCESTOR',
      'SPOUSE',
      'FAMILY',
    ],
  },
  {
    id: 'family-reunion',
    label: 'Family Reunion',
    suggestedTitle: 'Family Reunion',
    words: [
      'PICNIC',
      'PHOTOS',
      'STORIES',
      'LAUGHTER',
      'HUGS',
      'DINNER',
      'GAMES',
      'MEMORY',
      'LOVE',
      'HOME',
      'TOGETHER',
      'REUNION',
    ],
  },
  {
    id: 'kids-and-pets',
    label: 'Kids & Pets',
    suggestedTitle: 'Our Happy Family',
    words: [
      'MOMMY',
      'DADDY',
      'BABY',
      'SISTER',
      'BROTHER',
      'GRAMMY',
      'POPPY',
      'PUPPY',
      'KITTEN',
      'COUSIN',
      'FAMILY',
      'HOME',
    ],
  },
];

export const DEFAULT_WORD_LIST_TEXT = WORD_PRESETS[0].words.join('\n');

type Direction = readonly [number, number];

const DIRECTIONS_BY_DIFFICULTY: Record<DifficultyLevel, readonly Direction[]> = {
  easy: [
    [0, 1],
    [1, 0],
  ],
  medium: [
    [0, 1],
    [1, 0],
    [1, 1],
    [-1, 1],
  ],
  hard: [
    [0, 1],
    [1, 0],
    [1, 1],
    [-1, 1],
    [0, -1],
    [-1, 0],
    [-1, -1],
    [1, -1],
  ],
};

// Weighted English letter pool so filler cells look natural without awkward letter clusters
const FILLER_ALPHABET =
  'EEEEEEEAAAAAARRRRRIIIIIOOOOTTTTTNNNNSSSSLLLLCCCCUUUUDDDPPPMMMHHHGGGBBBFFYYWKVXZJQ';

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleInPlace<T>(items: T[], rand: () => number): T[] {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = items[i];
    items[i] = items[j];
    items[j] = tmp;
  }
  return items;
}

export function parseWordList(rawText: string): {
  words: string[];
  overflowWords: string[];
} {
  const tokens = rawText
    .split(/[\n,;]+/)
    .map((entry) => entry.replace(/[^A-Za-z]/g, '').toUpperCase())
    .filter((word) => word.length >= 2);

  const unique: string[] = [];
  const seen = new Set<string>();
  for (const token of tokens) {
    if (!seen.has(token)) {
      seen.add(token);
      unique.push(token);
    }
  }

  return {
    words: unique.slice(0, MAX_PUZZLE_WORDS),
    overflowWords: unique.slice(MAX_PUZZLE_WORDS),
  };
}

interface CandidatePlacement {
  row: number;
  col: number;
  dRow: number;
  dCol: number;
  overlaps: number;
}

function findBestPlacement(
  grid: (string | null)[][],
  word: string,
  size: number,
  directions: readonly Direction[],
  dirUsageCount: Map<number, number>,
  rand: () => number
): CandidatePlacement | null {
  const len = word.length;
  const candidates: CandidatePlacement[] = [];

  for (let dirIdx = 0; dirIdx < directions.length; dirIdx += 1) {
    const [dRow, dCol] = directions[dirIdx];
    const minRow = dRow < 0 ? len - 1 : 0;
    const maxRow = dRow > 0 ? size - len : size - 1;
    const minCol = dCol < 0 ? len - 1 : 0;
    const maxCol = dCol > 0 ? size - len : size - 1;

    for (let row = minRow; row <= maxRow; row += 1) {
      for (let col = minCol; col <= maxCol; col += 1) {
        let valid = true;
        let overlaps = 0;

        for (let k = 0; k < len; k += 1) {
          const r = row + dRow * k;
          const c = col + dCol * k;
          const existing = grid[r][c];
          if (existing !== null && existing !== word[k]) {
            valid = false;
            break;
          }
          if (existing === word[k]) {
            overlaps += 1;
          }
        }

        if (valid) {
          candidates.push({ row, col, dRow, dCol, overlaps });
        }
      }
    }
  }

  if (candidates.length === 0) {
    return null;
  }

  // Shuffle first for variety, then score slightly favoring intersections and balanced directions
  shuffleInPlace(candidates, rand);

  let best = candidates[0];
  let bestScore = -Infinity;

  // Sample up to 64 shuffled candidates for fast, varied placement
  const sampleLimit = Math.min(candidates.length, 64);
  for (let i = 0; i < sampleLimit; i += 1) {
    const cand = candidates[i];
    const dirIdx = directions.findIndex(
      ([dr, dc]) => dr === cand.dRow && dc === cand.dCol
    );
    const used = dirUsageCount.get(dirIdx) ?? 0;
    const score = cand.overlaps * 2.4 - used * 0.75 + rand() * 1.6;
    if (score > bestScore) {
      bestScore = score;
      best = cand;
    }
  }

  return best;
}

export function generateWordSearch(
  rawWordList: string,
  size: GridSize,
  difficulty: DifficultyLevel,
  seed: number
): WordSearchPuzzle {
  const { words: parsedWords, overflowWords } = parseWordList(rawWordList);
  const directions = DIRECTIONS_BY_DIFFICULTY[difficulty];

  const skippedTooLong: SkippedWord[] = [];
  const validWords: string[] = [];

  for (const word of parsedWords) {
    if (word.length > size) {
      skippedTooLong.push({ word, reason: 'too-long' });
    } else {
      validWords.push(word);
    }
  }

  // Place longer words first for higher packing reliability
  const orderedForPlacement = [...validWords].sort((a, b) => b.length - a.length);

  const baseHash = hashString(`${validWords.join('|')}#${size}#${difficulty}#${seed}`);

  let bestGrid: (string | null)[][] = Array.from({ length: size }, () =>
    Array<string | null>(size).fill(null)
  );
  let bestPlaced: PlacedWord[] = [];
  let bestUnplaced: string[] = validWords;

  const maxAttempts = 6;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const rand = createRng((baseHash + Math.imul(attempt + 1, 2654435761)) >>> 0);
    const grid: (string | null)[][] = Array.from({ length: size }, () =>
      Array<string | null>(size).fill(null)
    );
    const placed: PlacedWord[] = [];
    const unplaced: string[] = [];
    const dirUsageCount = new Map<number, number>();

    for (const word of orderedForPlacement) {
      const candidate = findBestPlacement(
        grid,
        word,
        size,
        directions,
        dirUsageCount,
        rand
      );
      if (!candidate) {
        unplaced.push(word);
        continue;
      }

      const { row, col, dRow, dCol } = candidate;
      for (let k = 0; k < word.length; k += 1) {
        grid[row + dRow * k][col + dCol * k] = word[k];
      }

      const dirIdx = directions.findIndex(([dr, dc]) => dr === dRow && dc === dCol);
      dirUsageCount.set(dirIdx, (dirUsageCount.get(dirIdx) ?? 0) + 1);

      placed.push({
        word,
        startRow: row,
        startCol: col,
        endRow: row + dRow * (word.length - 1),
        endCol: col + dCol * (word.length - 1),
        dRow,
        dCol,
      });
    }

    if (placed.length > bestPlaced.length || attempt === 0) {
      bestGrid = grid;
      bestPlaced = placed;
      bestUnplaced = unplaced;
    }

    if (unplaced.length === 0) {
      break;
    }
  }

  // Fill remaining cells deterministically
  const fillerRand = createRng((baseHash ^ 0x9e3779b9) >>> 0);
  const finalGrid: string[][] = bestGrid.map((row) =>
    row.map((cell) => {
      if (cell !== null) {
        return cell;
      }
      const idx = Math.floor(fillerRand() * FILLER_ALPHABET.length);
      return FILLER_ALPHABET[idx];
    })
  );

  const placedSet = new Set(bestPlaced.map((p) => p.word));
  // Preserve original user word order in the bottom word bank
  const displayWords = validWords.filter((w) => placedSet.has(w));

  const skippedWords: SkippedWord[] = [
    ...skippedTooLong,
    ...bestUnplaced.map((word) => ({ word, reason: 'no-space' as const })),
    ...overflowWords.map((word) => ({ word, reason: 'limit' as const })),
  ];

  const solutionCellKeys = new Set<string>();
  for (const item of bestPlaced) {
    for (let k = 0; k < item.word.length; k += 1) {
      const r = item.startRow + item.dRow * k;
      const c = item.startCol + item.dCol * k;
      solutionCellKeys.add(`${r}:${c}`);
    }
  }

  return {
    size,
    grid: finalGrid,
    placedWords: bestPlaced,
    displayWords,
    skippedWords,
    solutionCellKeys,
  };
}
