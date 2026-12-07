import { useEffect, useState } from "react";
import { links } from "./config";

export type ReleaseState =
  | { status: "loading" }
  | { status: "ready"; tag: string; apkUrl: string; size: number; date: string }
  | { status: "missing" } // 릴리스가 없거나, 최신 릴리스에 .apk 파일이 없음
  | { status: "unknown" }; // 확인 실패(API 사용 한도 등). 버튼은 최신 릴리스 페이지로 연결합니다.

type Asset = { name: string; size: number; browser_download_url: string; updated_at: string };

// APK 저장소의 최신 릴리스를 GitHub API로 확인하고, 그 릴리스의 .apk 파일을 찾습니다.
// "최신 릴리스"는 GitHub 기준입니다. 초안(draft)과 사전 출시(pre-release)는 제외됩니다.
export function useRelease(): ReleaseState {
  const [state, setState] = useState<ReleaseState>({ status: "loading" });

  useEffect(() => {
    let alive = true;
    fetch(links.latestReleaseApi, { headers: { Accept: "application/vnd.github+json" } })
      .then(async (res): Promise<ReleaseState> => {
        if (res.status === 404) return { status: "missing" };
        if (!res.ok) throw new Error(String(res.status));
        const rel = await res.json();
        const asset = (rel.assets as Asset[] | undefined)?.find((a) => a.name.toLowerCase().endsWith(".apk"));
        if (!asset) return { status: "missing" };
        return {
          status: "ready",
          tag: rel.tag_name,
          apkUrl: asset.browser_download_url,
          size: asset.size,
          date: rel.published_at ?? asset.updated_at,
        };
      })
      .catch((): ReleaseState => ({ status: "unknown" }))
      .then((s) => alive && setState(s));
    return () => {
      alive = false;
    };
  }, []);

  return state;
}

export function formatSize(bytes: number) {
  return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}`;
}
