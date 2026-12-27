# 자동화설비 실기 3D 시뮬레이터 (독립 실행 정적 버전)

자동화설비 기능사·산업기사 실기 장비(공급·가공·컨베이어·취출·서보 리프트·저장 창고)를
MELSEC-Q 래더로 구동하는 3D 시뮬레이터입니다. Muse 공간 버전과 화면·디자인·동작이 동일하고,
서버 저장만 브라우저 localStorage로 대체했습니다(과제별 래더·HMI 설정·진행 기록 유지).
GX Works2 MAIN.csv 내보내기·불러오기(UTF-16·탭/쉼표 구분, 스테이트먼트 보존)를 지원합니다.
대문에서 실기 3D 작업실·필기 이론·필기 모의고사를 고를 수 있고, 기능사·산업기사 전환이 됩니다.
필기 이론은 종목별 12장 책 화면(삽화·슬라이더 도해·공식 박스·연습문제), 모의고사는 공식 형식
(기능사 60문항·60분, 산업기사 3과목 각 20문항·90분·과목 과락) 종목별 20회 시험지+OMR입니다.
이론 진도·모의고사 기록·이어풀기는 브라우저 localStorage에 저장됩니다.

## 실행

정적 서버나 GitHub Pages 하위 경로에서 `index.html`을 열면 됩니다. 모든 경로는 상대 경로입니다.

```sh
python3 -m http.server 8000   # 예시: http://localhost:8000/automation/
```

## 구성

- `index.html` — 진입 페이지 (상대 경로만 사용, 모델 파일을 app.js보다 먼저 로드)
- `assets/app.js`, `assets/app.css` — 빌드된 번들 (바이너리 파일 없음)
- `assets/model-kn.js`, `assets/model-san.js` — 기능사/산업기사 STEP 메시 base64 분리 파일
  (단일 파일 GitHub 푸시 크기 제한 대응, 전역 `__MODEL_DATA__`로 제공)
- `src/` — 소스 (공간 버전과 동일, `src/api.ts`만 localStorage 어댑터, `src/main.tsx`는 정적 진입점)
  - `src/assets/modelDataKn.ts`·`modelDataSan.ts` — 기능사/산업기사 STEP 메시(kn.bin·san.bin) base64 내장
    (푸시 크기 제한 대응으로 장비별 분리, `modelData.ts`가 집계)
  - `src/assets/pbrData.ts` — PBR 스캔 텍스처 jpg 6개 base64 data URI 내장
  - 바이너리 원본은 `webAutoMan-reference/models/`에 있으며, 이 폴더에는 UTF-8 텍스트만 둔다
    (GitHub 푸시 도구가 텍스트 파일만 올릴 수 있기 때문)
- `build.mjs` — 재빌드 스크립트

## 재빌드

```sh
bun install
bun run build
```

`assets/`와 `index.html`이 다시 생성됩니다.
