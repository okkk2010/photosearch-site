# index 앱 개요

> 2026-12-02에 앱 저장소의 `feature` 브랜치, 커밋 `668ad887`(2026-12-01)을 읽고 정리했습니다.
> 앱을 직접 빌드하거나 실행해 보지는 않았습니다.

> 앱 이름은 **index**입니다. 앱 저장소의 폴더·패키지 이름에는 예전 이름인 PhotoSearch가 남아 있습니다.

## 한 줄 소개

사진을 서버로 보내지 않고, 휴대폰 안에서 AI로 분석해 말로 찾는 Android 앱입니다.

## 주요 기능

| 기능 | 설명 |
| --- | --- |
| 통합 검색 | 사진 내용, 인물 이름, 날짜, 지역을 검색창 하나에 입력해 찾습니다. |
| 이미지 검색 | 사진 한 장을 고르면 비슷한 사진을 찾습니다. |
| 검색 도움 | 검색어를 추천하고 최근 검색을 보여 줍니다. |
| 인물 정리 | 얼굴이 비슷한 사진을 묶습니다. 이름을 붙이거나 잘못 묶인 사진을 옮길 수 있습니다. |
| 보관함 | 단독, 두 사람, 단체 사진으로 나눕니다. 검색어를 즐겨찾기 그룹으로 저장할 수 있습니다. |
| 백그라운드 분석 | 설정을 켜면 앱을 닫아도 분석을 이어 갑니다. |
| 화면 모드 | 라이트, 다크, 시스템 설정을 지원합니다. |

동물·배경 태그는 새로 분석하지 않습니다. 전에 저장된 태그만 볼 수 있습니다.

## 동작 순서

1. 앱을 설치하고 사진 권한을 허용합니다.
2. AI 모델을 한 번 내려받습니다.
3. 휴대폰이 사진을 분석하고 결과를 휴대폰에 저장합니다.
4. 저장된 결과에서 사진을 찾습니다.

## 설치 조건

| 항목 | 내용 |
| --- | --- |
| 운영체제 | Android 10(API 29) 이상 |
| 프로세서 | 64비트 ARM(`arm64-v8a`) |
| 사진 형식 | JPEG, PNG, HEIC, HEIF |
| 모델 다운로드 | 파일 30개, 약 1.56GB |
| 앱 버전 | 1.0 (`versionCode` 1) |
| 앱 ID | `com.example.photosearch` |

다운로드 중에는 임시 공간이 더 필요합니다. 처음부터 받을 때 앱이 확인하는 여유 공간은 약 2.7GB입니다.

## 사용 기술

| 역할 | 기술 |
| --- | --- |
| 화면 | Kotlin, Jetpack Compose |
| 저장 | Room(휴대폰 안의 데이터베이스) |
| 사진·문장 검색 | SigLIP2 |
| 얼굴 찾기 | YuNet |
| 얼굴 비교 | SFace |
| AI 실행 | ONNX Runtime + QNN. CPU, GPU, NPU 중 사용할 장치를 자동으로 확인 |

## 개인정보: 사이트에 쓸 때 주의

- 앱 설정 화면에는 "사진과 얼굴을 외부 서비스로 전송하지 않습니다."라고 적혀 있습니다.
- 코드에서 찾은 앱의 직접 통신은 AI 모델 다운로드뿐입니다. 전문 보안 검사를 한 것은 아닙니다.
- 인터넷 권한이 있으므로 "인터넷을 전혀 쓰지 않는 앱"이라고 쓰면 안 됩니다.
- 사진 위치 권한도 선언되어 있습니다. 지역 검색에 쓰입니다.

## 배포 전에 정할 것

- **앱 ID:** 예시용 이름인 `com.example`을 쓰고 있습니다. 나중에 바꾸면 다른 앱으로 설치되므로 공개 전에 정해야 합니다.
- **APK 위치:** 설치 파일을 올릴 곳을 정해야 합니다.
- **남은 검증:** 앱의 작업현황에 모델 다운로드(S060)와 자동 가속(S061)이 "진행"으로 적혀 있습니다.
- **이용 조건:** AI 모델과 지도 데이터의 출처·라이선스를 표시해야 합니다.

## 앱 저장소와 원본 문서

- 로컬: `D:\develop\ondevice-ai-photo-search-project-front`
- GitHub: [JJMM9945/ondevice-ai-photo-search-project](https://github.com/JJMM9945/ondevice-ai-photo-search-project) (로그인 없이는 열리지 않음)

**주의:** 로컬 폴더는 10월 27일의 옛 브랜치(`feat-test-edge-siglip2`)가 열려 있습니다. 최신 내용은 아래 명령으로 봅니다.

```powershell
git -C D:\develop\ondevice-ai-photo-search-project-front show feature:PhotoSearch/docs/README.md
```

| 원본 | 내용 |
| --- | --- |
| [문서 안내](https://github.com/JJMM9945/ondevice-ai-photo-search-project/blob/feature/PhotoSearch/docs/README.md) | 개발 문서 목록 |
| [사용 안내](https://github.com/JJMM9945/ondevice-ai-photo-search-project/blob/feature/PhotoSearch/docs/사용안내_인물과화면.md) | 화면별 사용법 |
| [작업현황](https://github.com/JJMM9945/ondevice-ai-photo-search-project/blob/feature/PhotoSearch/docs/개발관리/작업현황.md) | 진행 상태와 검증 결과 |
| [앱 아이콘](https://github.com/JJMM9945/ondevice-ai-photo-search-project/tree/feature/output/index-icon) | PNG, SVG 원본 |

앱 저장소의 최상위 `README.md`는 10월 17일 샘플 앱 설명입니다. 현재 기능을 확인할 때 쓰지 마세요.
