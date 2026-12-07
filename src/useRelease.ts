import { useEffect, useState } from "react";
import { config, links } from "./config";

export type ReleaseState =
  | { status: "loading" }
  | { status: "ready"; size: number; date: string }
  | { status: "missing" } // 릴리스나 APK 파일이 아직 없음
  | { status: "unknown" }; // 확인 실패(API 한도 등). 버튼은 그대로 둡니다.

// 릴리스에 APK가 실제로 올라가 있는지 GitHub API로 확인합니다.
export function useRelease(): ReleaseState {
  const [state, setState] = useState<ReleaseState>({ status: "loading" });

  useEffect(() => {
    let alive = true;
    fetch(links.releaseApi, { headers: { Accept: "application/vnd.github+json" } })
      .then(async (res) => {
        if (res.status === 404) return { status: "missing" } as const;
        if (!res.ok) throw new Error(String(res.status));
        const rel = await res.json();
        const asset = (rel.assets ?? []).find((a: { name: string }) => a.name === config.apkFileName);
        if (!asset) return { status: "missing" } as const;
        return { status: "ready", size: asset.size, date: rel.published_at ?? asset.updated_at } as const;
      })
      .catch(() => ({ status: "unknown" }) as const)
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
