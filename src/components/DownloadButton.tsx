import { Download } from "lucide-react";
import { config, links } from "../config";
import { formatDate, formatSize, type ReleaseState } from "../useRelease";

type Props = { release: ReleaseState; size?: "lg" | "sm"; tone?: "dark" | "light" };

export function DownloadButton({ release, size = "lg", tone = "dark" }: Props) {
  const off = release.status === "missing";
  const cls = `btn btn-${size} btn-${tone}`;

  if (off) {
    return (
      <span className={`${cls} btn-off`} aria-disabled="true">
        <Download size={size === "lg" ? 20 : 16} /> APK 준비 중
      </span>
    );
  }
  return (
    <a className={cls} href={links.apk}>
      <Download size={size === "lg" ? 20 : 16} /> APK 내려받기
    </a>
  );
}

export function ReleaseMeta({ release }: { release: ReleaseState }) {
  switch (release.status) {
    case "loading":
      return <p className="release-meta">버전 {config.releaseTag}</p>;
    case "ready":
      return (
        <p className="release-meta">
          버전 {config.releaseTag} · {formatSize(release.size)} · {formatDate(release.date)} 출시
        </p>
      );
    case "missing":
      return (
        <p className="release-meta">
          {config.releaseTag} 릴리스에 {config.apkFileName} 파일이 아직 없습니다. 올리면 버튼이 켜집니다.
        </p>
      );
    case "unknown":
      return (
        <p className="release-meta">
          버전 {config.releaseTag} · <a href={links.release}>릴리스 페이지</a>
        </p>
      );
  }
}
