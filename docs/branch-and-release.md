# 브랜치와 배포

사이트는 **`release/*` 브랜치에서만** 배포합니다. 다른 브랜치에 push해도 사이트는 바뀌지 않습니다.

## 브랜치 역할

| 브랜치 | 용도 | 배포 |
| --- | --- | --- |
| `main` | 다음 사이트 버전을 준비하는 기준 브랜치 | 안 함 |
| `feature/<작업명>` | 기능·문구 작업. 끝나면 `main`에 합칩니다. | 안 함 |
| `release/v<버전>` | 공개할 사이트 버전. 예: `release/v1.0.0` | **함** |

- GitHub Pages는 저장소당 사이트 하나만 보여 줍니다. **가장 마지막으로 배포한 릴리스 브랜치**가 공개 사이트가 됩니다.
- 릴리스 브랜치는 **사이트 화면**(문구, 디자인, 영상)의 버전입니다. 앱 APK 버전과는 따로 갑니다.
  APK만 새로 나왔다면 브랜치를 만들 필요가 없습니다. 아래 "APK 새 버전 올리기"만 하면 됩니다.
- 옛 사이트로 되돌리려면 그 릴리스 브랜치에서 Actions의 *Deploy site (release branch)*를 *Run workflow*로 다시 실행합니다.
- 릴리스 브랜치의 수정(오타 등)은 그 브랜치에 바로 커밋하고, 필요하면 `main`에도 옮깁니다.

## 저장소 두 개

| 저장소 | 역할 |
| --- | --- |
| [okkk2010/photosearch-site](https://github.com/okkk2010/photosearch-site) | 사이트 코드, GitHub Pages 호스팅 |
| [okkk2010/index-release](https://github.com/okkk2010/index-release) | APK 파일(Releases) |

APK 저장소는 `src/config.ts`의 `repoOwner`, `repoName`으로 정합니다.

## APK 새 버전 올리기 (사이트 배포 필요 없음)

다운로드 버튼은 index-release의 **최신 릴리스**에 올라간 `.apk` 파일로 자동 연결됩니다.

1. [index-release의 Releases](https://github.com/okkk2010/index-release/releases) → *Draft a new release*.
2. 새 태그를 만듭니다. 예: `v1.1.0`. 버튼 아래에 "최신 버전 v1.1.0"으로 표시됩니다.
3. APK 파일을 올립니다. 이름은 자유지만 `.apk`로 끝나야 하고, 릴리스 하나에 APK는 하나만 올립니다. 예: `index-v1.1.0.apk`
4. **Set as the latest release**가 켜진 상태로 *Publish release*를 누릅니다.

- 초안(Draft)과 사전 출시(Pre-release)는 "최신 릴리스"로 치지 않습니다. 시험용 APK는 Pre-release로 올리면 사이트에 나가지 않습니다.
- 사이트를 새로 고치면 바로 새 버전이 보입니다.

## 사이트 새 버전 배포

1. **`main`에서 릴리스 브랜치를 만듭니다.**
   ```powershell
   git switch main
   git pull
   git switch -c release/v1.1.0
   ```
2. **push합니다.** push하면 자동으로 배포됩니다.
   ```powershell
   git push -u origin release/v1.1.0
   ```
3. Actions 탭에서 배포가 끝났는지 확인합니다.

## 다운로드 버튼이 하는 일

- 페이지가 열리면 GitHub API로 index-release의 최신 릴리스를 확인합니다.
  - `.apk` 파일이 있으면: 버튼이 그 파일로 연결되고, 버전·파일 크기·출시일을 보여 줍니다.
  - 릴리스가 없거나 `.apk` 파일이 없으면: 버튼을 끄고 "APK 준비 중"으로 바꿉니다.
  - 확인에 실패하면(API 사용 한도 등): 버튼이 최신 릴리스 페이지(`/releases/latest`)로 연결됩니다.
- **APK는 공개 저장소의 릴리스에 올려야 합니다.** 비공개 저장소의 릴리스 파일은 로그인하지 않은 사람이 받을 수 없습니다. 앱 저장소(`JJMM9945/ondevice-ai-photo-search-project`)는 비공개이므로 공개 저장소인 `okkk2010/index-release`에 올립니다.
- 릴리스 파일 하나는 2GB까지 올릴 수 있습니다.

## 처음 한 번만: GitHub Pages 설정

1. 저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿉니다.
2. **Settings → Environments → github-pages → Deployment branches and tags**에
   `release/*` 규칙을 추가합니다. 기본값은 기본 브랜치(`main`)만 배포를 허용해서, 이 규칙이 없으면 배포가 거절됩니다.
3. 공개 주소는 `https://okkk2010.github.io/photosearch-site/`입니다.

## 로컬에서 보기

```powershell
npm install      # 처음 한 번
npm run dev      # http://localhost:5173
npm run build    # 배포와 같은 결과물을 dist/에 만듭니다
npm run preview  # dist/를 띄워 확인합니다
```

배포 워크플로는 `npm ci` → `npm run build` → `dist/`를 Pages에 올립니다.
