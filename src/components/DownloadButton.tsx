import { Download } from "lucide-react";
import { links } from "../config";
import { formatDate, formatSize, type ReleaseState } from "../useRelease";

type Props = { release: ReleaseState; size?: "lg" | "sm"; tone?: "dark" | "light" };

export function DownloadButton({ release, size = "lg", tone = "dark" }: Props) {
  const cls = `btn btn-${size} btn-${tone}`;
  const icon = <Download size={size === "lg" ? 20 : 16} />;

  if (release.status === "missing") {
    return (
      <span className={`${cls} btn-off`} aria-disabled="true">
        {icon} APK 준비 중
      </span>
    );
  }
  // 확인 전이거나 확인에 실패하면 최신 릴리스 페이지로 보냅니다.
  const href = release.status === "ready" ? release.apkUrl : links.latestRelease;
  return (
    <a className={cls} href={href}>
      {icon} APK 내려받기
    </a>
  );
}

export function ReleaseMeta({ release }: { release: ReleaseState }) {
  switch (release.status) {
    case "loading":
      return <p className="release-meta">최신 버전을 확인하는 중입니다.</p>;
    case "ready":
      return (
        <p className="release-meta">
          최신 버전 {release.tag} · {formatSize(release.size)} · {formatDate(release.date)} 출시
        </p>
      );
    case "missing":
      return <p className="release-meta">아직 내려받을 수 있는 버전이 없습니다. 릴리스에 APK를 올리면 버튼이 켜집니다.</p>;
    case "unknown":
      return (
        <p className="release-meta">
          <a href={links.latestRelease}>최신 릴리스 페이지</a>에서 APK를 내려받을 수 있습니다.
        </p>
      );
  }
}
