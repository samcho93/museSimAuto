# museSimAuto — 실기 시뮬레이터 모음

전기기능사 · 자동화설비 · PLC · 시퀀스/유공압 실습 시뮬레이터를 하나의 프로그램으로 실행합니다.
루트 `index.html`이 진입 화면이며, 각 시뮬레이터는 하위 폴더에서 독립 실행됩니다.

| 폴더 | 시뮬레이터 | 내용 |
|---|---|---|
| `electric/` | 전기기능사 실기 3D | 공개문제 1~18번, 기구 부착→배선→벨테스트→배관→입선·결선→동작 시험 8단계 |
| `automation/` | 자동화설비 실기 3D | 기능사·산업기사 장비, MELSEC-Q 래더, 검정형 과제 4개, 서보 리프트·저장 창고 |
| `plc/` | PLC 3D (자격증형) | 매거진·컨베이어·비전 검사·협동로봇 배치, 래더·I/O 모니터, GOT HMI |
| `sequence-pneumatic/` | 시퀀스·유공압 실습 | 시퀀스 예제 129종, 유공압 문제 60개, 전기-공압 연동 |

## 실행

- GitHub Pages: Settings → Pages에서 **Deploy from a branch**, `main`, `/(root)`로 설정하면 배포 주소에서 바로 실행됩니다.
- 로컬: 정적 서버로 이 폴더를 서빙하세요. 예) `python -m http.server 8000` 후 `http://localhost:8000/`

## 저장

서버가 없어 진행 상태와 작업 내용은 브라우저 localStorage에 저장됩니다. 브라우저·기기가 바뀌면 이어지지 않습니다.

## 참고

- 실제 장비, GX Simulator2 등 외부 연동은 포함되지 않습니다.
- 공개문제 원본 도면·문구는 포함하지 않습니다.
- UR3e 모델은 Universal Robots 공식 URDF(BSD-3-Clause) 기반이며 라이선스는 `plc/assets/ur3e/LICENSE.txt`를 참고하세요.
