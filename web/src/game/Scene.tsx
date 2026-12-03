// Original animated scenes for what no photo can show: the imagined years (and one real one).
// 320 x 180. Classes: m-* are fills, "line" draws only, a-* animate (stopped by calm motion).
import type { CSSProperties, ReactNode } from 'react'

const delay = (s: number) => ({ animationDelay: `${s}s` }) as CSSProperties

function Person({ x, y, c = 'm-coral', s = 1 }: { x: number; y: number; c?: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path className={c} d="M-16 40v-14a16 16 0 0 1 32 0v14z" />
      <circle className="m-skin" cx="0" cy="-4" r="12" />
      <circle className="m-ink" cx="-4" cy="-5" r="1.6" />
      <circle className="m-ink" cx="4" cy="-5" r="1.6" />
      <path className="line thin" d="M-4 1q4 4 8 0" />
    </g>
  )
}
function Robot({ x, y, c = 'm-white' }: { x: number; y: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="line" d="M0-34v-10" />
      <circle className="m-sun a-pulse" cx="0" cy="-48" r="5" />
      <rect className={c} x="-24" y="-34" width="48" height="34" rx="10" />
      <circle className="m-sky" cx="-9" cy="-18" r="6" />
      <circle className="m-sky" cx="9" cy="-18" r="6" />
      <rect className={c} x="-18" y="4" width="36" height="34" rx="8" />
    </g>
  )
}
const Sky = ({ c }: { c: string }) => <rect className={`${c} flat`} width="320" height="180" />
const Ground = ({ c = 'm-lime', y = 148 }: { c?: string; y?: number }) => <rect className={c} x="-4" y={y} width="328" height="40" />
const Waves = ({ y }: { y: number }) => (
  <g className="a-drift">
    <path className="m-sea" d={`M-40 ${y}q20-14 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0v60H-40z`} />
  </g>
)

const SCENES: Record<string, ReactNode> = {
  // A pig, and a kidney travelling to a patient.
  kidney: (
    <>
      <Sky c="m-pinksoft" />
      <g transform="translate(70 100)">
        <ellipse className="m-pink" rx="52" ry="38" />
        <path className="m-pink" d="M-34-28l-8-24 24 14zM34-28l8-24-24 14z" />
        <ellipse className="m-coral" cy="10" rx="20" ry="14" />
        <path className="line" d="M-7 6v8M7 6v8M-22-10h.1M22-10h.1" />
        <path className="line" d="M-30 36v18M30 36v18" />
      </g>
      <path className="line dash a-flow" d="M128 78Q170 30 214 80" />
      <g className="a-float">
        <path className="m-harm" d="M170 36c18-6 28 8 24 22s-20 18-28 8c-4-6 6-8 4-14s-12-12 0-16z" />
      </g>
      <Person x={250} y={106} c="m-sky" s={1.3} />
    </>
  ),
  'ai-tutor': (
    <>
      <Sky c="m-skysoft" />
      <Ground c="m-sun" />
      <Person x={70} y={108} />
      <rect className="m-white" x="104" y="118" width="66" height="10" rx="4" />
      <g className="a-float">
        <Robot x={226} y={106} c="m-mint" />
      </g>
      {['A', '2+2', '?'].map((t, i) => (
        <g key={t} className="a-float" style={delay(i * 0.6)}>
          <rect className="m-white" x={104 + i * 38} y={36 + (i % 2) * 22} width="34" height="28" rx="8" />
          <text x={121 + i * 38} y={55 + (i % 2) * 22}>{t}</text>
        </g>
      ))}
    </>
  ),
  'salt-batteries': (
    <>
      <Sky c="m-nightsoft" />
      <Ground c="m-sand" />
      <circle className="m-sun a-pulse" cx="44" cy="36" r="18" />
      <rect className="m-white" x="42" y="70" width="86" height="78" rx="12" />
      <rect className="m-white" x="68" y="58" width="34" height="14" rx="4" />
      {[0, 1, 2].map((i) => (
        <rect key={i} className="m-mint a-pulse" style={delay(i * 0.4)} x="52" y={122 - i * 21} width="66" height="15" rx="4" />
      ))}
      <path className="line dash a-flow" d="M128 110h60" />
      {[200, 256].map((x) => (
        <g key={x}>
          <path className="m-coral" d={`M${x - 6} 108l30-26 30 26z`} />
          <rect className="m-white" x={x} y="108" width="48" height="40" />
          <rect className="m-sun a-pulse" x={x + 15} y="120" width="18" height="16" />
        </g>
      ))}
      <g className="a-float">
        <path className="m-white" d="M164 26l14 8v16l-14 8-14-8V34z" />
        <text x="164" y="47">Na</text>
      </g>
    </>
  ),
  'translation-earbud': (
    <>
      <Sky c="m-grapesoft" />
      <Person x={62} y={112} c="m-sun" s={1.5} />
      <Person x={258} y={112} c="m-mint" s={1.5} />
      <circle className="m-white" cx="78" cy="106" r="5" />
      <circle className="m-white" cx="242" cy="106" r="5" />
      <g className="a-float">
        <rect className="m-white" x="60" y="22" width="82" height="40" rx="14" />
        <text x="101" y="48">Bonjour !</text>
      </g>
      <g className="a-float" style={delay(1.2)}>
        <rect className="m-sun" x="178" y="40" width="82" height="40" rx="14" />
        <text x="219" y="66">こんにちは</text>
      </g>
      <path className="line dash a-flow" d="M96 112h128" />
    </>
  ),
  'care-robot': (
    <>
      <Sky c="m-sunsoft" />
      <Ground c="m-sand" />
      <rect className="m-white" x="34" y="34" width="58" height="50" rx="6" />
      <path className="line" d="M63 34v50M34 59h58" />
      <rect className="m-coral" x="56" y="94" width="66" height="54" rx="14" />
      <Person x={90} y={92} c="m-grape" s={1.2} />
      <Robot x={206} y={108} />
      <g className="a-float">
        <path className="line" d="M182 118q-24 6-42-4" />
        <rect className="m-sky" x="126" y="98" width="22" height="22" rx="5" />
        <path className="line thin" d="M130 92q4-6 0-12M142 92q4-6 0-12" />
      </g>
      <path className="m-harm a-pulse" d="M258 54c-8-14-30-6-22 10l22 20 22-20c8-16-14-24-22-10z" />
    </>
  ),
  'air-water': (
    <>
      <Sky c="m-skysoft" />
      <Ground c="m-sand" />
      <g className="a-drift">
        <path className="m-white" d="M52 50a18 18 0 0 1 32-12 22 22 0 0 1 38 8 15 15 0 0 1-4 30H62a14 14 0 0 1-10-26z" />
      </g>
      <path className="m-mint" d="M150 48h66l-18 40v60h-30V88z" />
      <path className="line" d="M156 62h54M162 76h42" />
      {[0, 1, 2].map((i) => (
        <path key={i} className="m-sea a-fall" style={delay(i * 0.5)} d="M214 92c8 10 8 16 0 16s-8-6 0-16z" />
      ))}
      <path className="m-white" d="M200 122h30l-4 26h-22z" />
      <rect className="m-sea flat a-pulse" x="205" y="134" width="20" height="12" />
      <Person x={268} y={108} />
    </>
  ),
  'reef-robots': (
    <>
      <Sky c="m-sea" />
      <Ground c="m-sand" y={152} />
      {[
        [40, 'm-coral'],
        [104, 'm-pink'],
        [262, 'm-tangerine'],
      ].map(([x, c]) => (
        <path key={x} className={String(c)} d={`M${x} 154v-30l-14-14v-12l14 12v-26l10-6v36l14-14v14l-14 16v24z`} />
      ))}
      <g className="a-float">
        <rect className="m-sun" x="146" y="52" width="64" height="40" rx="20" />
        <circle className="m-white" cx="192" cy="70" r="11" />
        <circle className="m-ink" cx="194" cy="70" r="4" />
        <path className="line" d="M160 92l-6 22M178 92l6 26" />
        <path className="m-pink" d="M184 112l8 8-8 10-8-10z" />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} className="m-white a-rise" style={delay(i * 0.7)} cx={70 + i * 62} cy="130" r={4 + (i % 2) * 3} />
      ))}
      <path className="m-tangerine a-drift" d="M60 40q18-14 34 0-16 14-34 0l-14 10V30z" />
    </>
  ),
  'short-sleep': (
    <>
      <Sky c="m-night" />
      <path className="m-sun" d="M60 22a24 24 0 1 0 26 36 20 20 0 0 1-26-36z" />
      <rect className="m-grape" x="30" y="114" width="150" height="30" rx="8" />
      <rect className="m-white" x="40" y="98" width="38" height="20" rx="9" />
      <circle className="m-skin" cx="60" cy="98" r="13" />
      <path className="line thin" d="M54 97q3 3 6 0M64 97q3 3 6 0" />
      <path className="line" d="M30 144v16M180 144v16" />
      {['z', 'z', 'Z'].map((z, i) => (
        <text key={i} className="light a-rise" style={delay(i * 0.8)} x={90 + i * 18} y={92 - i * 8}>{z}</text>
      ))}
      <circle className="m-white" cx="244" cy="88" r="50" />
      <path className="m-mint" d="M244 88V38a50 50 0 0 1 43.3 25z" />
      <path className="line a-spin" style={{ transformOrigin: '244px 88px' }} d="M244 88V50" />
      <text x="244" y="118">4 h</text>
    </>
  ),
  'health-forecast': (
    <>
      <Sky c="m-mintsoft" />
      <rect className="m-grape" x="76" y="2" width="56" height="176" rx="20" />
      <rect className="m-ink" x="52" y="46" width="104" height="90" rx="24" />
      <path className="pulse-line a-flow" d="M62 94h20l8-22 14 42 10-28 8 8h24" />
      <g className="a-float">
        <rect className="m-white" x="180" y="44" width="112" height="88" rx="16" />
        <path className="m-harm" d="M206 66c-6-10-22-4-16 7l16 14 16-14c6-11-10-17-16-7z" />
        <text x="254" y="82">J+30</text>
        <path className="line" d="M194 112l24-8 22 6 36-22M264 88h12v12" />
      </g>
    </>
  ),
  'sun-shield': (
    <>
      <Sky c="m-night" />
      <circle className="m-sun a-pulse" cx="40" cy="38" r="30" />
      <circle className="m-sea" cx="238" cy="196" r="104" />
      <path className="m-lime" d="M180 112q30-12 46 8t-14 28-32-36zM262 100q30 6 40 36-26 8-34-8z" />
      <g className="a-drift">
        {Array.from({ length: 24 }, (_, i) => (
          <circle key={i} className="m-white" cx={112 + (i % 8) * 20 + (i > 7 ? 10 : 0)} cy={44 + Math.floor(i / 8) * 14 + (i % 8) * 3} r="4" />
        ))}
      </g>
      <path className="ray dash a-flow" d="M70 52l70 14M66 66l60 40" />
      <path className="ray" d="M142 66l-8-34M126 106l-40 22" />
    </>
  ),
  'vertical-farms': (
    <>
      <Sky c="m-skysoft" />
      <Ground c="m-sand" />
      <rect className="m-white" x="100" y="12" width="120" height="138" rx="10" />
      {[0, 1, 2, 3].map((f) => (
        <g key={f}>
          <path className="line" d={`M100 ${46 + f * 34}h120`} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} className="m-lime a-sway" style={delay((i + f) * 0.2)} d={`M${118 + i * 21} ${45 + f * 34}c-14-6-10-20 0-14 10-6 14 8 0 14z`} />
          ))}
          <path className="ray thin" d={`M112 ${18 + f * 34}h96`} />
        </g>
      ))}
      <rect className="m-coral" x="18" y="86" width="46" height="62" />
      <rect className="m-grape" x="254" y="66" width="48" height="82" />
      <circle className="m-sun a-pulse" cx="274" cy="30" r="16" />
    </>
  ),
  'animal-language': (
    <>
      <Sky c="m-skysoft" />
      <Waves y={84} />
      <g className="a-float">
        <path className="m-whale" d="M40 128c0-30 34-44 70-40s52 24 70 22l26-20-6 28 10 22-32-10c-20 30-54 38-92 30s-46-18-46-32z" />
        <circle className="m-ink" cx="68" cy="122" r="4" />
        <path className="line" d="M44 140q26 8 46 0" />
      </g>
      {[0, 1, 2].map((i) => (
        <path key={i} className="line a-pulse" style={delay(i * 0.3)} d={`M${36 - i * 9} ${104 - i * 8}q-8 ${16 + i * 6} 0 ${32 + i * 12}`} />
      ))}
      <g className="a-float" style={delay(1)}>
        <rect className="m-white" x="136" y="18" width="150" height="46" rx="16" />
        <text x="211" y="47">« Par ici ! »</text>
        <path className="line dash a-flow" d="M136 46Q90 50 74 90" />
      </g>
    </>
  ),
  'planned-city': (
    <>
      <Sky c="m-grapesoft" />
      <Ground c="m-ink" y={146} />
      {[
        [18, 74, 'm-sun'],
        [68, 44, 'm-mint'],
        [128, 92, 'm-coral'],
        [212, 56, 'm-sky'],
        [266, 84, 'm-pink'],
      ].map(([x, y, c], k) => (
        <g key={String(x)}>
          <rect className={String(c)} x={x} y={y} width="40" height={146 - Number(y)} rx="4" />
          {[0, 1].map((i) => (
            <rect key={i} className="m-white a-pulse" style={delay(k * 0.3 + i * 0.5)} x={Number(x) + 8 + i * 15} y={Number(y) + 10} width="9" height="10" />
          ))}
        </g>
      ))}
      <path className="ray dash a-flow" d="M0 162h320" />
      <g className="a-float">
        <circle className="m-white" cx="186" cy="32" r="22" />
        <circle className="m-sea" cx="186" cy="32" r="9" />
        <path className="line dash a-flow" d="M168 44L88 60M204 44l28 16M186 54l-32 40" />
      </g>
      <rect className="m-mint a-drive" x="20" y="152" width="30" height="14" rx="6" />
    </>
  ),
  'slow-ageing': (
    <>
      <Sky c="m-sunsoft" />
      <path className="m-white" d="M116 24h88c0 40-30 48-30 66s30 26 30 66h-88c0-40 30-48 30-66s-30-26-30-66z" />
      <path className="m-sun" d="M128 46h64c-8 22-26 28-32 38-6-10-24-16-32-38zM126 150q34-38 68 0z" />
      <path className="line dash a-flow slow" d="M160 86v46" />
      <path className="line" d="M104 24h112M104 156h112" />
      <Person x={52} y={110} c="m-mint" s={1.3} />
      <Person x={266} y={110} c="m-grape" s={1.3} />
      <path className="line thin" d="M254 92q12-12 24 0" />
      <text x="52" y="52">40</text>
      <text x="266" y="52">90</text>
    </>
  ),
  'carbon-towers': (
    <>
      <Sky c="m-skysoft" />
      <Ground c="m-lime" />
      {[96, 196].map((x) => (
        <g key={x}>
          <path className="m-white" d={`M${x} 150l8-104h32l8 104z`} />
          <ellipse className="m-mint" cx={x + 24} cy="46" rx="22" ry="8" />
          <path className="line" d={`M${x + 8} 80h32M${x + 6} 108h36`} />
        </g>
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} className="a-suck" style={delay(i * 0.45)}>
          <circle className="m-smoke" cx={i % 2 ? 286 : 40} cy={30 + i * 12} r="11" />
        </g>
      ))}
      <path className="line dash a-flow" d="M120 152v26M220 152v26" />
    </>
  ),
  'artificial-womb': (
    <>
      <Sky c="m-pinksoft" />
      <rect className="m-white" x="66" y="136" width="188" height="30" rx="10" />
      <ellipse className="m-bag" cx="160" cy="84" rx="82" ry="58" />
      <g className="a-float">
        <path className="m-skin" d="M148 56c30-10 52 12 42 38-6 18-30 26-48 14-12-8-6-22 6-18 10 4 18 2 20-8-14 6-34-2-32-14 1-6 6-10 12-12z" />
        <path className="line thin" d="M150 68q4 4 8 0" />
      </g>
      <path className="line a-pulse" d="M190 94q40 4 54 42" />
      <path className="pulse-line a-flow" d="M84 151h26l7-9 9 18 8-13 6 4h96" />
      <circle className="m-mint a-pulse" cx="278" cy="40" r="12" />
    </>
  ),
  'month-forecast': (
    <>
      <Sky c="m-skysoft" />
      <rect className="m-white" x="64" y="22" width="192" height="140" rx="14" />
      <rect className="m-coral" x="64" y="22" width="192" height="30" rx="12" />
      <text className="light" x="160" y="43">30 jours</text>
      {Array.from({ length: 15 }, (_, i) => {
        const x = 90 + (i % 5) * 35
        const y = 76 + Math.floor(i / 5) * 32
        return i % 4 === 1 ? (
          <path key={i} className="m-sea a-fall" style={delay(i * 0.2)} d={`M${x} ${y - 10}c10 12 10 20 0 20s-10-8 0-20z`} />
        ) : (
          <circle key={i} className={i % 3 === 0 ? 'm-sun a-pulse' : 'm-sun'} cx={x} cy={y} r="10" />
        )
      })}
      <g className="a-drift">
        <path className="m-white" d="M14 74a15 15 0 0 1 27-9 18 18 0 0 1 30 8 12 12 0 0 1-4 24H22a12 12 0 0 1-8-23z" />
      </g>
    </>
  ),
  'touch-presence': (
    <>
      <Sky c="m-nightsoft" />
      <Person x={60} y={104} c="m-coral" s={1.6} />
      <g className="a-pulse">
        <Person x={260} y={104} c="m-grape" s={1.6} />
      </g>
      <rect className="m-ink" x="42" y="90" width="36" height="14" rx="6" />
      <rect className="m-ink" x="242" y="90" width="36" height="14" rx="6" />
      <path className="m-skin" d="M96 118h42a10 10 0 0 1 0 20H96zM224 118h-42a10 10 0 0 0 0 20h42z" />
      {[0, 1, 2].map((i) => (
        <circle key={i} className="ray a-ping" style={delay(i * 0.5)} cx="160" cy="128" r="22" />
      ))}
      <text className="light" x="160" y="40">1 200 km</text>
      <path className="ray dash a-flow" d="M90 56h140" />
    </>
  ),
  'ai-delegate': (
    <>
      <Sky c="m-sunsoft" />
      <Ground c="m-sand" />
      <Person x={46} y={108} c="m-sky" s={1.3} />
      <path className="line dash a-flow" d="M72 108h34" />
      <Robot x={136} y={108} c="m-grape" />
      <rect className="m-white" x="214" y="90" width="76" height="58" rx="6" />
      <path className="line" d="M232 90h40" />
      <g className="a-fall slow">
        <rect className="m-mint" x="234" y="44" width="36" height="42" rx="4" />
        <path className="line" d="M242 64l8 8 13-16" />
      </g>
      <path className="line a-float" d="M166 96q26-34 62-34" />
      <text x="136" y="34">?</text>
    </>
  ),
  'floating-towns': (
    <>
      <Sky c="m-skysoft" />
      <circle className="m-sun a-pulse" cx="276" cy="34" r="20" />
      <g className="a-float">
        <rect className="m-white" x="26" y="116" width="124" height="22" rx="11" />
        <path className="m-coral" d="M40 88l24-22 24 22z" />
        <rect className="m-sun" x="46" y="88" width="36" height="28" />
        <rect className="m-grape" x="96" y="72" width="34" height="44" />
        <circle className="m-lime" cx="140" cy="104" r="13" />
      </g>
      <g className="a-float" style={delay(1)}>
        <rect className="m-white" x="178" y="124" width="112" height="20" rx="10" />
        <path className="m-mint" d="M194 100l22-20 22 20z" />
        <rect className="m-pink" x="200" y="100" width="32" height="24" />
        <rect className="m-tangerine" x="246" y="88" width="28" height="36" />
      </g>
      <path className="line" d="M150 130l28 4" />
      <Waves y={142} />
    </>
  ),
  'resource-ai': (
    <>
      <Sky c="m-night" />
      <circle className="m-sea" cx="160" cy="90" r="54" />
      <path className="m-lime" d="M124 62q30-20 46 0t-12 30-34-30zM170 108q26-10 38 8-18 26-34 18z" />
      <ellipse className="ray dash a-flow" cx="160" cy="90" rx="104" ry="34" />
      {[
        [38, 40, 'm-sky', '💧'],
        [282, 40, 'm-sun', '⚡'],
        [42, 146, 'm-lime', '🌾'],
        [278, 146, 'm-coral', '✚'],
      ].map(([x, y, c, t], i) => (
        <g key={String(t)}>
          <path className="ray dash a-flow" d={`M160 90L${x} ${y}`} />
          <g className="a-float" style={delay(i * 0.5)}>
            <circle className={String(c)} cx={x} cy={y} r="22" />
            <text x={x} y={Number(y) + 7}>{t}</text>
          </g>
        </g>
      ))}
    </>
  ),
}

export const hasScene = (id: string) => id in SCENES

export function Scene({ id }: { id: string }) {
  return (
    <svg className="scene" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {SCENES[id]}
    </svg>
  )
}
