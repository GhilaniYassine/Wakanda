// Flat decorative drawings on a 200 x 200 box. No logos, brands or real faces.
// Classes: "paper" is the second fill, "line" draws without fill, "solid" is ink.
const ART: Record<string, React.ReactNode> = {
  generic: (
    <>
      <circle cx="100" cy="100" r="62" />
      <circle cx="100" cy="100" r="26" className="paper" />
      <path d="M100 12v26M100 162v26M12 100h26M162 100h26" />
    </>
  ),
  network: (
    <>
      <path className="line" d="M45 55L155 45L110 150ZM45 55L50 150L110 150M155 45L170 125L110 150" />
      <circle cx="45" cy="55" r="24" />
      <circle cx="155" cy="45" r="20" className="paper" />
      <circle cx="110" cy="150" r="30" />
      <circle cx="50" cy="150" r="14" className="paper" />
      <circle cx="170" cy="125" r="16" />
    </>
  ),
  phone: (
    <>
      <rect x="55" y="12" width="90" height="176" rx="18" />
      <rect x="67" y="34" width="66" height="122" rx="6" className="paper" />
      <path d="M88 23h24" />
      <circle cx="100" cy="172" r="7" className="solid" />
    </>
  ),
  coin: (
    <>
      <circle cx="100" cy="100" r="82" className="paper" />
      <circle cx="100" cy="100" r="60" />
      <path className="line" d="M82 65v70M82 65h28a17 17 0 010 35H82h32a17 17 0 010 35H82M94 50v15M94 135v15" />
    </>
  ),
  id: (
    <>
      <rect x="16" y="44" width="168" height="112" rx="14" />
      <circle cx="62" cy="86" r="18" className="paper" />
      <path className="paper" d="M34 138c4-34 52-34 56 0z" />
      <path d="M108 76h56M108 100h56M108 124h34" />
    </>
  ),
  cell: (
    <>
      <rect x="18" y="52" width="164" height="96" rx="48" />
      <path className="line" d="M52 100c14-28 28 28 44 0s30 28 44 0" />
      <circle cx="152" cy="82" r="8" className="paper" />
      <circle cx="60" cy="128" r="6" className="paper" />
      <path d="M40 40l12 18M160 160l-12-18M100 24v24" />
    </>
  ),
  voice: (
    <>
      <rect x="72" y="22" width="56" height="102" rx="28" />
      <path className="line" d="M48 96a52 52 0 00104 0M100 148v28M70 178h60" />
      <path d="M86 52h28M86 72h28M86 92h28" />
    </>
  ),
  dna: (
    <>
      <path className="line" d="M62 14c0 55 76 50 76 86s-76 31-76 86M138 14c0 55-76 50-76 86s76 31 76 86" />
      <path d="M70 40h60M82 72h36M82 128h36M70 160h60" />
    </>
  ),
  burger: (
    <>
      <path className="paper" d="M28 86c0-70 144-70 144 0z" />
      <rect x="22" y="98" width="156" height="28" rx="14" />
      <path className="paper" d="M30 140h140v8c0 36-140 36-140 0z" />
      <path d="M70 55h2M102 45h2M132 60h2" />
    </>
  ),
  faces: (
    <>
      <rect x="20" y="30" width="110" height="130" rx="12" />
      <rect x="70" y="50" width="110" height="130" rx="12" className="paper" />
      <path d="M104 96h2M146 96h2" />
      <path className="line" d="M104 132q22 20 44 0" />
    </>
  ),
  rocket: (
    <>
      <path d="M100 12c40 36 40 96 24 134H76C60 108 60 48 100 12z" />
      <circle cx="100" cy="74" r="17" className="paper" />
      <path className="paper" d="M76 110l-30 46 32-8zM124 110l30 46-32-8z" />
      <path className="line" d="M86 162v18M100 162v28M114 162v18" />
    </>
  ),
  board: (
    <>
      <rect x="20" y="20" width="160" height="160" rx="10" />
      <path d="M60 22v156M100 22v156M140 22v156M22 60h156M22 100h156M22 140h156" />
      <circle cx="60" cy="60" r="16" className="solid" />
      <circle cx="100" cy="100" r="16" className="paper" />
      <circle cx="140" cy="100" r="16" className="solid" />
      <circle cx="100" cy="140" r="16" className="paper" />
    </>
  ),
  words: (
    <>
      <path d="M22 34h120v80H70l-30 26v-26H22z" />
      <path className="paper" d="M92 92h88v62h-18v22l-24-22H92z" />
      <path d="M42 60h76M42 86h40M108 112h54M108 134h36" />
    </>
  ),
  car: (
    <>
      <path d="M22 132v-28l22-6 22-38h66l28 38 20 8v26z" />
      <path className="paper" d="M74 72h22v28H56zM108 72h20l20 28h-40z" />
      <circle cx="62" cy="136" r="20" className="solid" />
      <circle cx="142" cy="136" r="20" className="solid" />
      <path className="line" d="M82 36a26 26 0 0136 0M66 20a48 48 0 0168 0" />
    </>
  ),
  qubit: (
    <>
      <circle cx="100" cy="100" r="76" />
      <ellipse className="line" cx="100" cy="100" rx="76" ry="26" />
      <path d="M100 100l40-48" />
      <circle cx="140" cy="52" r="14" className="paper" />
      <circle cx="100" cy="100" r="9" className="solid" />
    </>
  ),
  shot: (
    <g transform="rotate(45 100 100)">
      <rect x="78" y="48" width="44" height="100" rx="8" />
      <path d="M100 148v42M100 48V20M80 18h40M66 48h68M122 76h-18M122 100h-18M122 124h-18" />
    </g>
  ),
  protein: (
    <>
      <path className="line" d="M30 150C10 90 80 120 70 70S110 10 130 55s-60 55-20 90 80-5 60-55" />
      <circle cx="30" cy="150" r="17" />
      <circle cx="70" cy="70" r="15" className="paper" />
      <circle cx="130" cy="55" r="19" />
      <circle cx="110" cy="145" r="15" className="paper" />
      <circle cx="170" cy="90" r="17" />
    </>
  ),
  atom: (
    <>
      <ellipse className="line" cx="100" cy="100" rx="86" ry="32" />
      <ellipse className="line" cx="100" cy="100" rx="86" ry="32" transform="rotate(60 100 100)" />
      <ellipse className="line" cx="100" cy="100" rx="86" ry="32" transform="rotate(120 100 100)" />
      <circle cx="100" cy="100" r="22" className="paper" />
    </>
  ),
  blood: (
    <>
      <path d="M100 16c34 46 60 80 60 108a60 60 0 01-120 0c0-28 26-62 60-108z" />
      <path className="paper" d="M88 96h24v18h18v24h-18v18H88v-18H70v-24h18z" />
    </>
  ),
  pill: (
    <>
      <g transform="rotate(-40 100 100)">
        <rect x="22" y="68" width="156" height="64" rx="32" />
        <path className="paper" d="M100 68h46a32 32 0 010 64h-46z" />
      </g>
      <circle cx="48" cy="46" r="14" className="paper" />
      <circle cx="156" cy="160" r="18" />
    </>
  ),
  brain: (
    <>
      <path d="M100 40c-20-26-60-10-52 18-30 6-32 48-6 56-12 32 30 56 58 32 28 24 70 0 58-32 26-8 24-50-6-56 8-28-32-44-52-18z" />
      <path className="line" d="M100 40v106M68 80q16-6 24 8M132 80q-16-6-24 8M66 118q18 8 28-6" />
      <rect x="88" y="150" width="24" height="24" rx="5" className="paper" />
      <path d="M100 174v18" />
    </>
  ),
  kidney: (
    <>
      <path d="M118 22c42 0 62 36 62 78s-24 78-62 78c-34 0-44-26-30-46 10-16 10-46 0-62-14-22-4-48 30-48z" />
      <path className="line" d="M90 92c-30 0-48 20-52 92M92 112c-18 4-26 20-28 72" />
      <circle cx="136" cy="70" r="14" className="paper" />
    </>
  ),
  moon: (
    <>
      <circle cx="94" cy="108" r="68" className="paper" />
      <circle cx="72" cy="88" r="14" />
      <circle cx="112" cy="128" r="21" />
      <circle cx="116" cy="76" r="8" />
      <path className="line" d="M14 150C40 40 130 0 184 44" />
      <circle cx="184" cy="44" r="12" className="solid" />
    </>
  ),
}

export const ARTWORK_KEYS = Object.keys(ART)

export function Artwork({ art }: { art: string }) {
  const key = Object.hasOwn(ART, art) ? art : 'generic'
  return (
    <svg className="art" data-art={key} viewBox="0 0 200 200" aria-hidden="true">
      {ART[key]}
    </svg>
  )
}
