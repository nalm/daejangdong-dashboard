# 📊 대장동 개발사업 추진 구조 변경사 인터랙티브 대시보드

녹취록에 등장하는 대장동 개발사업의 시기별 추진 구조 변경사, 복잡한 인물 관계 및 금융 구조(성남의뜰 SPC 지분 배당), 부지별 분양 현황을 직관적으로 탐색할 수 있는 반응형 단일 페이지 웹 애플리케이션(SPA)입니다.

## ✨ 주요 기능
- **10단계 타임라인 탐색기**: 1세대 조합부터 분양 완료까지의 역사를 매끄러운 탭 전환과 마이크로 애니메이션으로 탐색
- **SPC 지분율 SVG 비주얼라이저**: 성남의뜰 지분율 차트(우선주, 보통주)를 클릭하여 실질 배당액 및 조건 탐색
- **인물 & 용어 사전**: 조우형, 김만배, 남욱 등 주요 5인의 관계와 SPC, AMC, PF 등 금융 용어 풀이
- **부지별 분양 현황**: A12, B1 등 블록별 시행 및 분양 결과의 시각화 데이터 보드

## 🚀 로컬 실행 방법
별도의 빌드나 의존성 설치 과정 없이, `index.html` 파일을 크롬 등 웹 브라우저에서 직접 더블 클릭하여 즉시 실행할 수 있습니다.

또는, 파이썬이 설치되어 있는 경우 다음과 같이 간단히 로컬 웹 서버를 구동할 수 있습니다:
```bash
python -m http.server 8080
```
이후 브라우저에서 `http://localhost:8080`으로 접속합니다.

## 🛠️ 사용 기술
- **Frontend**: HTML5, Vanilla JavaScript (ES6+), CSS3 (Custom Variables, CSS Grid, Flexbox)
- **Visualization**: Interactive Inline SVG Donut Chart
- **Typography**: Google Fonts (Outfit, Inter, Noto Sans KR, Playfair Display)
