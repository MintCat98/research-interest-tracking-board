# Changelog

## 2026-12

### 허브

- 레포를 관심 주제의 트래킹 허브로 확장. 홈에는 주제 버튼과 업데이트 요약을 두고, 주제마다 지도와 설명 페이지를 제공
- 홈의 업데이트는 최신순으로 5개씩 펼침. 토글을 열면 추가한 논문을 단계별로 확인할 수 있음
- 데이터를 `data/` 아래 주제별 파일로 나누고 논문 목록은 `papers/`에 생성
- accent를 연두색으로 변경. 채우는 색(`#A3DC4F`)과 글자, 선에 쓰는 색(`#44750B`)을 구분
- 월별 추가 편수의 상한을 없앰. 선정 기준을 충족하면 모두 넣음

### Quantization

- 검증과 제어 트랙을 Guarantee 트랙으로 넓히고 19편 추가. 출력 오차의 상한(bound), 검증, 보장을 지키는 bit 배분, closed-loop 제어로 구분
- Mixed-precision 트랙(M) 추가, 20편. 이론, 민감도, 탐색, 형식으로 구분. Mix-QVLA는 VLA와 WAM 지도에도 있음
- arXiv에 없는 논문 3편을 DOI로 추가: How Many Bits, Aster, Nexus. 오차 상한에서 bit 배분을 구하는 연구의 출발점이라 포함. 선정 기준과 검증 스크립트도 함께 수정
- 보류: How Many Bits Keep a Neural Network Controller Safe?(Viren Singh, 2026). 코드만 공개됐고 논문과 저자 소속을 확인할 수 없음. Guarantee 트랙의 주제와 거의 같아 매달 다시 확인
- 보류: Bookkeeping for Bad Angels(Teuber, Lohar, Beckert). Finite-Precision Safe Control의 후속 연구로 심사 중이며 원문이 아직 공개되지 않음
- 제외: MXSens(2607.17733), FAMPWQ(2608.24945), NSDS(2603.17354), Cross-Layer Refinement(2609.25916). LLM의 민감도 기반 배분이라는 역할이 SliM-LLM, MixQuant와 겹침
- 처음에 54편으로 만듦. PTQ, QAT와 1-bit, FP4 학습을 기본 흐름으로 두고 핵심 경로 11편을 지정
- 관심 트랙 두 개를 둠. World Model과 policy는 quantize한 모델로 계획할 때를, 검증과 제어는 quantization 오차가 있을 때의 보장을 다룸
- GPTQ, SVDQuant, BitVLA, VLAQuantBench, Q-WAM은 VLA와 WAM 지도에도 있음
- 정정: 앞서 quantization이 안전 보장에 주는 영향을 직접 다룬 논문을 찾지 못했다고 적었으나 검색 범위를 넓혀 관련 논문을 찾음. Finite-Precision Safe Control은 유한 정밀도 오차가 있는 신경망 제어기의 안전을, MonDEQ Certificate는 weight quantization 뒤의 수렴을 보장함. quantize한 VLA나 WAM의 closed-loop 안전을 증명한 논문은 이번에도 찾지 못함
- 제외: Where Bits Matter(2602.11882). DINO-WM의 bit 배분을 다루고 QuantWM과 역할이 겹침
- 제외: quantization이 LLM safety alignment에 주는 영향(2606.29581). 제어의 안전과는 다른 문제임

### MARL

- 37편 추가. 부분관측 트랙(O)을 새로 두고 시야, 추론, 환경으로 구분. partner 협력 트랙은 AHT, ZSC, 평가로 구분
- TeamCraft 추가. 1인칭 화면으로 협력하는 Minecraft benchmark이며 RL이 아니라 모방학습으로 평가함
- 본문으로 확인: TeamCraft, OvercookedV2, MARVEL, AIM, PIP, Allocentric Belief, ICRL4AHT, HOLA, MATE, Coding Agents ZSC. 이번에 넣은 나머지 논문은 초록으로 확인. Close Encounters는 본문을 열지 못해 초록과 검색 결과로 확인
- 저자를 논문 밖에서 확인한 논문은 TeamCraft, OvercookedV2, MARVEL, Hanabi Challenge. 나머지는 2027년 3월에 확인
- 제외: L-BRDiv(2308.09595). BRDiv, ROTATE와 역할이 겹침
- 제외: SBC(2605.11688), TSCS(2605.15400), SAN(2612.40925). Overcooked에서 다양한 상황이나 partner로 연습하는 역할이 MEP, HSP, UPD와 겹침
- 제외: TeamworkBench(2612.45869), MAS-World(2612.46738). LLM의 건축 협업을 평가하는 역할이 MINDcraft와 겹침
- 제외: Inferring Belief States(2403.11955). 시야 모양을 바꿔 비교하지만 MARL이 아니라 사람의 상황 인식을 추정하는 연구
- 새 주제, 51편. value decomposition, policy gradient, self-play를 기본 흐름으로 두고 핵심 경로 10편을 지정
- 관심 트랙 세 개를 둠. communication과 관측, partner 협력, 확장 연구(World Model, LLM, 로봇, 안전)
- 제외: Remembering the Markov Property(2507.18333). 같은 연구진의 후속 논문 Dec-POMDP Probing이 더 많은 환경을 다룸
- 참고: 이름이 같은 MAWAM 논문이 두 편 있음. 지도에는 NVIDIA의 2611.25105를 넣었고 2611.29501은 다음 업데이트에서 검토

### VLA와 WAM

- Safe control 6편 추가: PaCo-VLA, Barrier Enhanced Flow Matching, ActSafeGuard, Multi-Link Safety Filter, CRISP, PhysBarrier-WM. control theory로 VLA와 WAM의 안전을 다루는 흐름을 보강
- 재검토: 앞서 제외한 Barrier Enhanced Flow Matching(2607.29569)을 추가. noise를 고치는 Noise-Space Corrector와 달리 denoising 과정에 CBF를 직접 넣음. 본문 대신 초록과 프로젝트 페이지로 확인
- PhysBarrier-WM(2612.41052)은 quantization 지도에도 있음. 초록과 본문 일부만 확인했고 저자의 소속을 찾지 못함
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
- 최초 세팅 전체 재검토: 84편의 ID, 제목, 저자, 철회 여부를 arXiv 기록과 대조하고 제목 6건을 정정
- 관심 트랙 설명을 본문의 실험 조건, 비교 대상, 한계에 맞춰 다시 작성. Right History는 offline 비교라는 조건을, WAM Beats VLA와 Robustness Study는 결과의 범위를 추가
- Safe control 7편 추가: SafeVLA, Latent Safety Filter, Latent CBF, WMPSF, SLS², WAtcher, SafeVLA-Bench. 필터, 계획, 학습, 평가 tag로 구분
- Quantization 3편 추가: LoopQ(closed-loop drift 분석), QCRL(실제 로봇 4,050회 비교), Bit-Flip Attack(quantize한 모델의 메모리 고장)
- 이동: QAIL을 목록에만 표시. SQIL과 연구진이 같고 arXiv에 두 논문의 본문이 겹친다고 표시돼 있음
- 처음 넣은 56편 가운데 53편의 저자를 논문 밖에서 확인. QuantWAMs, Right History, Detecting Is Not Choosing은 확인하지 못해 2027년 3월에 다시 확인
- 보류: Where Low-Bit VLA Policies Fail(2612.35884). 본문을 열지 못했고 저자도 아직 확인하지 않음
- 제외: LIBERO-Safety(2606.23686). 안전 평가 역할이 SafeVLA-Bench와 겹침
- 검색 기록: CBF filter, safe RL, latent HJ reachability, MPC와 predictive filter, 안전 benchmark, quantization과 안전. quantization이 안전 보장에 주는 영향을 직접 다룬 논문은 찾지 못함
- 지도의 열 순서를 기초/리뷰, VLA, World Model, WAM, 비교와 논쟁, Quantization, Fault tolerance, Safe control로 변경하고 핵심 주제 4개 열의 배경색을 구분. 설명 보기의 단계도 같은 순서로 정리
