import { CloudOff, Cpu, Images, Lock, MapPin, Moon, ScanFace, Search, Smartphone, Wifi } from "lucide-react";
import { config } from "./config";
import { useRelease } from "./useRelease";
import { DownloadButton, ReleaseMeta } from "./components/DownloadButton";
import { GroupingDemo } from "./components/GroupingDemo";
import { ImageSearchDemo, TextSearchDemo } from "./components/SearchDemos";
import { VideoSection } from "./components/Video";

export default function App() {
  const release = useRelease();

  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a className="logo" href="#top">
            <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" width={32} height={32} />
            {config.appName}
          </a>
          <nav className="nav-links" aria-label="페이지 안내">
            <a href="#search">검색</a>
            <a href="#features">기능</a>
            <a href="#how">사용 순서</a>
            <a href="#privacy">개인정보</a>
          </nav>
          <DownloadButton release={release} size="sm" />
        </div>
      </header>

      <main id="top">
        {/* 히어로: 갤러리 사진이 인물별로 묶이는 시연 */}
        <section className="hero">
          <div className="container">
            <div className="hero-copy">
              <p className="hero-badge">
                <Smartphone size={15} /> Android 앱
              </p>
              <h1>
                사진이 알아서 정리되고,
                <br />
                말로 찾아집니다
              </h1>
              <p className="hero-lede">
                갤러리에 섞여 있는 사진을 사람별로 묶고, "2026 여름 바다"처럼 기억나는 단어 몇 개로 찾게 해 줍니다.
                분석은 휴대폰 안에서 하고, 사진은 서버로 보내지 않습니다.
              </p>
              <div className="hero-cta">
                <DownloadButton release={release} />
                <a className="btn btn-lg btn-ghost" href="#search">
                  검색 시연 보기
                </a>
              </div>
              <ReleaseMeta release={release} />
            </div>

            <div className="hero-demo">
              <div className="hero-glow" aria-hidden="true" />
              <GroupingDemo />
              <div className="hero-demo-labels" aria-hidden="true">
                <span>일반 갤러리</span>
                <span>{config.appName}</span>
              </div>
            </div>
          </div>
        </section>

        {/* 검색 시연 */}
        <section className="section section-tint" id="search">
          <div className="container">
            <h2 className="section-title">찾는 방법은 두 가지</h2>
            <p className="section-lede">기억나는 말을 적거나, 비슷한 사진 한 장을 고르면 됩니다.</p>
            <div className="demos">
              <div className="demo">
                <TextSearchDemo />
                <div className="demo-text">
                  <h3><Search size={20} /> 말로 검색</h3>
                  <p>사진 내용, 인물 이름, 날짜, 지역을 섞어서 입력해도 됩니다.</p>
                </div>
              </div>
              <div className="demo">
                <ImageSearchDemo />
                <div className="demo-text">
                  <h3><Images size={20} /> 사진으로 검색</h3>
                  <p>사진 한 장을 고르면 분위기와 장면이 닮은 사진을 모아 줍니다.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 그 밖의 기능 */}
        <section className="section" id="features">
          <div className="container">
            <h2 className="section-title">사진첩을 넘기지 않아도 됩니다</h2>
            <div className="bento">
              <article className="feature">
                <div className="feature-icon"><ScanFace size={20} /></div>
                <h3>사람별로 정리</h3>
                <p>같은 사람의 사진을 묶습니다. 이름을 붙이면 이름으로 찾고, 잘못 묶인 사진은 옮길 수 있습니다.</p>
              </article>
              <article className="feature">
                <div className="feature-icon"><Images size={20} /></div>
                <h3>보관함</h3>
                <p>단독·두 사람·단체 사진으로 나누고, 자주 쓰는 검색어는 즐겨찾기로 저장합니다.</p>
              </article>
              <article className="feature">
                <div className="feature-icon"><Moon size={20} /></div>
                <h3>앱을 닫아도 분석</h3>
                <p>설정을 켜면 백그라운드에서 분석을 이어 갑니다. 라이트·다크 모드도 지원합니다.</p>
              </article>
            </div>
          </div>
        </section>

        {/* 사용 순서 */}
        <section className="section" id="how">
          <div className="container">
            <h2 className="section-title">설치하고 네 단계면 됩니다</h2>
            <ol className="steps">
              <li>
                <h3>APK 설치</h3>
                <p>내려받은 파일을 엽니다. "출처를 알 수 없는 앱" 안내가 나오면 설치를 허용합니다.</p>
              </li>
              <li>
                <h3>사진 권한 허용</h3>
                <p>앱이 휴대폰의 사진을 읽을 수 있게 허용합니다.</p>
              </li>
              <li>
                <h3>AI 모델 받기</h3>
                <p>처음 한 번, 약 1.56GB를 내려받습니다. Wi-Fi에서 받는 것을 권합니다.</p>
              </li>
              <li>
                <h3>검색</h3>
                <p>분석이 끝난 사진부터 바로 찾을 수 있습니다.</p>
              </li>
            </ol>
          </div>
        </section>

        <VideoSection />

        {/* 개인정보 */}
        <section className="section" id="privacy">
          <div className="container">
            <div className="privacy">
              <div className="privacy-head">
                <Lock size={28} />
                <h2>내 사진은 내 휴대폰에만</h2>
                <p>사진을 분석하는 AI가 휴대폰 안에서 돌아갑니다.</p>
              </div>
              <ul className="privacy-list">
                <li>
                  <CloudOff size={20} />
                  <div>
                    <strong>사진과 얼굴 정보를 보내지 않습니다</strong>
                    <span>분석 결과도 휴대폰 안에 저장합니다.</span>
                  </div>
                </li>
                <li>
                  <Wifi size={20} />
                  <div>
                    <strong>인터넷은 모델을 받을 때 씁니다</strong>
                    <span>AI 모델을 처음 내려받을 때 연결이 필요합니다.</span>
                  </div>
                </li>
                <li>
                  <MapPin size={20} />
                  <div>
                    <strong>위치 정보는 지역 검색에 씁니다</strong>
                    <span>사진에 저장된 위치로 "부산" 같은 검색을 합니다.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 설치 조건 + 마지막 다운로드 */}
        <section className="section" id="download">
          <div className="container final">
            <div className="reqs">
              <h2 className="section-title">설치 조건</h2>
              <dl>
                <div><dt><Smartphone size={18} /> 운영체제</dt><dd>Android 10 이상</dd></div>
                <div><dt><Cpu size={18} /> 프로세서</dt><dd>64비트 ARM (arm64-v8a)</dd></div>
                <div><dt><Images size={18} /> 사진 형식</dt><dd>JPEG, PNG, HEIC, HEIF</dd></div>
                <div><dt><Wifi size={18} /> 여유 공간</dt><dd>처음 설치할 때 약 2.7GB</dd></div>
              </dl>
            </div>
            <div className="final-cta">
              <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" width={72} height={72} />
              <h2>{config.appName}</h2>
              <p>휴대폰 안에서 말로 찾는 사진</p>
              <DownloadButton release={release} tone="light" />
              <ReleaseMeta release={release} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {config.appName}</span>
          <a href={`https://github.com/${config.repoOwner}/${config.repoName}/releases`}>전체 릴리스</a>
        </div>
      </footer>
    </>
  );
}
