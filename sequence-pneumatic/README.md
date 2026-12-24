# 시퀀스·유공압 실습 시뮬레이터 (독립 실행 정적 버전)

전기 시퀀스 회로와 공유압 회로를 하나의 작업실에서 실습하는 시뮬레이터입니다.
Muse 공간 버전과 화면·기능이 동일하며, 서버 없이 정적 파일만으로 실행됩니다.

## 실행

`index.html`을 정적 서버(또는 GitHub Pages 하위 경로)에서 열면 됩니다.
모든 자산 참조는 상대 경로(`./assets/...`)라 하위 경로 배포에서도 동작합니다.

```bash
python3 -m http.server 8000
# http://localhost:8000/sequence-pneumatic/
```

## 내용

- 시퀀스 트랙: 예제 129종(기능사 공개문제 q01~q18 포함) — 2D 회로도 편집·검증·실행, KS/IEC 기호 전환
- 유공압 트랙: 문제 60개(연습 P1~P20, 기출 24, 유지보수 16) — 3D 작업대 배치·배관·배선·운전·검사, 해답 보기
- 연동 트랙: 공압 연동 예제와 PLC 래더(MELSEC/LS) 문제
- 예제·문제별 진행과 작업 상태는 브라우저 `localStorage`에 저장됩니다.
- 실린더·리밋 스위치·근접 센서 GLB 모델은 번들에 내장되어 있어 자산 경로 문제로 장비가 사라지지 않으며,
  로드가 실패해도 절차 모델 폴백으로 표시됩니다. 작업대 도구줄의 "GLB 실사 모델" 토글로 끌 수 있습니다.

## 개발

소스는 `src/`에 있고, 배포 번들은 `index.html` + `assets/`입니다.

```bash
bun install
bun run build      # src/index.html -> ./index.html + ./assets/*
bun run typecheck
```
