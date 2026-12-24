# PLC 3D 시뮬레이터 (자격증형)

스마트공장 MPS 실습장비의 자격증형(재질 판정) 장비만 담은 독립 실행 정적 버전입니다.
MPS 1·MPS 2 구성은 포함하지 않습니다.

## 실행

정적 서버나 GitHub Pages 하위 경로에서 `index.html`을 열면 실행됩니다.
모든 경로는 상대 경로(`assets/...`)만 사용하므로 하위 경로에 올려도 그대로 동작합니다.

```sh
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/plc/ 접속 (저장소 루트에서 실행한 경우)
```

서버 저장은 없습니다. 프로젝트 저장/열기는 JSON 파일 다운로드·불러오기로 동작합니다.

## 구성

- `index.html` — 화면·3D·래더·시뮬레이션 전체 (단일 파일)
- `assets/three.min.js` — Three.js
- `assets/ur3e-meshes.js` — UR3e 로봇 메시 (Universal Robots 공식 URDF STL 7종을 base64 텍스트로 내장, 라이선스는 `assets/ur3e/LICENSE.txt`)

## 내용

- 자격증형 장비: 공압 매거진·컨베이어·X8 정전용량/X9 유도형 재질 판정·UR3e 배치 공정
- 고정 격자 래더도(MELSEC/LS 표기), I/O 상태, HMI/GOT, 조작 박스
- START 자동 운전, STOP/RESET/비상정지, 생산 카운터
