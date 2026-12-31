import React from 'react';
import type { HostTier, PaperConfig, ThemeId, ThemeOption } from '../types/print';
import type { WordSearchPuzzle } from '../utils/wordSearchEngine';
import { FamilyIllustrationSvg } from './FamilyIllustrationSvg';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white classroom print with low ink usage',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1E293B]', 'bg-[#94A3B8]'],
  },
  {
    id: 'sky-blue',
    name: 'Sky Blue',
    description: 'Steel-blue rounded frame with colorful family illustration',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#5E95C2]', 'bg-[#F4C430]'],
  },
  {
    id: 'warm-hearth',
    name: 'Warm Hearth',
    description: 'Cream paper, terracotta frame & warm espresso type',
    isPro: true,
    swatchClasses: ['bg-[#FCF8F2]', 'bg-[#C06A4B]', 'bg-[#3A2820]'],
  },
  {
    id: 'classic-heirloom',
    name: 'Classic Heirloom',
    description: 'Deep navy border, gold accents & timeless serif headings',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1E3A5F]', 'bg-[#B48A4E]'],
  },
];

interface WorksheetPalette {
  pageFill: string;
  gridFill: string;
  frameStroke: string;
  frameStrokeWidth: number;
  titleFill: string;
  subtitleFill: string;
  instructionFill: string;
  nameLineStroke: string;
  letterFill: string;
  dimLetterFill: string;
  answerLetterFill: string;
  highlightFill: string;
  wordBankFill: string;
  accentLabelFill: string;
  titleFont: string;
  bodyFont: string;
  gridFont: string;
}

const WORKSHEET_PALETTES: Record<ThemeId, WorksheetPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    gridFill: '#FFFFFF',
    frameStroke: '#1E293B',
    frameStrokeWidth: 2,
    titleFill: '#0F172A',
    subtitleFill: '#1E293B',
    instructionFill: '#334155',
    nameLineStroke: '#64748B',
    letterFill: '#0F172A',
    dimLetterFill: '#94A3B8',
    answerLetterFill: '#0F172A',
    highlightFill: '#DCE3EC',
    wordBankFill: '#0F172A',
    accentLabelFill: '#334155',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    gridFont: '"Helvetica", Arial, sans-serif',
  },
  'sky-blue': {
    pageFill: '#FFFFFF',
    gridFill: '#FFFFFF',
    frameStroke: '#5E95C2',
    frameStrokeWidth: 2.4,
    titleFill: '#111827',
    subtitleFill: '#1F2937',
    instructionFill: '#374151',
    nameLineStroke: '#94A3B8',
    letterFill: '#111827',
    dimLetterFill: '#9CA3AF',
    answerLetterFill: '#0F2942',
    highlightFill: '#CDE4F5',
    wordBankFill: '#111827',
    accentLabelFill: '#3B74A3',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    gridFont: '"Helvetica", Arial, sans-serif',
  },
  'warm-hearth': {
    pageFill: '#FCF8F2',
    gridFill: '#FFFFFF',
    frameStroke: '#C06A4B',
    frameStrokeWidth: 2.4,
    titleFill: '#3A2820',
    subtitleFill: '#6B4738',
    instructionFill: '#6E5549',
    nameLineStroke: '#B89B8B',
    letterFill: '#2E1F18',
    dimLetterFill: '#B39F94',
    answerLetterFill: '#3A2016',
    highlightFill: '#F2D5C5',
    wordBankFill: '#3A2820',
    accentLabelFill: '#A8563A',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    gridFont: '"Helvetica", Arial, sans-serif',
  },
  'classic-heirloom': {
    pageFill: '#FFFFFF',
    gridFill: '#FFFFFF',
    frameStroke: '#1E3A5F',
    frameStrokeWidth: 2.2,
    titleFill: '#1E3A5F',
    subtitleFill: '#39557A',
    instructionFill: '#4B5F7A',
    nameLineStroke: '#94A3B8',
    letterFill: '#162A45',
    dimLetterFill: '#A3B1C2',
    answerLetterFill: '#10243E',
    highlightFill: '#DCE6F2',
    wordBankFill: '#1E3A5F',
    accentLabelFill: '#9A743B',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    gridFont: '"Helvetica", Arial, sans-serif',
  },
};

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

export interface WordSearchCanvasProps {
  title: string;
  subtitle: string;
  instructions: string;
  puzzle: WordSearchPuzzle;
  showNameDate: boolean;
  showIllustration: boolean;
  includeAnswerKey: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function WordSearchCanvas({
  title,
  subtitle,
  instructions,
  puzzle,
  showNameDate,
  showIllustration,
  includeAnswerKey,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: WordSearchCanvasProps) {
  const palette = WORKSHEET_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const safeLeft = marginPt;
  const safeTop = marginPt;
  const safeW = widthPt - marginPt * 2;
  const safeRight = widthPt - marginPt;
  const safeBottom = heightPt - marginPt;
  const centerX = widthPt / 2;

  const displayTitle = clampText(title || 'Family Members', 42);
  const displaySubtitle = clampText(subtitle || 'WORD SEARCH', 34);
  const displayInstructions = clampText(
    instructions || 'Find the words hidden in the word search',
    86
  );

  // Dynamically size title so long custom titles never collide with top-right family art
  const maxTitleCharsForFullSize = showIllustration ? 17 : 26;
  const titleFontSize =
    displayTitle.length <= maxTitleCharsForFullSize
      ? 28
      : displayTitle.length <= maxTitleCharsForFullSize + 7
        ? 23
        : 19;

  const subtitleFontSize = displaySubtitle.length <= 20 ? 21 : 17;

  // Word bank geometry calculations (4 columns matching reference, adaptive rows)
  const words = puzzle.displayWords;
  const colCount = 4;
  const rowCount = Math.max(1, Math.ceil(words.length / colCount));
  const wordRowPitch = rowCount <= 3 ? 28 : rowCount === 4 ? 23 : 19.5;
  const wordBankGapTop = rowCount <= 3 ? 28 : 22;
  const longestWordLen = words.reduce((max, w) => Math.max(max, w.length), 0);
  const wordFontSize =
    rowCount >= 5
      ? 10.5
      : longestWordLen >= 13
        ? 10.5
        : longestWordLen >= 11 || rowCount === 4
          ? 11.5
          : 12.5;

  const footerReserve = showFreeWatermark ? 18 : 6;
  const wordBankHeight =
    wordBankGapTop + rowCount * wordRowPitch + footerReserve;

  const pages: { key: 'puzzle' | 'answer-key'; isAnswerKey: boolean; label: string }[] =
    includeAnswerKey
      ? [
          { key: 'puzzle', isAnswerKey: false, label: 'Puzzle Sheet' },
          { key: 'answer-key', isAnswerKey: true, label: 'Answer Key' },
        ]
      : [{ key: 'puzzle', isAnswerKey: false, label: 'Puzzle Sheet' }];

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Illustration scales cleanly to fit inside the top-right safe area without clipping
  const artScale = paper.id === 'a4' ? 0.94 : 0.97;
  const artW = 186 * artScale;
  const artH = 112 * artScale;

  return (
    <>
      {pages.map((page, pageIndex) => {
        const showPageNameDate = showNameDate && !page.isAnswerKey;
        const gridTopY = safeTop + (showPageNameDate ? 132 : 114);
        const gridBoxX = safeLeft;
        const gridBoxW = safeW;
        const gridBoxH = Math.max(260, safeBottom - wordBankHeight - gridTopY);

        // Inner cell math inside the rounded grid frame
        const gridPadX = 20;
        const gridPadY = 18;
        const innerGridW = gridBoxW - gridPadX * 2;
        const innerGridH = gridBoxH - gridPadY * 2;
        const cellW = innerGridW / puzzle.size;
        const cellH = innerGridH / puzzle.size;
        const minCell = Math.min(cellW, cellH);

        const letterFontSize = Math.max(11.5, Math.min(19, minCell * 0.44));
        const capsuleStrokeWidth = Math.max(16, Math.min(26, minCell * 0.68));

        const getCellCenter = (r: number, c: number) => ({
          cx: gridBoxX + gridPadX + (c + 0.5) * cellW,
          cy: gridTopY + gridPadY + (r + 0.5) * cellH,
        });

        const wordBankStartY = gridTopY + gridBoxH + wordBankGapTop;
        const colW = (safeW - 12) / colCount;
        const footerY = heightPt - 20;

        // Place family illustration flush on top of the rounded grid frame (matching reference)
        const artX = safeRight - artW - 2;
        const artY = gridTopY - artH + 1;

        const effectiveSubtitle = page.isAnswerKey
          ? `${displaySubtitle} · ANSWER KEY`
          : displaySubtitle;
        const effectiveInstruction = page.isAnswerKey
          ? `${puzzle.placedWords.length} hidden ${puzzle.placedWords.length === 1 ? 'word' : 'words'} highlighted below`
          : displayInstructions;

        return (
          <div
            key={`${paper.id}-${page.key}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`${displayTitle} - ${page.label}`}
            >
              {/* Full-bleed flat paper background */}
              <rect
                x={0}
                y={0}
                width={widthPt}
                height={heightPt}
                fill={palette.pageFill}
              />

              {/* Header Copy (Left) */}
              <g>
                <text
                  x={safeLeft + 2}
                  y={safeTop + 34}
                  fill={palette.titleFill}
                  fontFamily={palette.titleFont}
                  fontSize={titleFontSize}
                  fontWeight={700}
                  dominantBaseline="alphabetic"
                >
                  {displayTitle}
                </text>

                <text
                  x={safeLeft + 2}
                  y={safeTop + 64}
                  fill={page.isAnswerKey ? palette.accentLabelFill : palette.subtitleFill}
                  fontFamily={palette.bodyFont}
                  fontSize={page.isAnswerKey ? Math.min(16, subtitleFontSize) : subtitleFontSize}
                  fontWeight={page.isAnswerKey ? 700 : 400}
                  letterSpacing={page.isAnswerKey ? 1.2 : 1.6}
                  dominantBaseline="alphabetic"
                >
                  {effectiveSubtitle}
                </text>

                <text
                  x={safeLeft + 2}
                  y={safeTop + 95}
                  fill={palette.instructionFill}
                  fontFamily={palette.bodyFont}
                  fontSize={10.5}
                  fontWeight={400}
                  dominantBaseline="alphabetic"
                >
                  {effectiveInstruction}
                </text>

                {/* Optional Classroom Name & Date Line */}
                {showPageNameDate ? (() => {
                  const lineRightLimit = showIllustration ? artX - 18 : safeRight - 4;
                  const nameStart = safeLeft + 38;
                  const availableW = Math.max(180, lineRightLimit - safeLeft - 4);
                  const nameEnd = safeLeft + Math.round(availableW * 0.56);
                  const dateLabelX = nameEnd + 14;
                  const dateLineStart = dateLabelX + 30;
                  const dateLineEnd = Math.max(dateLineStart + 44, lineRightLimit);

                  return (
                    <g>
                      <text
                        x={safeLeft + 2}
                        y={safeTop + 118}
                        fill={palette.instructionFill}
                        fontFamily={palette.bodyFont}
                        fontSize={9.5}
                        fontWeight={700}
                        dominantBaseline="alphabetic"
                      >
                        Name:
                      </text>
                      <line
                        x1={nameStart}
                        y1={safeTop + 119}
                        x2={nameEnd}
                        y2={safeTop + 119}
                        stroke={palette.nameLineStroke}
                        strokeWidth={0.9}
                      />
                      <text
                        x={dateLabelX}
                        y={safeTop + 118}
                        fill={palette.instructionFill}
                        fontFamily={palette.bodyFont}
                        fontSize={9.5}
                        fontWeight={700}
                        dominantBaseline="alphabetic"
                      >
                        Date:
                      </text>
                      <line
                        x1={dateLineStart}
                        y1={safeTop + 119}
                        x2={dateLineEnd}
                        y2={safeTop + 119}
                        stroke={palette.nameLineStroke}
                        strokeWidth={0.9}
                      />
                    </g>
                  );
                })() : null}
              </g>

              {/* Pure-Vector Multi-Generational Family Illustration (Top Right) */}
              {showIllustration ? (
                <FamilyIllustrationSvg
                  x={artX}
                  y={artY}
                  scale={artScale}
                  themeId={themeId}
                />
              ) : null}

              {/* Rounded Word Search Grid Container */}
              <rect
                x={gridBoxX}
                y={gridTopY}
                width={gridBoxW}
                height={gridBoxH}
                rx={16}
                ry={16}
                fill={palette.gridFill}
                stroke={palette.frameStroke}
                strokeWidth={palette.frameStrokeWidth}
              />

              {/* Classic Heirloom subtle inner hairline inset */}
              {themeId === 'classic-heirloom' ? (
                <rect
                  x={gridBoxX + 4.5}
                  y={gridTopY + 4.5}
                  width={gridBoxW - 9}
                  height={gridBoxH - 9}
                  rx={12}
                  ry={12}
                  fill="none"
                  stroke="#B48A4E"
                  strokeWidth={0.75}
                />
              ) : null}

              {/* Answer Key Rounded Solution Capsules (Rendered Underneath Letters) */}
              {page.isAnswerKey ? (
                <g>
                  {puzzle.placedWords.map((item) => {
                    const start = getCellCenter(item.startRow, item.startCol);
                    const end = getCellCenter(item.endRow, item.endCol);
                    return (
                      <line
                        key={`sol-${item.word}-${item.startRow}-${item.startCol}`}
                        x1={start.cx}
                        y1={start.cy}
                        x2={end.cx}
                        y2={end.cy}
                        stroke={palette.highlightFill}
                        strokeWidth={capsuleStrokeWidth}
                        strokeLinecap="round"
                      />
                    );
                  })}
                </g>
              ) : null}

              {/* Word Search Grid Letters */}
              <g>
                {puzzle.grid.map((rowChars, r) =>
                  rowChars.map((ch, c) => {
                    const { cx, cy } = getCellCenter(r, c);
                    const isSolutionCell = puzzle.solutionCellKeys.has(`${r}:${c}`);
                    const fill = page.isAnswerKey
                      ? isSolutionCell
                        ? palette.answerLetterFill
                        : palette.dimLetterFill
                      : palette.letterFill;

                    return (
                      <text
                        key={`cell-${r}-${c}`}
                        x={cx}
                        y={cy + letterFontSize * 0.34}
                        fill={fill}
                        fontFamily={palette.gridFont}
                        fontSize={letterFontSize}
                        fontWeight={page.isAnswerKey && !isSolutionCell ? 400 : 700}
                        textAnchor="middle"
                        dominantBaseline="alphabetic"
                      >
                        {ch}
                      </text>
                    );
                  })
                )}
              </g>

              {/* Multi-Column Word Bank Below the Grid */}
              <g>
                {words.length > 0 ? (
                  words.map((word, idx) => {
                    const col = idx % colCount;
                    const row = Math.floor(idx / colCount);
                    const wx = safeLeft + 6 + col * colW;
                    const wy = wordBankStartY + row * wordRowPitch;

                    return (
                      <text
                        key={`bank-${word}`}
                        x={wx}
                        y={wy}
                        fill={palette.wordBankFill}
                        fontFamily={palette.bodyFont}
                        fontSize={wordFontSize}
                        fontWeight={400}
                        letterSpacing={0.6}
                        dominantBaseline="alphabetic"
                      >
                        {word}
                      </text>
                    );
                  })
                ) : (
                  <text
                    x={centerX}
                    y={wordBankStartY + 12}
                    fill={palette.instructionFill}
                    fontFamily={palette.bodyFont}
                    fontSize={11}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    Add words in the left panel to populate your word bank
                  </text>
                )}
              </g>

              {/* Conditional Centered Footer Watermark (Free tier + Free theme ONLY) */}
              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={footerY}
                  fill="#94A3B8"
                  fontFamily={palette.bodyFont}
                  fontSize={8}
                  fontWeight={400}
                  letterSpacing={0.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}
            </svg>
          </div>
        );
      })}
    </>
  );
}
