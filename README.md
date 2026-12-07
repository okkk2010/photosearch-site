# index 배포 사이트

휴대폰 안에서 AI로 사진을 찾는 Android 앱 **index**의 배포 사이트 저장소입니다.

- [앱 개요](docs/app-overview.md): 앱 기능, 설치 조건, 앱 저장소 위치
- [브랜치와 배포](docs/branch-and-release.md): `release/*` 브랜치 배포 규칙, APK 릴리스 올리는 순서
- [소개 영상](docs/video.md): 유튜브·파일 영상 넣는 법, 화면 비율(16:9 / 9:16 미정)

## 로컬에서 보기

React + Vite로 만들었습니다.

```powershell
npm install
npm run dev
```

<http://localhost:5173>을 엽니다. 사이트 설정(릴리스 태그, APK 파일명, 영상)은 `src/config.ts` 한 곳에서 바꿉니다.
