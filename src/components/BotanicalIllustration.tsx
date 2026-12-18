import React from 'react';
import type { IllustrationKey } from '../types';

interface BotanicalIllustrationProps {
  kind: IllustrationKey;
  className?: string;
}

const TerracottaPot: React.FC<{ cx?: number; topY?: number; width?: number }> = ({
  cx = 110,
  topY = 128,
  width = 66,
}) => {
  const half = width / 2;
  const bottomHalf = width * 0.34;
  return (
    <g>
      {/* Subtle ground shadow */}
      <ellipse cx={cx} cy={topY + 42} rx={bottomHalf + 8} ry="5" fill="#1C2621" fillOpacity="0.12" />
      {/* Pot body */}
      <path
        d={`M${cx - half + 4} ${topY + 9} L${cx + half - 4} ${topY + 9} L${cx + bottomHalf} ${topY + 41} C${cx + bottomHalf - 2} ${topY + 44} ${cx - bottomHalf + 2} ${topY + 44} ${cx - bottomHalf} ${topY + 41} Z`}
        fill="#B65A38"
        stroke="#0C472D"
        strokeWidth="1.2"
      />
      {/* Warm terracotta highlight stripe */}
      <path
        d={`M${cx - half + 10} ${topY + 12} L${cx - bottomHalf + 5} ${topY + 39}`}
        stroke="#D47D59"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Pot rim collar */}
      <rect
        x={cx - half}
        y={topY}
        width={width}
        height="10"
        rx="4"
        fill="#C66B47"
        stroke="#0C472D"
        strokeWidth="1.2"
      />
      {/* Decorative brass/white chalk ring */}
      <path
        d={`M${cx - half + 8} ${topY + 23} Q${cx} ${topY + 27} ${cx + half - 8} ${topY + 23}`}
        stroke="#F7F5EE"
        strokeWidth="1.2"
        strokeDasharray="3 3"
        opacity="0.65"
      />
      {/* Dark organic soil mound */}
      <path
        d={`M${cx - half + 7} ${topY} Q${cx} ${topY - 7} ${cx + half - 7} ${topY} Z`}
        fill="#3B2F26"
      />
    </g>
  );
};

const JharokhaHalo: React.FC<{ accent?: string }> = ({ accent = '#DF9D26' }) => (
  <g>
    {/* Scalloped courtyard arch frame */}
    <path
      d="M36 176 V92 C36 52 68 24 110 24 C152 24 184 52 184 92 V176 Z"
      fill="#F7F5EE"
      stroke="#DCD6C8"
      strokeWidth="1.2"
    />
    <path
      d="M44 172 V95 C44 59 73 33 110 33 C147 33 176 59 176 95 V172"
      fill="none"
      stroke={accent}
      strokeOpacity="0.32"
      strokeWidth="1"
      strokeDasharray="3 3"
    />
    <circle cx="110" cy="24" r="3.5" fill={accent} />
  </g>
);

export const BotanicalIllustration: React.FC<BotanicalIllustrationProps> = ({
  kind,
  className = 'w-full h-full',
}) => {
  switch (kind) {
    case 'sacred-tulsi':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          {/* Tulsi Vrindavan Pedestal Pot */}
          <rect x="74" y="128" width="72" height="10" rx="3" fill="#B65A38" stroke="#0C472D" strokeWidth="1.2" />
          <path d="M80 138 H140 L146 172 H74 L80 138 Z" fill="#A84A2D" stroke="#0C472D" strokeWidth="1.2" />
          <rect x="92" y="146" width="36" height="18" rx="3" fill="#F7F5EE" fillOpacity="0.22" stroke="#F7F5EE" strokeWidth="0.9" />
          {/* Sacred Tulsi Stems & Opposite Leaves + Manjari */}
          <path d="M110 128 V60" stroke="#0C472D" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M110 112 C94 102 82 90 76 76" stroke="#0C472D" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M110 108 C126 98 138 86 144 72" stroke="#0C472D" strokeWidth="1.8" strokeLinecap="round" />
          {[
            [110, 56, 0],
            [97, 74, -35],
            [123, 74, 35],
            [86, 86, -45],
            [134, 84, 45],
            [95, 98, -25],
            [125, 98, 25],
            [77, 75, -55],
            [143, 71, 55],
          ].map(([lx, ly, rot], idx) => (
            <ellipse
              key={idx}
              cx={lx}
              cy={ly}
              rx="10"
              ry="5.5"
              transform={`rotate(${rot} ${lx} ${ly})`}
              fill={idx % 3 === 0 ? '#18643D' : '#0C472D'}
              stroke="#083521"
              strokeWidth="0.8"
            />
          ))}
          {/* Manjari floral spikes */}
          <circle cx="110" cy="44" r="3" fill="#DF9D26" />
          <circle cx="110" cy="50" r="2.5" fill="#DF9D26" />
          <circle cx="72" cy="68" r="2.2" fill="#DF9D26" />
          <circle cx="148" cy="64" r="2.2" fill="#DF9D26" />
        </svg>
      );

    case 'curry-leaf':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          <TerracottaPot />
          {/* Woody central trunk & radiating compound rachis fronds */}
          <path d="M110 128 V74" stroke="#5A3F2B" strokeWidth="3.2" strokeLinecap="round" />
          {[
            { d: 'M110 102 C86 92 66 78 52 60', cx: 68, cy: 76, dir: -1 },
            { d: 'M110 96 C134 86 154 72 168 54', cx: 152, cy: 72, dir: 1 },
            { d: 'M110 82 C92 66 78 50 72 38', cx: 88, cy: 58, dir: -1 },
            { d: 'M110 80 C128 64 142 48 148 36', cx: 132, cy: 56, dir: 1 },
          ].map((branch, bi) => (
            <g key={bi}>
              <path d={branch.d} stroke="#1B5E3A" strokeWidth="1.8" strokeLinecap="round" />
              {[0, 1, 2, 3].map((li) => {
                const offsetX = branch.dir * (li * 10 - 12);
                const offsetY = -li * 7 + 10;
                return (
                  <ellipse
                    key={li}
                    cx={branch.cx + offsetX}
                    cy={branch.cy + offsetY}
                    rx="7.5"
                    ry="3.8"
                    transform={`rotate(${branch.dir * (25 + li * 5)} ${branch.cx + offsetX} ${branch.cy + offsetY})`}
                    fill={li % 2 === 0 ? '#0C472D' : '#1E7347'}
                  />
                );
              })}
            </g>
          ))}
          <ellipse cx="110" cy="54" rx="7" ry="12" fill="#237D4D" />
        </svg>
      );

    case 'medicinal-aloe':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          <TerracottaPot />
          {/* Rosette of fleshy medicinal Aloe & herbal blades */}
          <path d="M110 128 C96 100 66 80 54 64 C72 68 92 92 106 128 Z" fill="#1C6B43" stroke="#0C472D" strokeWidth="1.1" />
          <path d="M110 128 C124 100 154 80 166 64 C148 68 128 92 114 128 Z" fill="#1C6B43" stroke="#0C472D" strokeWidth="1.1" />
          <path d="M107 128 C96 92 84 62 82 44 C94 56 105 88 112 128 Z" fill="#257D4F" stroke="#0C472D" strokeWidth="1.1" />
          <path d="M113 128 C124 92 136 62 138 44 C126 56 115 88 108 128 Z" fill="#257D4F" stroke="#0C472D" strokeWidth="1.1" />
          <path d="M110 128 C105 90 105 56 110 34 C115 56 115 90 110 128 Z" fill="#0C472D" />
          {/* Tiny haldi-gold healing flower stalk */}
          <circle cx="110" cy="34" r="3" fill="#DF9D26" />
        </svg>
      );

    case 'jasmine-mogra':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          <TerracottaPot />
          {/* Bushy green Mogra / Parijat shrub */}
          <path d="M110 128 C108 102 96 86 78 72" stroke="#0C472D" strokeWidth="2" strokeLinecap="round" />
          <path d="M110 128 C112 98 124 80 144 68" stroke="#0C472D" strokeWidth="2" strokeLinecap="round" />
          <path d="M110 128 V62" stroke="#0C472D" strokeWidth="2" strokeLinecap="round" />
          {[
            [88, 92, -30],
            [132, 90, 30],
            [74, 78, -20],
            [146, 76, 20],
            [98, 68, -18],
            [122, 68, 18],
          ].map(([x, y, r], i) => (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx="11"
              ry="6"
              transform={`rotate(${r} ${x} ${y})`}
              fill="#0C472D"
            />
          ))}
          {/* White star-like Mogra / Parijat blooms with Haldi orange center */}
          {[
            [110, 56],
            [74, 66],
            [144, 62],
          ].map(([fx, fy], idx) => (
            <g key={idx}>
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <ellipse
                  key={deg}
                  cx={fx}
                  cy={fy - 6}
                  rx="3.2"
                  ry="6"
                  transform={`rotate(${deg} ${fx} ${fy})`}
                  fill="#FFFDF8"
                  stroke="#DCD6C8"
                  strokeWidth="0.8"
                />
              ))}
              <circle cx={fx} cy={fy} r="3.2" fill="#DF9D26" />
            </g>
          ))}
        </svg>
      );

    case 'hibiscus-gudhal':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo accent="#A84A2D" />
          <TerracottaPot />
          <path d="M110 128 V76 M110 106 L82 86 M110 98 L138 78" stroke="#0C472D" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="86" cy="100" rx="12" ry="6.5" transform="rotate(-25 86 100)" fill="#18643D" />
          <ellipse cx="134" cy="96" rx="12" ry="6.5" transform="rotate(25 134 96)" fill="#0C472D" />
          <ellipse cx="98" cy="78" rx="10" ry="5.5" transform="rotate(-35 98 78)" fill="#0C472D" />
          {/* 5-Petal Sacred Red-Terracotta Gudhal Bloom */}
          <g transform="translate(110 62)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-14"
                rx="10"
                ry="14"
                transform={`rotate(${deg})`}
                fill="#B83B28"
                fillOpacity="0.92"
                stroke="#8A2416"
                strokeWidth="0.8"
              />
            ))}
            <circle cx="0" cy="0" r="5" fill="#6E1810" />
            <line x1="0" y1="0" x2="10" y2="-16" stroke="#DF9D26" strokeWidth="2" strokeLinecap="round" />
            <circle cx="10" cy="-16" r="2.8" fill="#DF9D26" />
          </g>
        </svg>
      );

    case 'flowering-gulab':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo accent="#A84A2D" />
          <TerracottaPot />
          <path d="M110 128 V72 M110 104 L84 82 M110 96 L136 80" stroke="#0C472D" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="86" cy="94" rx="11" ry="5.5" transform="rotate(-28 86 94)" fill="#0C472D" />
          <ellipse cx="134" cy="92" rx="11" ry="5.5" transform="rotate(28 134 92)" fill="#18643D" />
          {/* Layered Gulab / Marigold blooms */}
          {[
            [110, 62, 15, '#B84B39'],
            [80, 76, 11, '#DF9D26'],
            [138, 74, 11, '#C95E4B'],
          ].map(([cx, cy, r, fill], idx) => (
            <g key={idx}>
              <circle cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} stroke="#0C472D" strokeWidth="0.9" />
              <circle cx={cx as number} cy={cy as number} r={(r as number) * 0.62} fill="#F7F5EE" fillOpacity="0.22" />
              <circle cx={cx as number} cy={cy as number} r={(r as number) * 0.28} fill="#DF9D26" />
            </g>
          ))}
        </svg>
      );

    case 'climber-aparajita':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo accent="#2B4F81" />
          <TerracottaPot />
          {/* Bamboo trellis loop inside pot */}
          <path
            d="M84 128 V78 C84 52 136 52 136 78 V128"
            stroke="#8B633F"
            strokeWidth="2.5"
            fill="none"
          />
          {/* Twining green creeper */}
          <path
            d="M110 128 C90 112 80 90 92 68 C104 48 128 54 134 78 C138 96 126 112 118 122"
            stroke="#0C472D"
            strokeWidth="2"
            fill="none"
          />
          {[
            [85, 96],
            [92, 68],
            [126, 62],
            [136, 94],
          ].map(([x, y], idx) => (
            <ellipse key={idx} cx={x} cy={y} rx="9" ry="5" fill="#18643D" />
          ))}
          {/* Indigo-Blue Aparajita Blooms */}
          {[
            [88, 76],
            [114, 54],
            [134, 82],
          ].map(([fx, fy], idx) => (
            <g key={idx}>
              <circle cx={fx} cy={fy} r="8" fill="#284B8C" />
              <circle cx={fx} cy={fy + 1} r="3" fill="#FFFDF8" />
            </g>
          ))}
        </svg>
      );

    case 'indoor-palm':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          <TerracottaPot />
          {/* Arched Areca / Bamboo Palm Fronds */}
          {[
            'M106 128 C96 92 72 68 50 56',
            'M110 128 C102 86 92 56 80 38',
            'M110 128 C114 82 122 54 138 38',
            'M114 128 C126 92 148 68 170 56',
          ].map((d, idx) => (
            <g key={idx}>
              <path d={d} stroke="#0C472D" strokeWidth="2" strokeLinecap="round" />
            </g>
          ))}
          {/* Feather leaflets */}
          {[
            [70, 68, -45],
            [60, 60, -55],
            [92, 62, -25],
            [85, 48, -35],
            [128, 62, 25],
            [134, 48, 35],
            [148, 68, 45],
            [158, 60, 55],
          ].map(([lx, ly, rot], idx) => (
            <ellipse
              key={idx}
              cx={lx}
              cy={ly}
              rx="14"
              ry="3.5"
              transform={`rotate(${rot} ${lx} ${ly})`}
              fill={idx % 2 === 0 ? '#0C472D' : '#1E7347'}
            />
          ))}
        </svg>
      );

    case 'snake-leaf':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          <TerracottaPot />
          {/* Architectural upright Sansevieria swords with golden border */}
          <path d="M90 128 C82 96 82 68 88 52 C96 68 98 98 98 128 Z" fill="#185C3A" stroke="#DF9D26" strokeWidth="1.2" />
          <path d="M126 128 C134 96 134 68 128 52 C120 68 118 98 118 128 Z" fill="#185C3A" stroke="#DF9D26" strokeWidth="1.2" />
          <path d="M104 128 C98 88 100 54 110 34 C120 54 122 88 116 128 Z" fill="#0C472D" stroke="#DF9D26" strokeWidth="1.3" />
          {/* Variegated horizontal bands */}
          <line x1="103" y1="68" x2="117" y2="68" stroke="#5EA479" strokeWidth="2" strokeOpacity="0.55" />
          <line x1="102" y1="88" x2="118" y2="88" stroke="#5EA479" strokeWidth="2" strokeOpacity="0.55" />
        </svg>
      );

    case 'money-vine':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          <TerracottaPot />
          {/* Coir moss pole + trailing heart-shaped Pothos */}
          <rect x="105" y="48" width="10" height="80" rx="4" fill="#9E7B56" stroke="#6E5235" strokeWidth="1" />
          <path d="M110 122 C88 110 76 86 92 68 C104 54 128 60 132 82 C136 100 148 112 156 126" stroke="#0C472D" strokeWidth="2" fill="none" />
          {[
            [86, 94, -30],
            [92, 68, -20],
            [118, 56, 15],
            [134, 82, 30],
            [148, 108, 40],
          ].map(([x, y, rot], idx) => (
            <path
              key={idx}
              d={`M${x} ${y} C${x - 10} ${y - 8} ${x - 12} ${y + 6} ${x} ${y + 12} C${x + 12} ${y + 6} ${x + 10} ${y - 8} ${x} ${y} Z`}
              transform={`rotate(${rot} ${x} ${y})`}
              fill={idx % 2 === 0 ? '#1B6E43' : '#2E8654'}
              stroke="#0C472D"
              strokeWidth="0.9"
            />
          ))}
        </svg>
      );

    case 'succulent-jade':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          <TerracottaPot />
          {/* Thick bonsai Jade trunk & coin-like oval leaves */}
          <path d="M110 128 C108 112 104 100 94 86 M110 112 C118 98 126 88 132 76 M110 100 V68" stroke="#6E5238" strokeWidth="4.2" strokeLinecap="round" />
          {[
            [90, 82],
            [98, 72],
            [110, 62],
            [120, 72],
            [134, 74],
            [82, 92],
            [138, 86],
            [108, 76],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="9"
              fill={idx % 2 === 0 ? '#1E7347' : '#0C472D'}
              stroke="#DF9D26"
              strokeWidth="0.6"
            />
          ))}
        </svg>
      );

    case 'citrus-nimbu':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          <TerracottaPot />
          {/* Sturdy mini tree trunk & leafy citrus crown */}
          <path d="M110 128 V76 M110 98 L86 78 M110 92 L134 74" stroke="#5A3F2B" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="110" cy="64" r="30" fill="#0C472D" fillOpacity="0.92" />
          <circle cx="88" cy="76" r="18" fill="#18643D" />
          <circle cx="132" cy="76" r="18" fill="#18643D" />
          {/* Bright Kagzi Nimbu / Anar fruits */}
          <circle cx="94" cy="68" r="6.5" fill="#DF9D26" stroke="#F7F5EE" strokeWidth="0.9" />
          <circle cx="122" cy="58" r="6.5" fill="#DF9D26" stroke="#F7F5EE" strokeWidth="0.9" />
          <circle cx="128" cy="80" r="6" fill="#E3AB3B" stroke="#F7F5EE" strokeWidth="0.9" />
        </svg>
      );

    case 'vermicompost':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          <path
            d="M66 56 L154 56 L162 154 C162 160 157 164 150 164 H70 C63 164 58 160 58 154 L66 56 Z"
            fill="#EDEAE0"
            stroke="#0C472D"
            strokeWidth="1.5"
          />
          <path d="M65 72 H155" stroke="#DCD6C8" strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="77" y="88" width="66" height="54" rx="8" fill="#F7F5EE" stroke="#0C472D" strokeWidth="1.2" />
          <path
            d="M110 126 V100 M110 112 C102 108 98 100 102 95 C107 98 110 104 110 112 Z M110 109 C118 105 122 97 118 92 C113 95 110 101 110 109 Z"
            stroke="#0C472D"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="152" cy="48" r="5" fill="#DF9D26" />
        </svg>
      );

    case 'rose-booster':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo accent="#A84A2D" />
          <rect x="74" y="86" width="72" height="72" rx="14" fill="#EDEAE0" stroke="#0C472D" strokeWidth="1.5" />
          <rect x="82" y="72" width="56" height="14" rx="4" fill="#0C472D" />
          <path d="M110 66 V34" stroke="#0C472D" strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M110 54 C97 48 92 34 103 28 C110 32 112 43 110 54 Z"
            fill="#DF9D26"
            fillOpacity="0.28"
            stroke="#0C472D"
            strokeWidth="1.4"
          />
          <path
            d="M110 54 C123 48 128 34 117 28 C110 32 108 43 110 54 Z"
            fill="#DF9D26"
            fillOpacity="0.45"
            stroke="#0C472D"
            strokeWidth="1.4"
          />
          <circle cx="110" cy="39" r="4" fill="#DF9D26" />
          <line x1="90" y1="114" x2="130" y2="114" stroke="#0C472D" strokeWidth="1.3" />
          <line x1="96" y1="126" x2="124" y2="126" stroke="#4A5951" strokeWidth="1.1" />
          <circle cx="110" cy="141" r="4" fill="#DF9D26" />
        </svg>
      );

    case 'microgreens':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          <path d="M52 132 H168 L160 156 H60 L52 132 Z" fill="#EDEAE0" stroke="#0C472D" strokeWidth="1.5" />
          <path d="M56 132 H164" stroke="#0C472D" strokeWidth="2.5" strokeLinecap="round" />
          {[72, 86, 100, 114, 128, 142].map((x, idx) => (
            <g key={x}>
              <path
                d={`M${x} 131 V${idx % 2 === 0 ? 86 : 94}`}
                stroke="#0C472D"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <ellipse
                cx={x - 5}
                cy={idx % 2 === 0 ? 85 : 93}
                rx="5"
                ry="3"
                transform={`rotate(-25 ${x - 5} ${idx % 2 === 0 ? 85 : 93})`}
                fill="#0C472D"
                fillOpacity="0.85"
              />
              <ellipse
                cx={x + 5}
                cy={idx % 2 === 0 ? 87 : 95}
                rx="5"
                ry="3"
                transform={`rotate(25 ${x + 5} ${idx % 2 === 0 ? 87 : 95})`}
                fill={idx === 2 ? '#DF9D26' : '#0C472D'}
              />
            </g>
          ))}
        </svg>
      );

    case 'neem-oil':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          <rect x="84" y="76" width="52" height="86" rx="10" fill="#DF9D26" fillOpacity="0.24" stroke="#0C472D" strokeWidth="1.5" />
          <rect x="97" y="54" width="26" height="22" rx="4" fill="#EDEAE0" stroke="#0C472D" strokeWidth="1.4" />
          <rect x="102" y="36" width="16" height="18" rx="6" fill="#0C472D" />
          <rect x="92" y="96" width="36" height="44" rx="4" fill="#F7F5EE" stroke="#0C472D" strokeWidth="1.1" />
          <path
            d="M110 130 V106 M110 120 C103 117 101 111 106 108 M110 114 C117 111 119 105 114 102"
            stroke="#0C472D"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M156 58 C156 58 164 68 164 74 C164 78.4 160.4 82 156 82 C151.6 82 148 78.4 148 74 C148 68 156 58 156 58 Z"
            fill="#DF9D26"
            stroke="#0C472D"
            strokeWidth="1.2"
          />
        </svg>
      );

    case 'bone-meal':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          <path
            d="M64 114 H156 C154 146 135 162 110 162 C85 162 66 146 64 114 Z"
            fill="#EDEAE0"
            stroke="#0C472D"
            strokeWidth="1.5"
          />
          <path d="M74 114 Q110 92 146 114" fill="#DCD6C8" stroke="#0C472D" strokeWidth="1.2" />
          <path d="M110 96 V50" stroke="#0C472D" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M110 68 C94 64 88 52 98 44 C108 46 111 58 110 68 Z" fill="#0C472D" />
          <path d="M110 60 C124 56 130 44 120 37 C111 40 109 50 110 60 Z" fill="#DF9D26" />
        </svg>
      );

    case 'lucky-bamboo':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          <rect x="68" y="156" width="84" height="10" rx="3" fill="#8A5E3B" stroke="#0C472D" strokeWidth="1.2" />
          <path
            d="M66 114 C64 144 82 156 110 156 C138 156 156 144 154 114 Z"
            fill="#EDEAE0"
            fillOpacity="0.65"
            stroke="#0C472D"
            strokeWidth="1.4"
          />
          <ellipse cx="110" cy="114" rx="44" ry="8" fill="#F7F5EE" stroke="#0C472D" strokeWidth="1.3" />
          <ellipse cx="92" cy="144" rx="9" ry="5" fill="#F7F5EE" stroke="#4A5951" strokeWidth="1" />
          <ellipse cx="110" cy="146" rx="10" ry="5" fill="#DCD6C8" stroke="#4A5951" strokeWidth="1" />
          <ellipse cx="128" cy="144" rx="9" ry="5" fill="#F7F5EE" stroke="#4A5951" strokeWidth="1" />
          <rect x="93" y="68" width="8" height="68" rx="3" fill="#0C472D" />
          <rect x="106" y="46" width="9" height="90" rx="3" fill="#0C472D" />
          <rect x="120" y="76" width="8" height="60" rx="3" fill="#0C472D" />
          <rect x="90" y="96" width="41" height="5" rx="2" fill="#8E1B24" />
          <path d="M106 54 C90 48 80 38 78 30 C92 32 101 41 106 54 Z" fill="#0C472D" />
          <path d="M115 50 C130 43 142 33 145 25 C130 27 121 37 115 50 Z" fill="#0C472D" />
          <path d="M93 74 C79 70 70 62 68 55 C80 57 88 64 93 74 Z" fill="#0C472D" />
          <path d="M128 80 C140 74 148 68 152 60 C141 62 133 69 128 80 Z" fill="#DF9D26" />
        </svg>
      );

    case 'desi-seeds':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          <rect x="88" y="48" width="68" height="96" rx="6" transform="rotate(7 88 48)" fill="#EDEAE0" stroke="#4A5951" strokeWidth="1.2" />
          <rect x="64" y="56" width="74" height="102" rx="6" fill="#F7F5EE" stroke="#0C472D" strokeWidth="1.5" />
          <path d="M64 78 L101 102 L138 78" stroke="#0C472D" strokeWidth="1.3" />
          <ellipse cx="88" cy="134" rx="6" ry="4" transform="rotate(-20 88 134)" fill="#DF9D26" />
          <ellipse cx="102" cy="138" rx="6" ry="4" transform="rotate(15 102 138)" fill="#0C472D" />
          <ellipse cx="115" cy="133" rx="6" ry="4" transform="rotate(-10 115 133)" fill="#4A5951" />
          <path d="M101 124 V108 M101 114 C94 111 92 105 97 103 M101 112 C108 109 110 103 105 101" stroke="#0C472D" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'pruning-shears':
      return (
        <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden="true">
          <JharokhaHalo />
          <path d="M98 92 L76 42 C88 46 98 62 106 86 Z" fill="#EDEAE0" stroke="#0C472D" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M114 92 L134 40 C122 46 114 62 106 86 Z" fill="#DCD6C8" stroke="#0C472D" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="106" cy="92" r="5" fill="#DF9D26" stroke="#0C472D" strokeWidth="1.3" />
          <path d="M102 98 C90 116 80 136 82 156 C84 162 92 162 95 154 C98 136 102 118 106 102" fill="#0C472D" />
          <path d="M110 98 C122 116 132 136 130 156 C128 162 120 162 117 154 C114 136 110 118 106 102" fill="#0C472D" />
          <path d="M148 110 C156 98 164 94 170 90" stroke="#0C472D" strokeWidth="1.4" strokeLinecap="round" />
          <ellipse cx="163" cy="86" rx="7" ry="4" transform="rotate(-25 163 86)" fill="#0C472D" fillOpacity="0.85" />
        </svg>
      );
  }
};
