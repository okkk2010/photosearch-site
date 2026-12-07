import { PlayCircle } from "lucide-react";
import { config } from "../config";

function youtubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/)([\w-]{11})/);
  return m ? m[1] : /^[\w-]{11}$/.test(url) ? url : null;
}

// 영상이 없으면 배포된 사이트에서는 섹션을 숨기고, 개발 중(npm run dev)에는 빈 틀을 보여 줍니다.
export function VideoSection() {
  const v = config.video;
  if (v.type === "none" && !import.meta.env.DEV) return null;

  const portrait = v.type !== "none" && v.aspect === "9:16";
  let body: JSX.Element;

  if (v.type === "youtube" && youtubeId(v.src)) {
    body = (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${youtubeId(v.src)}?rel=0`}
        title={`${config.appName} 소개 영상`}
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  } else if (v.type === "file") {
    body = <video src={`${import.meta.env.BASE_URL}${v.src}`} controls playsInline preload="metadata" />;
  } else {
    body = (
      <div className="video-empty">
        <PlayCircle size={48} strokeWidth={1.5} />
        <p>src/config.ts의 video에 영상을 넣으면 여기에 보입니다.</p>
        <p className="video-empty-note">이 안내는 개발 화면에서만 보이고, 배포된 사이트에서는 영상이 없으면 이 영역을 숨깁니다.</p>
      </div>
    );
  }

  return (
    <section className="section" id="video">
      <div className="container">
        <h2 className="section-title">직접 보면 더 빠릅니다</h2>
        <p className="section-lede">검색어를 입력하고 사진을 찾기까지, 실제 앱 화면입니다.</p>
        <div className={`video${portrait ? " portrait" : ""}`}>{body}</div>
      </div>
    </section>
  );
}
