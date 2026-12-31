# Changelog

## 2026-12

- 첫 버전: VLA, WAM, quantization, 비교 연구, safe control 논문 56편
- 디자인 정리: Pretendard, 흰 배경과 surface 톤, 테두리 없는 카드, accent 하나로 통일하고 문구를 해요체로 변경
- `DESIGN.md` 추가, 화면 문구 윤문, push 전 윤문 절차 추가
- `CRITERIA.md` 추가: 선정 기준을 문서로 정리하고 논문마다 선정 이유(`why`)를 기록
- accent color를 `#D01D11`로 확정
- 선정 조건에 저자 검증 추가. 다음 추가분부터 `authors` 기록이 없으면 검증 스크립트가 실패
- 그래프에서 강조한 카드와 나머지 카드의 대비 강화
- 라이트 모드와 다크 모드 전환 버튼 추가. 처음에는 기기 설정을 따르고 직접 고른 모드는 브라우저에 저장
- 페이지를 지도 보기와 설명 보기 탭으로 분리. 설명은 단계별로 골라 볼 수 있음
- 그래프 설명 문단을 legend로 교체
- 제목을 "VLA & WAM 발전 흐름"으로 변경, header를 별도 영역으로 분리, 내용이 짧아도 footer가 화면 아래에 오도록 수정
- World Model 트랙(W) 추가, 8편: World Models, PlaNet, Dreamer, DayDreamer, DreamerV3, TD-MPC2, Cosmos WFM, V-JEPA 2. WAM이 미래를 예측하는 방식의 출발점과 backbone을 잇기 위해 선정
- WAM 초기 논문 2편 추가: GR-1, PAD. 미래 image와 action을 함께 예측하는 구조의 초기 사례
- Fault tolerance 트랙(F) 추가, 8편: Sentinel, SAFE, Foresight, RESCUE(감지), J-PARC, CAPABLE(관절 고장), FLARE, FAVOR(복구)
- 보류: LIBERO-Recover(2609.05178). 저자 목록이 출처마다 다르고 소속을 논문 밖에서 확인하지 못함
- 제외: Health-Conditioned VLA(2605.16056). 관절 상태를 미리 알아야 하며 J-PARC, CAPABLE과 역할이 겹침
- 제외: UniSim(2310.06114). video 기반 world model의 역할이 Cosmos WFM과 겹침
- 관계 변경: UWM의 앞 논문을 VPP에서 PAD로 변경. joint denoising의 흐름에 더 가까움
- 지도가 화면보다 넓으면 연도는 고정하고 지도만 좌우로 이동. 마우스 좌우 스크롤과 좌우 버튼을 지원
- 핵심 경로에 World Models, Dreamer 추가(14편에서 16편). WAM을 읽기 전에 world model의 기본 개념을 익히기 위한 변경
- 핵심 논문 기준에 고전 예외 추가. 추가한 달의 승격 제한은 갓 나온 논문을 거르기 위한 규칙이므로 검증된 고전에는 적용하지 않음
- 핵심 경로를 VLA와 WAM의 기본 흐름으로 한정하고 quantization 5편을 제외(16편에서 11편). 핵심은 일반적인 VLA와 WAM 기준의 구분이며 중요도와는 무관
- quantization, fault tolerance, safe control을 관심 트랙으로 지정. 매달 트랙별로 따로 검색하고 본문까지 확인하며 트랙마다 시작 논문을 안내
