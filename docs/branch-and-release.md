# 브랜치와 배포

사이트는 **`release/*` 브랜치에서만** 배포합니다. 다른 브랜치에 push해도 사이트는 바뀌지 않습니다.

## 브랜치 역할

| 브랜치 | 용도 | 배포 |
| --- | --- | --- |
| `main` | 다음 릴리스를 준비하는 기준 브랜치 | 안 함 |
| `feature/<작업명>` | 기능·문구 작업. 끝나면 `main`에 합칩니다. | 안 함 |
| `release/v<버전>` | 앱 버전 하나에 맞춘 사이트. 예: `release/v1.0.0` | **함** |

- 릴리스 브랜치 이름의 `release/` 뒤 부분은 GitHub 릴리스 태그와 같아야 합니다.
  `release/v1.0.0` → 태그 `v1.0.0`.
- 워크플로가 브랜치 이름과 `src/config.ts`의 `releaseTag`를 비교합니다. 다르면 배포를 멈춥니다.
- GitHub Pages는 저장소당 사이트 하나만 보여 줍니다. **가장 마지막으로 배포한 릴리스 브랜치**가 공개 사이트가 됩니다.
- 옛 버전 사이트로 되돌리려면 그 릴리스 브랜치에서 Actions의 *Deploy site (release branch)*를 *Run workflow*로 다시 실행합니다.
- 릴리스 브랜치의 수정(오타 등)은 그 브랜치에 바로 커밋하고, 필요하면 `main`에도 옮깁니다.

## 새 버전 배포 순서

1. **APK를 GitHub 릴리스에 올립니다.**
   - APK 배포 저장소 [okkk2010/index-release](https://github.com/okkk2010/index-release)의 Releases → *Draft a new release*.
   - 태그: `v1.0.0` (새 태그로 만듭니다)
   - 파일 이름: `index-v1.0.0.apk` (`src/config.ts`의 `apkFileName`과 똑같이)
   - *Publish release*.
2. **`main`에서 릴리스 브랜치를 만듭니다.**
   ```powershell
   git switch main
   git pull
   git switch -c release/v1.0.0
   ```
3. **`src/config.ts`를 고칩니다.** `releaseTag`, `apkFileName`, 필요하면 `video`.
4. **커밋하고 push합니다.** push하면 자동으로 배포됩니다.
   ```powershell
   git commit -am "release: v1.0.0 사이트"
   git push -u origin release/v1.0.0
   ```
5. Actions 탭에서 배포가 끝났는지 보고, 사이트의 *APK 내려받기*를 눌러 확인합니다.

## 다운로드 버튼이 하는 일

버튼 주소는 아래 형식입니다. 누르면 GitHub가 APK 파일을 바로 내려보냅니다.

```
https://github.com/<owner>/<repo>/releases/download/<releaseTag>/<apkFileName>
```

- 페이지가 열리면 GitHub API로 그 릴리스에 APK가 있는지 확인합니다.
  - 있으면: 파일 크기와 올린 날짜를 버튼 아래에 보여 줍니다.
  - 없으면: 버튼을 끄고 "APK 준비 중"으로 바꿉니다.
  - 확인에 실패하면(API 사용 한도 등): 버튼은 그대로 두고 릴리스 페이지 링크를 보여 줍니다.
- **APK는 공개 저장소의 릴리스에 올려야 합니다.** 비공개 저장소의 릴리스 파일은 로그인하지 않은 사람이 받을 수 없습니다. 앱 저장소(`JJMM9945/ondevice-ai-photo-search-project`)는 비공개이므로 공개 저장소인 `okkk2010/index-release`에 올립니다.
- 저장소 역할: 사이트 코드와 Pages 호스팅은 `okkk2010/photosearch-site`, APK 파일은 `okkk2010/index-release`의 Releases.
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
