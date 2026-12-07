import { useEffect, useState } from "react";
import { Clock, ImageIcon, Search } from "lucide-react";
import { Photo, type PhotoDef } from "./Photo";
import { PhoneFrame } from "./PhoneFrame";
import { usePrefersReducedMotion } from "./useLoop";

function Results({ photos, k }: { photos: PhotoDef[]; k: string }) {
  return (
    <div className="demo-grid" key={k}>
      {photos.map((p, i) => (
        <span key={i} className="demo-tile pop" style={{ animationDelay: `${i * 90}ms` }}>
          <Photo {...p} />
        </span>
      ))}
    </div>
  );
}

function Skeleton({ n = 6 }: { n?: number }) {
  return (
    <div className="demo-grid">
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className="demo-tile skeleton" />
      ))}
    </div>
  );
}

/* ---------------- 단어로 검색 ---------------- */

// 검색어는 날짜·장소·인물·내용 단어를 이어 붙인 형태입니다. 한 단어씩 입력합니다.
const QUERIES: { words: string[]; hits: PhotoDef[] }[] = [
  {
    words: ["2026", "여름", "바다"],
    hits: [
      { scene: "sea" },
      { scene: "beach", people: ["jimin"] },
      { scene: "sunset" },
      { scene: "sea", people: ["mom"] },
      { scene: "beach" },
      { scene: "sea", people: ["mom", "jimin"] },
    ],
  },
  {
    words: ["2024", "일본", "지민"],
    hits: [
      { scene: "snow", people: ["jimin"] },
      { scene: "city", people: ["jimin"] },
      { scene: "beach", people: ["jimin"] },
      { scene: "city", people: ["mom", "jimin", "dad"] },
    ],
  },
  {
    words: ["엄마", "지민", "산"],
    hits: [
      { scene: "mountain", people: ["jimin", "mom"] },
      { scene: "mountain", people: ["mom", "dad", "jimin"] },
      { scene: "snow", people: ["jimin"] },
    ],
  },
];

type TextPhase = "typing" | "searching" | "results" | "erasing";

export function TextSearchDemo() {
  const reduced = usePrefersReducedMotion();
  const [qi, setQi] = useState(0);
  const q = QUERIES[qi];
  // len = 입력된 단어 수
  const [len, setLen] = useState(reduced ? QUERIES[0].words.length : 0);
  const [phase, setPhase] = useState<TextPhase>(reduced ? "results" : "typing");

  useEffect(() => {
    if (reduced) return;
    const next = (fn: () => void, ms: number) => {
      const t = window.setTimeout(fn, ms);
      return () => window.clearTimeout(t);
    };
    switch (phase) {
      case "typing":
        return len < q.words.length ? next(() => setLen(len + 1), len === 0 ? 800 : 650) : next(() => setPhase("searching"), 500);
      case "searching":
        return next(() => setPhase("results"), 800);
      case "results":
        return next(() => setPhase("erasing"), 3000);
      case "erasing":
        return len > 0
          ? next(() => setLen(len - 1), 160)
          : next(() => {
              setQi((qi + 1) % QUERIES.length);
              setPhase("typing");
            }, 0);
    }
  }, [len, phase, q.words.length, qi, reduced]);

  return (
    <PhoneFrame title="검색">
      <div className="demo-search">
        <Search size={16} strokeWidth={2.5} />
        <span className="demo-query">
          {q.words.slice(0, len).map((w, i) => (
            <span key={`${qi}-${i}`} className="demo-word">
              {w}
            </span>
          ))}
          {!reduced && (phase === "typing" || phase === "erasing") && <i className="caret" />}
        </span>
      </div>

      {phase === "searching" && (
        <>
          <p className="demo-caption">사진에서 찾는 중</p>
          <Skeleton />
        </>
      )}
      {phase === "results" && (
        <>
          <p className="demo-caption demo-caption-strong">사진 {q.hits.length}장</p>
          <Results photos={q.hits} k={`q${qi}`} />
        </>
      )}
      {(phase === "typing" || phase === "erasing") && (
        <div className="demo-recent">
          <p className="demo-caption">최근 검색</p>
          {["2025 제주 가족", "지민 생일", "엄마 꽃"].map((t) => (
            <p key={t} className="demo-recent-row">
              <Clock size={14} /> {t}
            </p>
          ))}
        </div>
      )}
    </PhoneFrame>
  );
}

/* ---------------- 사진으로 검색 ---------------- */

const GALLERY: PhotoDef[] = [
  { scene: "sea" },
  { scene: "flower", people: ["mom"] },
  { scene: "city" },
  { scene: "dog" },
  { scene: "snow" },
  { scene: "dog", people: ["mom", "jimin"] },
  { scene: "food" },
  { scene: "sunset", people: ["dad", "mom", "jimin"] },
  { scene: "cat" },
];

const PICKS: { index: number; hits: PhotoDef[] }[] = [
  {
    index: 0,
    hits: [{ scene: "beach" }, { scene: "sunset" }, { scene: "sea", people: ["mom"] }, { scene: "beach", people: ["jimin"] }, { scene: "sea", people: ["mom", "jimin"] }],
  },
  {
    index: 4,
    hits: [{ scene: "mountain" }, { scene: "snow", people: ["jimin"] }, { scene: "mountain", people: ["mom", "dad", "jimin"] }],
  },
  {
    index: 2,
    hits: [{ scene: "city", people: ["jimin"] }, { scene: "city", people: ["mom", "jimin", "dad"] }, { scene: "sunset" }],
  },
];

type ImagePhase = "gallery" | "searching" | "results";
const IMAGE_STEPS: [ImagePhase, number][] = [
  ["gallery", 1900],
  ["searching", 800],
  ["results", 3000],
];

export function ImageSearchDemo() {
  const reduced = usePrefersReducedMotion();
  const [pi, setPi] = useState(0);
  const [si, setSi] = useState(reduced ? 2 : 0);
  const phase = IMAGE_STEPS[si][0];
  const pick = PICKS[pi];

  useEffect(() => {
    if (reduced) return;
    const t = window.setTimeout(() => {
      if (si === IMAGE_STEPS.length - 1) {
        setSi(0);
        setPi((pi + 1) % PICKS.length);
      } else setSi(si + 1);
    }, IMAGE_STEPS[si][1]);
    return () => window.clearTimeout(t);
  }, [si, pi, reduced]);

  if (phase === "gallery") {
    return (
      <PhoneFrame title="사진 고르기">
        <p className="demo-caption">비슷한 사진을 찾을 사진을 고르세요</p>
        <div className="demo-grid" key={`g${pi}`}>
          {GALLERY.map((p, i) => (
            <span key={i} className={`demo-tile${i === pick.index ? " tap" : ""}`}>
              <Photo {...p} />
            </span>
          ))}
        </div>
      </PhoneFrame>
    );
  }

  return (
    <PhoneFrame title="비슷한 사진">
      <div className="demo-source fade-in" key={`s${pi}`}>
        <span className="demo-source-img">
          <Photo {...GALLERY[pick.index]} />
        </span>
        <div>
          <strong>고른 사진</strong>
          <span>
            <ImageIcon size={13} /> 이 사진과 비슷한 사진
          </span>
        </div>
      </div>
      {phase === "searching" ? (
        <>
          <p className="demo-caption">비슷한 사진을 찾는 중</p>
          <Skeleton n={3} />
        </>
      ) : (
        <>
          <p className="demo-caption demo-caption-strong">사진 {pick.hits.length}장</p>
          <Results photos={pick.hits} k={`p${pi}`} />
        </>
      )}
    </PhoneFrame>
  );
}
