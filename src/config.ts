// 사이트 설정. 릴리스 브랜치마다 이 파일의 값만 바꿉니다.
// 규칙: docs/branch-and-release.md, 영상: docs/video.md

export type VideoConfig =
  | { type: "none" }
  | { type: "youtube"; src: string; aspect: "16:9" | "9:16" }
  | { type: "file"; src: string; aspect: "16:9" | "9:16" };

export const config = {
  appName: "index",

  // APK를 올리는 GitHub 저장소(Releases). 사이트를 호스팅하는 저장소(photosearch-site)와 다릅니다.
  // 다운로드 버튼은 이 저장소의 "최신 릴리스"에 올라간 .apk 파일로 연결됩니다.
  repoOwner: "okkk2010",
  repoName: "index-release",

  // 소개 영상. type: "youtube" | "file" | "none"
  // youtube: src에 영상 주소(watch, youtu.be, shorts 모두 가능)
  // file:    public/ 기준 경로. 예: "video/demo.mp4" (public/video/demo.mp4)
  // aspect:  "16:9" | "9:16" (아직 미정)
  video: { type: "none" } as VideoConfig,
};

const repoUrl = `https://github.com/${config.repoOwner}/${config.repoName}`;

export const links = {
  releases: `${repoUrl}/releases`,
  latestRelease: `${repoUrl}/releases/latest`,
  latestReleaseApi: `https://api.github.com/repos/${config.repoOwner}/${config.repoName}/releases/latest`,
};
