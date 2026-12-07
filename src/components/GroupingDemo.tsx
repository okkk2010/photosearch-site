import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Cpu, Users, UsersRound } from "lucide-react";
import { Photo, type PhotoDef } from "./Photo";
import { PhoneFrame } from "./PhoneFrame";
import { useLoop } from "./useLoop";

// 무대 좌표(px). 무대 전체를 화면 너비에 맞춰 축소합니다.
const STAGE_W = 640;
const STAGE_H = 540;
const RIGHT = 380; // 오른쪽 휴대폰의 x
const TOP = 84; // 화면 안 내용이 시작하는 y (상태 표시줄 + 제목)
const TILE = 72;
const THUMB = 52;
const GROUP_H = 96;

type Group = { name: string; avatar: ReactNode };
const GROUPS: Group[] = [
  { name: "엄마", avatar: <Photo scene="person" people={["mom"]} /> },
  { name: "지민", avatar: <Photo scene="sea" people={["jimin"]} /> },
  { name: "두 사람", avatar: <Users size={14} /> },
  { name: "단체", avatar: <UsersRound size={14} /> },
];

// 갤러리 순서대로. g = 들어갈 그룹, s = 그룹 안 자리
const TILES: (PhotoDef & { g: number; s: number })[] = [
  { scene: "sea", people: ["mom"], g: 0, s: 0 },
  { scene: "dog", people: ["mom", "jimin"], g: 2, s: 0 },
  { scene: "city", people: ["mom", "jimin", "dad"], g: 3, s: 0 },
  { scene: "snow", people: ["jimin"], g: 1, s: 0 },
  { scene: "flower", people: ["mom"], g: 0, s: 1 },
  { scene: "sunset", people: ["dad", "mom", "jimin"], g: 3, s: 1 },
  { scene: "beach", people: ["jimin"], g: 1, s: 1 },
  { scene: "mountain", people: ["jimin", "mom"], g: 2, s: 1 },
  { scene: "cat", people: ["mom"], g: 0, s: 2 },
  { scene: "mountain", people: ["mom", "dad", "jimin"], g: 3, s: 2 },
  { scene: "city", people: ["jimin"], g: 1, s: 2 },
  { scene: "sea", people: ["mom", "jimin"], g: 2, s: 2 },
];

const gridPos = (i: number) => ({ x: 18 + (i % 3) * 76, y: TOP + Math.floor(i / 3) * 76 });
const groupPos = (g: number, s: number) => ({ x: RIGHT + 24 + s * 58, y: TOP + g * GROUP_H + 32 });

const STEPS = [
  ["gallery", 1800],
  ["move", 2300],
  ["grouped", 2800],
  ["out", 500],
  ["reset", 60],
] as const;

type Step = (typeof STEPS)[number][0];

function tileStyle(step: Step, i: number): CSSProperties {
  const t = TILES[i];
  const atGroup = step === "move" || step === "grouped" || step === "out";
  const p = atGroup ? groupPos(t.g, t.s) : gridPos(i);
  const scale = atGroup ? THUMB / TILE : 1;
  let transition = "none";
  if (step === "move") transition = `transform 1s cubic-bezier(.65,0,.35,1) ${i * 90}ms`;
  if (step === "out") transition = "opacity .45s";
  if (step === "gallery") transition = "opacity .5s";
  return {
    transform: `translate(${p.x}px, ${p.y}px) scale(${scale})`,
    opacity: step === "out" || step === "reset" ? 0 : 1,
    transition,
  };
}

export function GroupingDemo() {
  const { step } = useLoop(STEPS, "grouped");
  const sorted = step === "move" || step === "grouped";

  return (
    <ScaledStage>
      <div className="stage" role="img" aria-label="일반 갤러리에 섞여 있던 사진이 index 앱에서 엄마, 지민, 두 사람, 단체로 묶이는 모습">
        <PhoneFrame title="갤러리" className="stage-phone" />
        <PhoneFrame title={<>인물</>} className="stage-phone stage-phone-right" />

        {/* 왼쪽 갤러리의 빈 자리 */}
        {TILES.map((_, i) => {
          const p = gridPos(i);
          return <span key={`slot${i}`} className="stage-slot" style={{ transform: `translate(${p.x}px, ${p.y}px)` }} />;
        })}

        {/* 가운데: 휴대폰 안에서 분석 */}
        <div className={`stage-mid${step === "move" ? " active" : ""}`}>
          <span className="stage-mid-icon"><Cpu size={22} /></span>
          <span>휴대폰 안에서<br />분석</span>
          <span className="stage-flow" />
        </div>

        {/* 오른쪽: 그룹 이름 */}
        {GROUPS.map((g, gi) => (
          <div
            key={g.name}
            className={`stage-group${sorted ? " on" : ""}`}
            style={{ transform: `translate(${RIGHT + 24}px, ${TOP + gi * GROUP_H}px)`, transitionDelay: sorted ? `${500 + gi * 150}ms` : "0ms" }}
          >
            <span className="stage-avatar">{g.avatar}</span>
            <strong>{g.name}</strong>
            <span className="stage-count">3장</span>
          </div>
        ))}
        <p className={`stage-wait${sorted ? "" : " on"}`} style={{ transform: `translate(${RIGHT}px, 250px)` }}>
          사진을 분석하면
          <br />
          여기에 묶여서 나타납니다
        </p>

        {/* 움직이는 사진 */}
        {TILES.map((t, i) => (
          <span key={i} className="stage-tile" style={tileStyle(step, i)}>
            <Photo scene={t.scene} people={t.people} />
          </span>
        ))}
      </div>
    </ScaledStage>
  );
}

// 무대를 부모 너비에 맞춰 축소합니다. (휴대폰 화면에서도 두 대가 나란히 보이도록)
function ScaledStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / STAGE_W)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="stage-wrap" style={{ height: STAGE_H * scale }}>
      <div style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})`, transformOrigin: "top left", margin: "0 auto" }}>
        {children}
      </div>
    </div>
  );
}
