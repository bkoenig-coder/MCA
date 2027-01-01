import { ReactNode, useId } from 'react';

/**
 * Flat drawings for the traditions that have no fitting photo yet, in the same style as the waving boy
 * and the Naadam medallions. They are decoration only: the name and the text stand next to them.
 */

const gold = '#D4AF37';
const cream = '#F6EEDC';
const red = '#C8102E';
const blue = '#1F7FD1';
const deel = '#0A5FA8';
const ink = '#17181C';
const skin = '#E8B58C';
const wood = '#8A5A2B';
const woodDark = '#5E3A18';

type Sky = 'day' | 'dusk' | 'night' | 'indoor';
const SKIES: Record<Sky, [top: string, bottom: string, far: string, near: string]> = {
  day: ['#9CCBF2', '#E9F4FC', '#7FA9C9', '#7D9F54'],
  dusk: ['#F2A65A', '#FBE3B8', '#B66A4E', '#7A4A2E'],
  night: ['#0A1128', '#1F3E7A', '#14295A', '#0C1B40'],
  indoor: ['#7C2A22', '#A8442F', '#7C2A22', '#5A1C17'],
};

function Scene({ sky, sun, children }: { sky: Sky; sun?: [x: number, y: number]; children: ReactNode }) {
  const id = useId();
  const [top, bottom, far, near] = SKIES[sky];
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="w-full h-full block" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={top} />
          <stop offset="100%" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#${id})`} />
      {sun && <circle cx={sun[0]} cy={sun[1]} r="26" fill={sky === 'night' ? cream : gold} opacity="0.9" />}
      {sky === 'indoor' ? (
        <>
          {/* lattice wall (khana) and carpet */}
          <g stroke={gold} strokeWidth="2.5" opacity="0.35">
            {Array.from({ length: 16 }, (_, i) => (
              <path key={i} d={`M${i * 40 - 160} 200 L${i * 40} 0 M${i * 40 - 160} 0 L${i * 40} 200`} />
            ))}
          </g>
          <rect y="196" width="400" height="64" fill={near} />
          <path d="M0 200 H400" stroke={gold} strokeWidth="3" />
        </>
      ) : (
        <>
          <path d="M0 176 L52 128 L88 158 L142 104 L196 160 L244 122 L300 168 L348 130 L400 172 V260 H0 Z" fill={far} />
          <path d="M0 200 Q100 176 210 196 T400 190 V260 H0 Z" fill={near} />
        </>
      )}
      {children}
    </svg>
  );
}

const Ger = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 H80 V34 H0 Z" fill={cream} />
    <path d="M-5 2 Q12 -24 34 -28 H46 Q68 -24 85 2 Z" fill="#fff" />
    <rect x="32" y="-33" width="16" height="6" rx="2" fill={red} />
    <path d="M0 10 H80 M0 22 H80" stroke="#C9B98F" strokeWidth="2" />
    <rect x="31" y="8" width="18" height="26" fill="#D9772B" stroke={red} strokeWidth="2" />
  </g>
);

const Camel = ({ x, y, s = 1, fill, load }: { x: number; y: number; s?: number; fill: string; load?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path
      d="M18 44 C20 34 27 33 32 30 C35 13 47 13 51 30 C55 34 60 34 64 30 C67 13 79 13 83 31 C89 34 94 38 97 42 C101 46 104 42 105 34 L107 20 C107 12 113 8 121 10 L134 15 C137 17 135 21 131 21 L120 23 C118 36 118 47 110 55 C104 60 99 61 95 61 L94 92 H88 L86 65 L82 63 L80 92 H74 L72 63 C60 67 48 67 39 63 L38 92 H32 L30 67 L27 65 L24 92 H18 L19 60 C15 56 15 50 18 44 Z"
      fill={fill}
    />
    {load && (
      <>
        <path d="M44 24 H74 L78 46 H40 Z" fill={red} />
        <path d="M42 36 H76" stroke={gold} strokeWidth="3" />
        <path d="M30 22 L92 12 M30 27 L92 17" stroke={cream} strokeWidth="3" strokeLinecap="round" />
      </>
    )}
  </g>
);

const Sheep = ({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M14 40 V58 M24 42 V58 M44 42 V58 M54 40 V58" stroke={ink} strokeWidth="5" strokeLinecap="round" />
    <path d="M8 30 Q2 16 16 14 Q22 4 34 9 Q46 3 52 13 Q66 14 62 28 Q64 42 50 42 Q34 48 20 43 Q6 44 8 30 Z" fill={cream} />
    <path d="M58 12 Q70 8 78 20 Q80 28 72 29 Q62 30 58 22 Z" fill={ink} />
    <path d="M60 13 L52 18" stroke={ink} strokeWidth="5" strokeLinecap="round" />
    <circle cx="70" cy="18" r="1.6" fill={cream} />
  </g>
);

const Bowl = ({ x, y, s = 1, fill = cream, inside = '#fff' }: { x: number; y: number; s?: number; fill?: string; inside?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 Q6 38 40 40 Q74 38 80 0 Z" fill={fill} />
    <rect x="26" y="38" width="28" height="7" rx="2" fill={gold} />
    <ellipse cx="40" cy="0" rx="40" ry="8" fill={gold} />
    <ellipse cx="40" cy="0" rx="36" ry="6" fill={inside} />
    <path d="M7 16 Q40 30 73 16" fill="none" stroke={gold} strokeWidth="2.5" />
  </g>
);

const bone = 'M10 4 Q20 -3 29 5 Q34 11 29 17 Q26 22 30 28 Q34 36 26 41 Q17 46 9 40 Q2 35 7 27 Q10 21 6 15 Q3 8 10 4 Z';
const Bone = ({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r} 18 22) scale(${s})`}>
    <path d={bone} fill={cream} />
    <path d="M14 9 Q19 14 24 9 M12 34 Q18 29 25 34 M17 14 V29" fill="none" stroke="#C7AE7C" strokeWidth="2.4" strokeLinecap="round" />
  </g>
);

const Waves = ({ d, color = gold }: { d: string[]; color?: string }) => (
  <g fill="none" stroke={color} strokeWidth="3" strokeLinecap="round">
    {d.map((p, i) => (
      <path key={p} d={p} opacity={1 - i * 0.25} />
    ))}
  </g>
);

const DRAWINGS: Record<string, () => ReactNode> = {
  // An ovoo: a cairn of stones and poles with blue silk scarves
  'sacred-sites': () => (
    <Scene sky="day" sun={[328, 52]}>
      <path d="M200 30 V150 M176 62 L190 150 M226 58 L210 150 M156 92 L180 160 M246 90 L220 160" stroke={woodDark} strokeWidth="5" strokeLinecap="round" />
      <g fill={blue}>
        <path d="M200 40 Q236 30 262 46 Q282 56 304 42 Q288 72 258 64 Q230 54 200 64 Z" />
        <path d="M178 74 Q150 62 128 78 Q112 88 94 78 Q106 106 134 98 Q158 88 182 98 Z" opacity="0.9" />
        <path d="M222 84 Q250 78 268 94 Q282 102 298 96 Q284 118 262 112 Q242 102 216 106 Z" opacity="0.8" />
      </g>
      <g stroke="#5B6672" strokeWidth="2">
        {[
          [120, 222, 26, 15, '#8D99A6'], [164, 226, 27, 16, '#A3AEB9'], [212, 226, 28, 16, '#7E8A97'], [260, 224, 26, 15, '#98A4B0'], [296, 226, 18, 11, '#8D99A6'],
          [142, 200, 25, 14, '#7E8A97'], [188, 200, 27, 15, '#B3BCC5'], [234, 200, 26, 15, '#8D99A6'], [272, 204, 18, 11, '#A3AEB9'],
          [162, 176, 22, 13, '#A3AEB9'], [204, 176, 25, 14, '#8D99A6'], [242, 180, 18, 11, '#B3BCC5'],
          [182, 154, 19, 12, '#8D99A6'], [216, 154, 19, 12, '#A3AEB9'], [200, 136, 16, 10, '#B3BCC5'],
        ].map(([cx, cy, rx, ry, fill]) => (
          <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} fill={fill as string} />
        ))}
      </g>
    </Scene>
  ),
  // A family on the move, with the ger loaded on camels
  migration: () => (
    <Scene sky="dusk" sun={[318, 66]}>
      <Camel x={34} y={120} s={1.02} fill="#6B3F1F" load />
      <Camel x={196} y={126} s={0.94} fill="#7E4D27" load />
      <path d="M170 146 Q186 158 205 158" fill="none" stroke={ink} strokeWidth="2" />
      <path d="M322 148 Q338 156 348 172" fill="none" stroke={ink} strokeWidth="2" />
      {/* the herder leading the way */}
      <path d="M346 168 Q356 160 366 168 L374 212 H338 Z" fill={deel} />
      <path d="M342 190 H370" stroke={red} strokeWidth="5" />
      <circle cx="356" cy="154" r="9" fill={skin} />
      <path d="M345 150 Q356 134 367 150 Z" fill={red} />
      <path d="M345 151 H367" stroke={gold} strokeWidth="3" strokeLinecap="round" />
    </Scene>
  ),
  // The cowhide bag with its paddle, and a bowl of airag
  airag: () => (
    <Scene sky="indoor">
      <path d="M92 44 H254" stroke={wood} strokeWidth="9" strokeLinecap="round" />
      <path d="M100 44 V222 M246 44 V222" stroke={woodDark} strokeWidth="9" strokeLinecap="round" />
      <path d="M182 6 V120" stroke={cream} strokeWidth="8" strokeLinecap="round" />
      <path d="M168 10 H196" stroke={cream} strokeWidth="8" strokeLinecap="round" />
      <path d="M140 46 L150 78 M208 46 L202 78" stroke={gold} strokeWidth="4" />
      <path d="M148 76 H206 Q206 98 222 122 Q244 166 224 204 Q176 226 128 204 Q108 166 130 122 Q146 98 148 76 Z" fill="#4A2A14" />
      <path d="M148 76 H206 L205 90 H149 Z" fill="#6E4324" />
      <path d="M135 126 Q118 166 136 196 M217 126 Q234 166 216 196" fill="none" stroke={gold} strokeWidth="2.5" strokeDasharray="6 6" />
      <path d="M176 134 L192 152 L176 170 L160 152 Z" fill="none" stroke={gold} strokeWidth="4" />
      <path d="M176 145 L182 152 L176 159 L170 152 Z" fill={gold} />
      <Bowl x={278} y={186} s={1.05} />
    </Scene>
  ),
  // A dancer balancing a bowl
  'biyelgee-dance': () => (
    <Scene sky="indoor">
      <path d="M162 116 Q200 98 238 116 L272 232 Q200 250 128 232 Z" fill={blue} />
      <path d="M130 226 Q200 244 270 226" fill="none" stroke={gold} strokeWidth="6" />
      <path d="M196 108 L226 142 L236 234" fill="none" stroke={gold} strokeWidth="4" />
      <path d="M150 166 Q200 178 250 166 L252 180 Q200 192 147 180 Z" fill={red} />
      <path d="M166 114 Q128 120 100 92 L82 56 L98 48 L118 78 Q142 96 174 92 Z" fill={blue} />
      <path d="M234 114 Q272 120 300 92 L318 56 L302 48 L282 78 Q258 96 226 92 Z" fill={blue} />
      <path d="M81 58 L99 48 M319 58 L301 48" stroke={gold} strokeWidth="6" strokeLinecap="round" />
      <path d="M88 52 Q72 36 82 26 Q96 28 98 46 Z M312 52 Q328 36 318 26 Q304 28 302 46 Z" fill={skin} />
      <rect x="192" y="90" width="16" height="18" fill="#D69F74" />
      <circle cx="200" cy="74" r="21" fill={skin} />
      <path d="M178 72 Q178 48 200 48 Q222 48 222 72 Q212 60 200 60 Q188 60 178 72 Z" fill={ink} />
      <path d="M179 74 V112 M221 74 V112" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M178 64 Q200 52 222 64" fill="none" stroke={gold} strokeWidth="5" />
      <circle cx="192" cy="76" r="2" fill={ink} />
      <circle cx="208" cy="76" r="2" fill={ink} />
      <path d="M193 85 Q200 90 207 85" fill="none" stroke="#7A3B2E" strokeWidth="2" strokeLinecap="round" />
      <Bowl x={180} y={26} s={0.5} />
    </Scene>
  ),
  // A singer on the steppe, and the long line of the melody
  'urtiin-duu': () => (
    <Scene sky="dusk" sun={[300, 128]}>
      <Waves color={cream} d={['M142 118 C180 50 214 116 250 72 S316 30 388 48', 'M146 130 C186 76 222 134 260 94 S326 58 388 74', 'M150 142 C192 102 228 152 268 116 S334 86 388 100']} />
      <path d="M84 136 Q104 124 124 136 L140 232 Q104 244 66 232 Z" fill={red} />
      <path d="M67 228 Q104 240 139 228" fill="none" stroke={gold} strokeWidth="5" />
      <path d="M78 176 Q104 184 131 176 L133 188 Q104 196 76 188 Z" fill={gold} />
      <path d="M120 140 Q138 150 150 168 L140 176 Q126 166 116 160 Z" fill="#A50D26" />
      <circle cx="149" cy="174" r="6" fill={skin} />
      <rect x="98" y="112" width="13" height="16" fill="#D69F74" />
      <circle cx="106" cy="100" r="17" fill={skin} />
      <path d="M88 102 Q84 78 106 80 Q116 80 120 90 Q104 90 100 116 Q90 114 88 102 Z" fill={ink} />
      <path d="M88 92 Q104 76 122 90 L118 78 Q106 64 92 78 Z" fill={deel} />
      <path d="M88 92 Q104 78 122 90" fill="none" stroke={gold} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="119" cy="108" rx="3.5" ry="4.5" fill="#7A3B2E" />
      <circle cx="114" cy="97" r="1.9" fill={ink} />
    </Scene>
  ),
  // Sheep's knuckle-bones on a felt mat
  'shagai-shooting': () => (
    <Scene sky="indoor">
      <path d="M44 160 H356 L392 252 H8 Z" fill={deel} />
      <path d="M58 170 H342 L370 242 H30 Z" fill="none" stroke={gold} strokeWidth="3" />
      <rect x="120" y="128" width="160" height="40" rx="3" fill={wood} />
      <rect x="120" y="128" width="160" height="8" rx="3" fill="#B27A42" />
      <Bone x={132} y={86} s={1} />
      <Bone x={180} y={84} s={1.05} r={8} />
      <Bone x={230} y={86} s={1} r={-6} />
      <Bone x={92} y={184} s={1.1} r={78} />
      <Bone x={292} y={182} s={1.1} r={-64} />
      <rect x="180" y="200" width="44" height="17" rx="3" fill={cream} transform="rotate(-8 200 208)" />
      <path d="M200 196 V178 M188 196 V184 M214 194 V182" stroke={gold} strokeWidth="3" strokeLinecap="round" />
    </Scene>
  ),
  // Rolled felt, a patterned carpet and the sheep that gave the wool
  felt: () => (
    <Scene sky="day" sun={[60, 50]}>
      <Ger x={272} y={142} s={1.05} />
      <Sheep x={30} y={134} s={0.9} />
      <path d="M118 192 H330 L372 250 H76 Z" fill={red} />
      <path d="M132 200 H318 L348 242 H102 Z" fill="none" stroke={gold} strokeWidth="4" />
      <path d="M225 204 L262 221 L225 238 L188 221 Z" fill="none" stroke={cream} strokeWidth="5" />
      <path d="M225 213 L242 221 L225 229 L208 221 Z" fill={cream} />
      <rect x="124" y="150" width="142" height="42" rx="21" fill={cream} />
      <path d="M140 150 H246 M148 192 H246" stroke="#D8C8A0" strokeWidth="2" />
      <circle cx="245" cy="171" r="21" fill="#EADFC2" />
      <path d="M245 171 m0 -4 a5 5 0 1 1 -5 5 a10 10 0 1 1 10 9 a15 15 0 1 1 9 -17" fill="none" stroke="#B9A574" strokeWidth="3" strokeLinecap="round" />
      <path d="M160 149 V193 M206 149 V193" stroke={deel} strokeWidth="5" />
    </Scene>
  ),
  // The tovshuur lute under the Altai
  'mongol-tuuli': () => (
    <Scene sky="night" sun={[320, 54]}>
      <g fill={cream}>
        {[[40, 40], [92, 24], [140, 58], [228, 30], [262, 78], [372, 96], [26, 96]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="2" />
        ))}
      </g>
      <path d="M0 176 L52 128 L66 140 L52 146 L40 142 L24 158 Z M142 104 L164 126 L146 130 L134 122 L118 130 Z M244 122 L262 138 L244 142 L230 134 Z" fill={cream} opacity="0.75" />
      <g transform="rotate(38 200 150)">
        <path d="M192 10 H208 V150 H192 Z" fill={woodDark} />
        <path d="M188 22 L176 18 M188 36 L176 32 M212 22 L224 18" stroke={gold} strokeWidth="6" strokeLinecap="round" />
        <path d="M192 12 Q188 -14 208 -24 Q226 -30 234 -16 L220 -10 Q210 -6 208 12 Z" fill={wood} />
        <circle cx="216" cy="-17" r="2" fill={cream} />
        <path d="M166 142 H234 L248 232 Q200 250 152 232 Z" fill={wood} />
        <path d="M172 148 H228 L240 227 Q200 241 160 227 Z" fill="#C9904F" />
        <circle cx="200" cy="184" r="9" fill={woodDark} />
        <path d="M186 218 H214" stroke={woodDark} strokeWidth="6" strokeLinecap="round" />
        <path d="M197 14 V218 M203 14 V218" stroke={cream} strokeWidth="1.8" />
      </g>
    </Scene>
  ),
  // Spring table: soup, candles and green shoots
  nauryz: () => (
    <Scene sky="day" sun={[200, 92]}>
      <rect y="194" width="400" height="66" fill={deel} />
      <path d="M0 200 H400" stroke={gold} strokeWidth="4" />
      <g fill="none" stroke={gold} strokeWidth="3.5">
        {[20, 100, 180, 260, 340].map((x) => (
          <path key={x} d={`M${x} 246 Q${x} 218 ${x + 20} 218 Q${x + 32} 220 ${x + 28} 232 M${x + 40} 246 Q${x + 40} 218 ${x + 20} 218`} />
        ))}
      </g>
      <Bowl x={148} y={154} s={1.3} fill={red} inside="#F3E3BD" />
      <Waves color="#fff" d={['M184 138 Q176 124 186 112 Q196 100 186 88', 'M216 138 Q208 124 218 112 Q228 100 218 88']} />
      {[[78, 126], [108, 146], [290, 146], [320, 126]].map(([x, y]) => (
        <g key={x}>
          <rect x={x - 7} y={y} width="14" height={200 - y} rx="2" fill={cream} />
          <path d={`M${x} ${y - 26} Q${x + 11} ${y - 10} ${x} ${y - 3} Q${x - 11} ${y - 10} ${x} ${y - 26} Z`} fill="#F28C28" />
          <path d={`M${x} ${y - 16} Q${x + 5} ${y - 8} ${x} ${y - 4} Q${x - 5} ${y - 8} ${x} ${y - 16} Z`} fill="#FFE08A" />
        </g>
      ))}
      <g stroke="#3F7D2C" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M30 194 Q28 166 16 156 M34 194 Q34 160 36 146 M38 194 Q42 168 54 158" />
        <path d="M362 194 Q360 166 348 156 M366 194 Q366 160 368 146 M370 194 Q374 168 386 158" />
      </g>
    </Scene>
  ),
  // The three-holed pipe and the sound of the river
  tsuur: () => (
    <Scene sky="day">
      <path d="M142 104 L164 126 L146 130 L134 122 L118 130 Z M52 128 L70 144 L52 148 L36 142 Z M348 130 L364 144 L348 148 L334 142 Z" fill="#fff" />
      <path d="M262 190 Q214 202 248 218 Q286 234 190 260 H300 Q352 234 300 216 Q268 202 290 190 Z" fill="#5FA9DD" />
      <Waves color={deel} d={['M70 84 Q96 62 122 84 T174 84', 'M56 62 Q86 36 116 62 T176 62', 'M44 40 Q78 10 112 40 T180 40']} />
      <g transform="rotate(-32 200 140)">
        <rect x="74" y="128" width="262" height="24" rx="11" fill={wood} />
        <rect x="74" y="131" width="262" height="6" rx="3" fill="#B27A42" />
        <path d="M92 128 V152 M106 128 V152 M306 128 V152 M320 128 V152" stroke={gold} strokeWidth="5" />
        <circle cx="222" cy="141" r="6" fill={ink} />
        <circle cx="250" cy="141" r="6" fill={ink} />
        <circle cx="278" cy="141" r="6" fill={ink} />
      </g>
    </Scene>
  ),
  // The side-blown flute and the breath that never stops
  limbe: () => (
    <Scene sky="night" sun={[70, 54]}>
      <g fill="none" stroke={gold} strokeWidth="3.5" strokeLinecap="round">
        <path d="M120 112 C120 44 280 44 280 112" />
        <path d="M280 168 C280 236 120 236 120 168" opacity="0.6" />
        <path d="M269 100 L280 114 L292 101 M131 180 L120 166 L108 179" />
      </g>
      <rect x="44" y="128" width="312" height="24" rx="10" fill="#C9904F" />
      <rect x="44" y="131" width="312" height="6" rx="3" fill="#E3B679" />
      <path d="M62 128 V152 M72 128 V152 M166 128 V152 M328 128 V152 M338 128 V152" stroke={red} strokeWidth="5" />
      <ellipse cx="112" cy="140" rx="9" ry="6" fill={ink} />
      {[196, 218, 240, 262, 284, 306].map((x) => (
        <circle key={x} cx={x} cy="140" r="5" fill={ink} />
      ))}
      <path d="M342 150 Q352 170 346 184" fill="none" stroke={red} strokeWidth="3" />
      <path d="M338 184 H354 L358 222 H334 Z" fill={red} />
      <path d="M338 186 H354" stroke={gold} strokeWidth="5" />
    </Scene>
  ),
  // Herbs in a bowl, with the animals they are for
  'ethno-vet': () => (
    <Scene sky="day" sun={[334, 50]}>
      <Ger x={34} y={138} s={0.9} />
      <Sheep x={262} y={132} s={1.25} />
      <Sheep x={228} y={140} s={0.6} />
      <g stroke="#3F7D2C" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M168 176 Q160 130 136 110 M184 176 Q184 118 182 84 M200 176 Q210 132 232 112" />
      </g>
      <g fill="#5C9A3F">
        <path d="M136 110 Q116 108 112 90 Q134 90 136 110 Z M150 134 Q130 136 122 122 Q142 116 150 134 Z M182 84 Q168 70 180 54 Q196 68 182 84 Z M184 116 Q168 112 166 98 Q184 98 184 116 Z M184 128 Q200 124 202 110 Q184 110 184 128 Z M232 112 Q252 110 256 92 Q234 92 232 112 Z M216 136 Q236 140 244 126 Q224 118 216 136 Z" />
      </g>
      <Bowl x={126} y={176} s={1.45} fill={wood} inside="#CFE3B8" />
    </Scene>
  ),
};

export default function TraditionArt({ id }: { id: string }) {
  return <>{DRAWINGS[id]?.() ?? null}</>;
}
