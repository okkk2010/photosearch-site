// 실제 사진 대신 쓰는 작은 일러스트. 장면마다 색과 모양이 다릅니다.
export type Scene = "sea" | "sunset" | "dog" | "snow" | "mountain" | "city" | "person" | "family" | "food" | "flower" | "cat" | "beach";

const BG: Record<Scene, [string, string]> = {
  sea: ["#9fd3f5", "#3d8fd6"],
  beach: ["#bfe4fb", "#f3d9a4"],
  sunset: ["#ffb487", "#c2507a"],
  dog: ["#d8ecc4", "#8cc07a"],
  cat: ["#f4e1cf", "#d9b493"],
  snow: ["#e8eef8", "#b7c6de"],
  mountain: ["#cfe2f6", "#7a9cc8"],
  city: ["#2d3d6b", "#141f3e"],
  person: ["#fde3d0", "#f2b8a0"],
  family: ["#e5dcfb", "#b6a6ee"],
  food: ["#fff1d6", "#f5c27a"],
  flower: ["#fbe0ea", "#ef9ab8"],
};

export type Who = "mom" | "jimin" | "dad";
export type PhotoDef = { scene: Scene; people?: Who[] };

// 인물 사진일 때 배경으로 그대로 써도 되는 장면. 나머지는 바탕색만 씁니다.
const BACKDROP: Partial<Record<Scene, true>> = { sea: true, sunset: true, mountain: true, city: true };

export function Photo({ scene, people }: PhotoDef) {
  const [a, b] = BG[scene];
  const id = `g-${scene}`;
  const hasPeople = !!people?.length;
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${id})`} />
      {hasPeople ? BACKDROP[scene] && SHAPES[scene] : SHAPES[scene]}
      {hasPeople && <People who={people!} />}
    </svg>
  );
}

const LOOK: Record<Who, { skin: string; hair: string; shirt: string; size: number; longHair?: boolean }> = {
  mom: { skin: "#f0c3a0", hair: "#4a2a1c", shirt: "#e7684f", size: 1, longHair: true },
  jimin: { skin: "#f3cfb2", hair: "#1f1a17", shirt: "#3360d8", size: 0.86 },
  dad: { skin: "#e2b08c", hair: "#2b2b2b", shirt: "#2f7a5a", size: 1.08 },
};

function People({ who }: { who: Who[] }) {
  const n = who.length;
  const xs = n === 1 ? [50] : n === 2 ? [34, 66] : [22, 50, 78];
  const k = n === 1 ? 1.25 : n === 2 ? 1 : 0.82;
  return (
    <>
      {who.map((w, i) => {
        const l = LOOK[w];
        const s = l.size * k;
        const cx = xs[i];
        const top = 100 - 30 * s; // 어깨 높이
        const headY = top - 12 * s;
        const r = 10 * s;
        return (
          <g key={i}>
            {l.longHair && <ellipse cx={cx} cy={headY + 5 * s} rx={12.5 * s} ry={15 * s} fill={l.hair} />}
            <path d={`M${cx - 17 * s} 101 Q${cx - 16 * s} ${top} ${cx} ${top - 2 * s} Q${cx + 16 * s} ${top} ${cx + 17 * s} 101Z`} fill={l.shirt} />
            <circle cx={cx} cy={headY} r={r} fill={l.skin} />
            {!l.longHair && <path d={`M${cx - r} ${headY - 1} A${r} ${r} 0 0 1 ${cx + r} ${headY - 1} Q${cx} ${headY - r * 0.45} ${cx - r} ${headY - 1}Z`} fill={l.hair} />}
            {l.longHair && <path d={`M${cx - r} ${headY} A${r} ${r} 0 0 1 ${cx + r} ${headY} Q${cx + r * 0.2} ${headY - r * 0.5} ${cx - r} ${headY}Z`} fill={l.hair} />}
          </g>
        );
      })}
    </>
  );
}

const SHAPES: Record<Scene, JSX.Element> = {
  sea: (
    <>
      <circle cx="72" cy="28" r="11" fill="#fff6c9" />
      <path d="M0 62 Q12 56 25 62 T50 62 T75 62 T100 62 V100 H0Z" fill="#2a74bd" />
      <path d="M0 74 Q12 68 25 74 T50 74 T75 74 T100 74 V100 H0Z" fill="#1d5c9e" />
    </>
  ),
  beach: (
    <>
      <path d="M0 48 H100 V62 H0Z" fill="#4aa3dc" />
      <path d="M0 60 Q50 52 100 62 V100 H0Z" fill="#f1d396" />
      <path d="M26 82 L30 52" stroke="#7a5a35" strokeWidth="3" />
      <path d="M12 54 Q30 40 48 54Z" fill="#e7684f" />
    </>
  ),
  sunset: (
    <>
      <circle cx="50" cy="62" r="18" fill="#ffe08a" />
      <path d="M0 66 H100 V100 H0Z" fill="#6e2f63" />
      <path d="M10 76 H40 M55 84 H90" stroke="#ff9f7a" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  dog: (
    <>
      <ellipse cx="50" cy="60" rx="22" ry="20" fill="#c98b52" />
      <ellipse cx="31" cy="50" rx="7" ry="14" fill="#8f5a2c" transform="rotate(20 31 50)" />
      <ellipse cx="69" cy="50" rx="7" ry="14" fill="#8f5a2c" transform="rotate(-20 69 50)" />
      <circle cx="43" cy="56" r="2.5" fill="#2b1a0e" />
      <circle cx="57" cy="56" r="2.5" fill="#2b1a0e" />
      <ellipse cx="50" cy="66" rx="4" ry="3" fill="#2b1a0e" />
    </>
  ),
  cat: (
    <>
      <path d="M32 46 L36 28 L46 40Z M68 46 L64 28 L54 40Z" fill="#6c6c78" />
      <circle cx="50" cy="56" r="20" fill="#7d7d8a" />
      <circle cx="43" cy="54" r="2.5" fill="#f4e27a" />
      <circle cx="57" cy="54" r="2.5" fill="#f4e27a" />
      <path d="M47 62 L50 64 L53 62" stroke="#3a3a44" strokeWidth="1.5" fill="none" />
    </>
  ),
  snow: (
    <>
      <path d="M0 74 Q30 64 60 72 T100 70 V100 H0Z" fill="#ffffff" />
      <circle cx="50" cy="64" r="9" fill="#fff" />
      <circle cx="50" cy="50" r="6.5" fill="#fff" />
      {[12, 28, 70, 86, 20, 78, 40, 62].map((x, i) => (
        <circle key={i} cx={x} cy={14 + ((i * 17) % 40)} r="1.8" fill="#fff" />
      ))}
    </>
  ),
  mountain: (
    <>
      <path d="M0 80 L30 38 L52 66 L70 44 L100 80 V100 H0Z" fill="#456a9c" />
      <path d="M30 38 L38 49 L22 49Z" fill="#fff" />
      <path d="M0 88 H100 V100 H0Z" fill="#3a8f6a" />
    </>
  ),
  city: (
    <>
      <circle cx="78" cy="20" r="6" fill="#ffe8a8" />
      <path d="M6 100 V52 H22 V100 M26 100 V38 H42 V100 M46 100 V60 H60 V100 M64 100 V44 H80 V100 M84 100 V64 H96 V100" fill="#4b5f9a" />
      {[[10, 60], [16, 72], [30, 46], [36, 58], [30, 70], [68, 52], [74, 66], [50, 68]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="3" height="4" fill="#ffd36e" />
      ))}
    </>
  ),
  person: (
    <>
      <circle cx="50" cy="42" r="13" fill="#7b4a33" />
      <path d="M24 100 Q26 66 50 64 Q74 66 76 100Z" fill="#3360d8" />
    </>
  ),
  family: (
    <>
      <circle cx="34" cy="46" r="10" fill="#6b3f2c" />
      <path d="M16 100 Q18 70 34 68 Q50 70 52 100Z" fill="#e7684f" />
      <circle cx="66" cy="50" r="9" fill="#8a5a3c" />
      <path d="M50 100 Q52 74 66 72 Q80 74 82 100Z" fill="#3360d8" />
    </>
  ),
  food: (
    <>
      <ellipse cx="50" cy="62" rx="32" ry="10" fill="#fff" />
      <path d="M20 60 Q50 92 80 60Z" fill="#fff" />
      <circle cx="40" cy="56" r="7" fill="#e7684f" />
      <circle cx="56" cy="54" r="6" fill="#5aa469" />
      <circle cx="62" cy="60" r="5" fill="#f2c94c" />
    </>
  ),
  flower: (
    <>
      <path d="M50 58 V96" stroke="#4f8f5a" strokeWidth="3" />
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="50" cy="38" rx="7" ry="12" fill="#fff" transform={`rotate(${r} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="6" fill="#f2c94c" />
    </>
  ),
};
