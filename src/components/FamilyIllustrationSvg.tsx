import React from 'react';
import type { ThemeId } from '../types/print';

interface FamilyArtPalette {
  skinLight: string;
  skinWarm: string;
  skinMedium: string;
  cheek: string;
  hairDark: string;
  hairSilver: string;
  hairBrown: string;
  ink: string;
  stroke: string;
  shirtBlue: string;
  shirtCoral: string;
  shirtGreen: string;
  shirtNavy: string;
  shirtRose: string;
  shirtTan: string;
  shirtTeal: string;
  dogFur: string;
  dogEar: string;
  sparkle: string;
  outlineWidth: number;
}

const ART_PALETTES: Record<ThemeId, FamilyArtPalette> = {
  'ink-saver': {
    skinLight: '#FFFFFF',
    skinWarm: '#F8FAFC',
    skinMedium: '#F1F5F9',
    cheek: '#E2E8F0',
    hairDark: '#334155',
    hairSilver: '#CBD5E1',
    hairBrown: '#64748B',
    ink: '#0F172A',
    stroke: '#1E293B',
    shirtBlue: '#E2E8F0',
    shirtCoral: '#F1F5F9',
    shirtGreen: '#CBD5E1',
    shirtNavy: '#475569',
    shirtRose: '#E2E8F0',
    shirtTan: '#F8FAFC',
    shirtTeal: '#CBD5E1',
    dogFur: '#E2E8F0',
    dogEar: '#94A3B8',
    sparkle: '#64748B',
    outlineWidth: 1.05,
  },
  'sky-blue': {
    skinLight: '#FDE0C8',
    skinWarm: '#FBD2B2',
    skinMedium: '#F4C19B',
    cheek: '#F39C9B',
    hairDark: '#262C38',
    hairSilver: '#C7CFD9',
    hairBrown: '#5B463B',
    ink: '#1E293B',
    stroke: '#334155',
    shirtBlue: '#4C9ED9',
    shirtCoral: '#E35B4F',
    shirtGreen: '#7CA85D',
    shirtNavy: '#42516B',
    shirtRose: '#C97B84',
    shirtTan: '#A47D61',
    shirtTeal: '#62B6CB',
    dogFur: '#C38E5E',
    dogEar: '#8E623B',
    sparkle: '#F4C430',
    outlineWidth: 0.75,
  },
  'warm-hearth': {
    skinLight: '#FCE2CC',
    skinWarm: '#F7D2B4',
    skinMedium: '#EEBE98',
    cheek: '#E49888',
    hairDark: '#3A2820',
    hairSilver: '#D4C9BF',
    hairBrown: '#6D4C3D',
    ink: '#3A2820',
    stroke: '#5C4338',
    shirtBlue: '#6E8F8B',
    shirtCoral: '#C66B4E',
    shirtGreen: '#829A6D',
    shirtNavy: '#5A4A42',
    shirtRose: '#B87B72',
    shirtTan: '#C99B63',
    shirtTeal: '#88A69B',
    dogFur: '#B98055',
    dogEar: '#835435',
    sparkle: '#D99B38',
    outlineWidth: 0.75,
  },
  'classic-heirloom': {
    skinLight: '#FBE3CF',
    skinWarm: '#F6D4B8',
    skinMedium: '#ECC2A0',
    cheek: '#E59F9E',
    hairDark: '#1F2A3C',
    hairSilver: '#CBD4DF',
    hairBrown: '#5B4B44',
    ink: '#1E3A5F',
    stroke: '#2C4464',
    shirtBlue: '#4E759E',
    shirtCoral: '#9E4C52',
    shirtGreen: '#68826B',
    shirtNavy: '#1E3A5F',
    shirtRose: '#8B6573',
    shirtTan: '#B48A4E',
    shirtTeal: '#6C8EAD',
    dogFur: '#BA8B5C',
    dogEar: '#845D3A',
    sparkle: '#C69C4B',
    outlineWidth: 0.75,
  },
};

function StarSparkle({
  cx,
  cy,
  r,
  fill,
}: {
  cx: number;
  cy: number;
  r: number;
  fill: string;
}) {
  const inner = r * 0.34;
  const points = [
    `${cx},${cy - r}`,
    `${cx + inner},${cy - inner}`,
    `${cx + r},${cy}`,
    `${cx + inner},${cy + inner}`,
    `${cx},${cy + r}`,
    `${cx - inner},${cy + inner}`,
    `${cx - r},${cy}`,
    `${cx - inner},${cy - inner}`,
  ].join(' ');

  return <polygon points={points} fill={fill} />;
}

interface FamilyIllustrationSvgProps {
  x: number;
  y: number;
  scale?: number;
  themeId: ThemeId;
}

/**
 * 100% pure-vector flat multi-generational family group illustration (no raster images,
 * filters, gradients, or clip-paths). Natural coordinate space: 186 × 112 units,
 * bottom-aligned at y = 112 so the group rests flush along the top of the word search frame.
 */
export function FamilyIllustrationSvg({
  x,
  y,
  scale = 1,
  themeId,
}: FamilyIllustrationSvgProps) {
  const p = ART_PALETTES[themeId];
  const sw = p.outlineWidth;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Decorative 4-point sparkles */}
      <StarSparkle cx={14} cy={38} r={4.2} fill={p.sparkle} />
      <StarSparkle cx={33} cy={17} r={3.6} fill={p.sparkle} />
      <StarSparkle cx={86} cy={8} r={4.8} fill={p.sparkle} />
      <StarSparkle cx={167} cy={36} r={3.8} fill={p.sparkle} />
      <StarSparkle cx={178} cy={64} r={4.4} fill={p.sparkle} />
      <StarSparkle cx={24} cy={98} r={3.4} fill={p.sparkle} />
      <StarSparkle cx={164} cy={104} r={3.6} fill={p.sparkle} />

      {/* ================================================================ */}
      {/* BACK ROW: Aunt (left-center), Uncle/Dad (right-center), Grandma  */}
      {/* ================================================================ */}

      {/* Back-Left Woman waving left arm */}
      <g>
        {/* Raised left arm */}
        <path
          d="M 55 48 L 32 30 L 38 24 L 62 40 Z"
          fill={p.shirtRose}
          stroke={p.stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <circle cx={33} cy={25} r={5.2} fill={p.skinLight} stroke={p.stroke} strokeWidth={sw} />
        {/* Hair back */}
        <ellipse cx={69} cy={30} rx={17} ry={17} fill={p.hairDark} />
        {/* Torso */}
        <path
          d="M 50 66 Q 53 46 69 46 Q 85 46 88 66 Z"
          fill={p.shirtRose}
          stroke={p.stroke}
          strokeWidth={sw}
        />
        {/* Face */}
        <circle cx={69} cy={32} r={13} fill={p.skinLight} stroke={p.stroke} strokeWidth={sw} />
        {/* Bangs */}
        <path
          d="M 56 29 Q 61 19 69 20 Q 78 19 82 29 Q 76 24 69 25 Q 62 24 56 29 Z"
          fill={p.hairDark}
        />
        {/* Rosy cheeks */}
        <circle cx={61.5} cy={34.5} r={2.3} fill={p.cheek} />
        <circle cx={76.5} cy={34.5} r={2.3} fill={p.cheek} />
        {/* Happy curved eyes & smile */}
        <path d="M 62 30.5 Q 64 28.5 66 30.5" fill="none" stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
        <path d="M 72 30.5 Q 74 28.5 76 30.5" fill="none" stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
        <path d="M 65.5 36.2 Q 69 39.2 72.5 36.2" fill="none" stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
      </g>

      {/* Back-Center Man raising right arm */}
      <g>
        {/* Raised right arm */}
        <path
          d="M 118 46 L 136 22 L 143 27 L 125 53 Z"
          fill={p.shirtBlue}
          stroke={p.stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <circle cx={141} cy={22} r={5.2} fill={p.skinWarm} stroke={p.stroke} strokeWidth={sw} />
        {/* Torso */}
        <path
          d="M 88 68 Q 92 46 108 46 Q 124 46 128 68 Z"
          fill={p.shirtBlue}
          stroke={p.stroke}
          strokeWidth={sw}
        />
        {/* Hair */}
        <ellipse cx={107} cy={27} rx={15} ry={14} fill={p.hairDark} />
        {/* Ears */}
        <circle cx={93} cy={32} r={3} fill={p.skinWarm} stroke={p.stroke} strokeWidth={sw} />
        <circle cx={121} cy={32} r={3} fill={p.skinWarm} stroke={p.stroke} strokeWidth={sw} />
        {/* Face */}
        <circle cx={107} cy={31} r={13.2} fill={p.skinWarm} stroke={p.stroke} strokeWidth={sw} />
        {/* Spiky fringe */}
        <path
          d="M 94 28 Q 98 18 107 18 Q 116 18 120 28 L 116 24 L 111 26 L 106 23 L 100 26 Z"
          fill={p.hairDark}
        />
        <circle cx={99.5} cy={34} r={2.2} fill={p.cheek} />
        <circle cx={114.5} cy={34} r={2.2} fill={p.cheek} />
        <circle cx={102.5} cy={30.5} r={1.35} fill={p.ink} />
        <circle cx={111.5} cy={30.5} r={1.35} fill={p.ink} />
        <path d="M 103.5 35.8 Q 107 39 110.5 35.8" fill="none" stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
      </g>

      {/* Back-Right Grandma with silver hair waving right arm */}
      <g>
        {/* Raised right arm */}
        <path
          d="M 148 64 L 165 48 L 170 53 L 154 71 Z"
          fill={p.shirtTan}
          stroke={p.stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <circle cx={168} cy={48} r={4.8} fill={p.skinLight} stroke={p.stroke} strokeWidth={sw} />
        {/* Silver hair bun & back */}
        <circle cx={143} cy={35} r={7} fill={p.hairSilver} stroke={p.stroke} strokeWidth={sw} />
        <ellipse cx={137} cy={49} rx={15} ry={14} fill={p.hairSilver} stroke={p.stroke} strokeWidth={sw} />
        {/* Torso */}
        <path
          d="M 119 82 Q 123 63 138 63 Q 152 63 156 82 Z"
          fill={p.shirtTan}
          stroke={p.stroke}
          strokeWidth={sw}
        />
        {/* Face */}
        <circle cx={137} cy={51} r={12.2} fill={p.skinLight} stroke={p.stroke} strokeWidth={sw} />
        {/* Silver parted bangs */}
        <path
          d="M 125 49 Q 129 38 137 39 Q 145 38 149 49 Q 143 44 137 45 Q 131 44 125 49 Z"
          fill={p.hairSilver}
          stroke={p.stroke}
          strokeWidth={sw * 0.7}
        />
        <circle cx={130.5} cy={53.5} r={2} fill={p.cheek} />
        <circle cx={143.5} cy={53.5} r={2} fill={p.cheek} />
        <path d="M 131 50 Q 133 48.2 135 50" fill="none" stroke={p.ink} strokeWidth={1.25} strokeLinecap="round" />
        <path d="M 139 50 Q 141 48.2 143 50" fill="none" stroke={p.ink} strokeWidth={1.25} strokeLinecap="round" />
        <path d="M 134 55.2 Q 137 58 140 55.2" fill="none" stroke={p.ink} strokeWidth={1.25} strokeLinecap="round" />
      </g>

      {/* ================================================================ */}
      {/* MIDDLE ROW: Mom (left), Baby (center-left), Brother (center)     */}
      {/* ================================================================ */}

      {/* Mid-Left Mom */}
      <g>
        <ellipse cx={45} cy={53} rx={15.5} ry={16} fill={p.hairDark} />
        <path
          d="M 27 86 Q 31 66 45 66 Q 59 66 63 86 Z"
          fill={p.shirtRose}
          stroke={p.stroke}
          strokeWidth={sw}
        />
        <circle cx={45} cy={54} r={12.2} fill={p.skinLight} stroke={p.stroke} strokeWidth={sw} />
        <path
          d="M 33 52 Q 37 41 45 42 Q 53 41 57 52 Q 51 46 44 47 Q 38 47 33 52 Z"
          fill={p.hairDark}
        />
        <circle cx={38.5} cy={56.5} r={2.1} fill={p.cheek} />
        <circle cx={51.5} cy={56.5} r={2.1} fill={p.cheek} />
        <circle cx={41} cy={53} r={1.3} fill={p.ink} />
        <circle cx={49} cy={53} r={1.3} fill={p.ink} />
        <path d="M 42 58 Q 45 60.8 48 58" fill="none" stroke={p.ink} strokeWidth={1.25} strokeLinecap="round" />
      </g>

      {/* Baby peeking in middle-left */}
      <g>
        <path
          d="M 55 92 Q 58 78 68 78 Q 78 78 81 92 Z"
          fill={p.shirtTeal}
          stroke={p.stroke}
          strokeWidth={sw}
        />
        <circle cx={68} cy={71} r={9.2} fill={p.skinLight} stroke={p.stroke} strokeWidth={sw} />
        {/* Tiny baby curl */}
        <path
          d="M 65 62.5 Q 68 58 71 62"
          fill="none"
          stroke={p.hairBrown}
          strokeWidth={1.7}
          strokeLinecap="round"
        />
        <circle cx={63} cy={73} r={1.7} fill={p.cheek} />
        <circle cx={73} cy={73} r={1.7} fill={p.cheek} />
        <circle cx={65} cy={70.5} r={1.15} fill={p.ink} />
        <circle cx={71} cy={70.5} r={1.15} fill={p.ink} />
        <path d="M 66 74.2 Q 68 76.2 70 74.2" fill="none" stroke={p.ink} strokeWidth={1.15} strokeLinecap="round" />
      </g>

      {/* Mid-Center Cheerful Brother raising left hand */}
      <g>
        {/* Raised hand */}
        <path
          d="M 88 83 L 75 61 L 82 57 L 95 79 Z"
          fill={p.shirtTeal}
          stroke={p.stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <circle cx={77} cy={57} r={4.8} fill={p.skinWarm} stroke={p.stroke} strokeWidth={sw} />
        {/* Torso reaching baseline y=112 */}
        <path
          d="M 84 112 L 87 82 Q 103 77 119 82 L 122 112 Z"
          fill={p.shirtTeal}
          stroke={p.stroke}
          strokeWidth={sw}
        />
        {/* Collar */}
        <path d="M 97 80 L 103 87 L 109 80" fill="none" stroke="#FFFFFF" strokeWidth={1.6} />
        {/* Hair */}
        <ellipse cx={103} cy={62} rx={15} ry={14.5} fill={p.hairDark} />
        {/* Ears */}
        <circle cx={89} cy={67} r={2.8} fill={p.skinWarm} stroke={p.stroke} strokeWidth={sw} />
        <circle cx={117} cy={67} r={2.8} fill={p.skinWarm} stroke={p.stroke} strokeWidth={sw} />
        {/* Face */}
        <circle cx={103} cy={67} r={13} fill={p.skinWarm} stroke={p.stroke} strokeWidth={sw} />
        {/* Bangs */}
        <path
          d="M 90 64 Q 94 53 103 53 Q 112 53 116 64 L 112 59 L 106 62 L 101 58 L 95 62 Z"
          fill={p.hairDark}
        />
        <circle cx={96} cy={70} r={2.2} fill={p.cheek} />
        <circle cx={110} cy={70} r={2.2} fill={p.cheek} />
        <circle cx={98.5} cy={66.5} r={1.35} fill={p.ink} />
        <circle cx={107.5} cy={66.5} r={1.35} fill={p.ink} />
        <path
          d="M 98.5 71.5 Q 103 76.5 107.5 71.5 Z"
          fill={p.shirtCoral}
          stroke={p.ink}
          strokeWidth={1.1}
        />
      </g>

      {/* ================================================================ */}
      {/* FRONT ROW (flush to y = 112): Grandpa, Little Girl, Puppy, Dad   */}
      {/* ================================================================ */}

      {/* Front-Left Grandpa waving left arm */}
      <g>
        {/* Raised left arm */}
        <path
          d="M 29 97 L 11 77 L 18 71 L 36 90 Z"
          fill={p.shirtGreen}
          stroke={p.stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <circle cx={13} cy={72} r={5.2} fill={p.skinWarm} stroke={p.stroke} strokeWidth={sw} />
        {/* Cardigan torso flush to y=112 */}
        <path
          d="M 25 112 L 29 92 Q 46 86 63 92 L 66 112 Z"
          fill={p.shirtGreen}
          stroke={p.stroke}
          strokeWidth={sw}
        />
        {/* Inner shirt V */}
        <polygon points="41,90 46,104 51,90" fill="#FFFFFF" stroke={p.stroke} strokeWidth={sw * 0.7} />
        {/* Silver hair sides */}
        <ellipse cx={46} cy={73} rx={14.5} ry={13.5} fill={p.hairSilver} stroke={p.stroke} strokeWidth={sw} />
        {/* Face */}
        <circle cx={46} cy={76} r={12.8} fill={p.skinWarm} stroke={p.stroke} strokeWidth={sw} />
        {/* Hair top */}
        <path
          d="M 33 74 Q 36 62 46 62 Q 56 62 59 74 Q 53 68 46 68 Q 39 68 33 74 Z"
          fill={p.hairSilver}
        />
        {/* Glasses */}
        <circle cx={41.5} cy={75.5} r={3.6} fill="none" stroke={p.ink} strokeWidth={1.1} />
        <circle cx={50.5} cy={75.5} r={3.6} fill="none" stroke={p.ink} strokeWidth={1.1} />
        <line x1={45.1} y1={75.5} x2={46.9} y2={75.5} stroke={p.ink} strokeWidth={1.1} />
        {/* Smiling eyes inside glasses */}
        <path d="M 40 75.5 Q 41.5 74 43 75.5" fill="none" stroke={p.ink} strokeWidth={1.1} strokeLinecap="round" />
        <path d="M 49 75.5 Q 50.5 74 52 75.5" fill="none" stroke={p.ink} strokeWidth={1.1} strokeLinecap="round" />
        <circle cx={38} cy={79.5} r={2} fill={p.cheek} />
        <circle cx={54} cy={79.5} r={2} fill={p.cheek} />
        <path d="M 43 81.8 Q 46 84.8 49 81.8" fill="none" stroke={p.ink} strokeWidth={1.25} strokeLinecap="round" />
      </g>

      {/* Front-Right Dad in suit waving right hand */}
      <g>
        {/* Raised right arm */}
        <path
          d="M 150 96 L 168 79 L 174 85 L 155 103 Z"
          fill={p.shirtNavy}
          stroke={p.stroke}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <circle cx={172} cy={80} r={5.2} fill={p.skinMedium} stroke={p.stroke} strokeWidth={sw} />
        {/* Suit torso flush to y=112 */}
        <path
          d="M 122 112 L 126 91 Q 141 85 156 91 L 160 112 Z"
          fill={p.shirtNavy}
          stroke={p.stroke}
          strokeWidth={sw}
        />
        {/* White shirt & tie */}
        <polygon points="136,89 141,105 146,89" fill="#FFFFFF" />
        <polygon points="139.6,92 142.4,92 141.8,104 141,106 140.2,104" fill={p.shirtBlue} />
        {/* Hair */}
        <ellipse cx={141} cy={72} rx={14.5} ry={13.5} fill={p.hairDark} />
        {/* Ears */}
        <circle cx={127.5} cy={77} r={2.8} fill={p.skinMedium} stroke={p.stroke} strokeWidth={sw} />
        <circle cx={154.5} cy={77} r={2.8} fill={p.skinMedium} stroke={p.stroke} strokeWidth={sw} />
        {/* Face */}
        <circle cx={141} cy={77} r={12.8} fill={p.skinMedium} stroke={p.stroke} strokeWidth={sw} />
        {/* Side-parted hair */}
        <path
          d="M 128 74 Q 131 63 141 63 Q 151 63 154 74 Q 148 68 140 69 Q 134 69 128 74 Z"
          fill={p.hairDark}
        />
        <circle cx={134} cy={80} r={2} fill={p.cheek} />
        <circle cx={148} cy={80} r={2} fill={p.cheek} />
        <circle cx={136.5} cy={76.5} r={1.3} fill={p.ink} />
        <circle cx={145.5} cy={76.5} r={1.3} fill={p.ink} />
        <path d="M 137.5 82 Q 141 85.2 144.5 82" fill="none" stroke={p.ink} strokeWidth={1.3} strokeLinecap="round" />
      </g>

      {/* Front-Center Happy Little Daughter flush to y=112 */}
      <g>
        {/* Hair puffs */}
        <circle cx={68} cy={83} r={5.2} fill={p.hairDark} />
        <circle cx={96} cy={83} r={5.2} fill={p.hairDark} />
        <ellipse cx={82} cy={84} rx={13.5} ry={13} fill={p.hairDark} />
        {/* Coral shirt flush to y=112 */}
        <path
          d="M 67 112 L 70 98 Q 82 94 94 98 L 97 112 Z"
          fill={p.shirtCoral}
          stroke={p.stroke}
          strokeWidth={sw}
        />
        {/* Cute collar */}
        <ellipse cx={82} cy={98} rx={6} ry={2.4} fill="#FFFFFF" stroke={p.stroke} strokeWidth={sw * 0.65} />
        {/* Face */}
        <circle cx={82} cy={86} r={11.5} fill={p.skinLight} stroke={p.stroke} strokeWidth={sw} />
        {/* Straight bangs */}
        <path
          d="M 70.5 84 Q 73 74.5 82 74.5 Q 91 74.5 93.5 84 L 89 81 L 85 83 L 82 80.5 L 78 83 L 74 81 Z"
          fill={p.hairDark}
        />
        <circle cx={75.5} cy={89} r={2} fill={p.cheek} />
        <circle cx={88.5} cy={89} r={2} fill={p.cheek} />
        <circle cx={78} cy={85.8} r={1.25} fill={p.ink} />
        <circle cx={86} cy={85.8} r={1.25} fill={p.ink} />
        <path d="M 78.5 90.2 Q 82 94 85.5 90.2 Z" fill={p.shirtCoral} stroke={p.ink} strokeWidth={1} />
      </g>

      {/* Cute Family Puppy tucked between daughter and dad, flush to y=112 */}
      <g>
        {/* Body */}
        <path
          d="M 101 112 L 103 102 Q 112 97 121 102 L 123 112 Z"
          fill={p.dogFur}
          stroke={p.stroke}
          strokeWidth={sw}
        />
        {/* Floppy ears */}
        <ellipse
          cx={102.5}
          cy={97}
          rx={3.4}
          ry={6.4}
          transform="rotate(14 102.5 97)"
          fill={p.dogEar}
          stroke={p.stroke}
          strokeWidth={sw}
        />
        <ellipse
          cx={121.5}
          cy={97}
          rx={3.4}
          ry={6.4}
          transform="rotate(-14 121.5 97)"
          fill={p.dogEar}
          stroke={p.stroke}
          strokeWidth={sw}
        />
        {/* Head */}
        <circle cx={112} cy={95} r={8.6} fill={p.dogFur} stroke={p.stroke} strokeWidth={sw} />
        {/* Snout */}
        <ellipse cx={112} cy={98} rx={4.2} ry={3} fill={p.skinLight} />
        {/* Eyes & nose */}
        <circle cx={108.5} cy={94} r={1.2} fill={p.ink} />
        <circle cx={115.5} cy={94} r={1.2} fill={p.ink} />
        <ellipse cx={112} cy={96.8} rx={1.9} ry={1.3} fill={p.ink} />
        <path d="M 110 99.2 Q 112 101 114 99.2" fill="none" stroke={p.ink} strokeWidth={1} strokeLinecap="round" />
      </g>
    </g>
  );
}
