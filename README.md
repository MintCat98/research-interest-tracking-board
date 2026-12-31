# VLA and WAM trends

Vision-Language-Action model(VLA), World Action Model(WAM), 그리고 두 계열의 quantization 연구를 시간순 계보와 읽는 순서로 정리한 논문 지도입니다. 매월 말 업데이트합니다.

## 보는 법

- 레포를 내려받아 `index.html`을 브라우저로 열면 인터랙티브 그래프가 나옵니다.
- 월별 변경 내용은 [CHANGELOG.md](CHANGELOG.md)에 있습니다.
- 논문 선정, 핵심 표시, 점선 관계는 편집자의 해석이며, 설명은 대체로 초록을 바탕으로 썼습니다. 인용 전에 원문을 확인하세요.

## 논문 목록

<!-- LIST -->
마지막 업데이트: 2026-12-31, 논문 56편 (⭐는 핵심 학습 경로)

### 0단계. 지도 그리기

용어와 분류부터 잡습니다.

- ⭐ `0-1` [From World Models to World Action Models: A Concise Tutorial for Robotics](https://arxiv.org/abs/2607.00836) (2026.07): WAM을 네 가지 대표 paradigm으로 정리한 입문 tutorial
- ⭐ `0-2` [Vision-Language-Action Models: A Life-Cycle Survey](https://arxiv.org/abs/2611.18372) (2026.11): 설계, 학습, 배포를 함께 다루고 VLA와 WAM도 비교하는 리뷰
- `0-3` [World Action Models: A Survey](https://arxiv.org/abs/2606.20781) (2026.06): substrate, backbone, action coupling, deployment로 WAM을 분해
- `0-4` [World-Action Models for Robot Learning and Control: A Survey](https://arxiv.org/abs/2609.16074) (2026.09): 로보틱스 관점의 WAM 리뷰
- `0-5` [World Action Models: The Next Frontier in Embodied AI](https://arxiv.org/abs/2605.12090) (2026.05): 미래 state와 action의 joint distribution으로 WAM을 정의
- `0-6` [An Anatomy of Vision-Language-Action Models](https://arxiv.org/abs/2512.11362) (2025.12): module, milestone, challenge 순서의 VLA 해부

### 1단계. 공통 도구

확인 질문: action chunk를 regression이 아니라 생성 모델로 뽑는 이유는?

- ⭐ `1-1` [Diffusion Policy: Visuomotor Policy Learning via Action Diffusion](https://arxiv.org/abs/2303.04137) (2023.03): policy를 action 공간의 conditional denoising으로 표현
- `1-2` [Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware](https://arxiv.org/abs/2304.13705) (2023.04): action을 chunk 단위로 예측해 오차 누적을 완화
- `1-3` [Flow Matching for Generative Modeling](https://arxiv.org/abs/2210.02747) (2022.10): vector field를 regression하는 생성 모델 학습법
- `1-4` [Scalable Diffusion Models with Transformers](https://arxiv.org/abs/2212.09748) (2022.12): U-Net 대신 transformer를 쓰는 latent diffusion backbone

### 2단계. VLA 계보

확인 질문: action expert의 gradient가 VLM backbone으로 흐르면 무엇이 나빠지는가?

- `2-1` [RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control](https://arxiv.org/abs/2307.15818) (2023.07): action을 text token으로 바꿔 VLM과 함께 학습. VLA라는 이름의 출발점
- ⭐ `2-2` [OpenVLA: An Open-Source Vision-Language-Action Model](https://arxiv.org/abs/2406.09246) (2024.06): action 차원마다 256 bin으로 나눠 LLM token으로 예측
- `2-3` [FAST: Efficient Action Tokenization for Vision-Language-Action Models](https://arxiv.org/abs/2501.09747) (2025.01): DCT 기반 압축으로 고주파 action을 token화
- ⭐ `2-4` [π0: A Vision-Language-Action Flow Model for General Robot Control](https://arxiv.org/abs/2410.24164) (2024.10): VLM 옆에 flow matching action expert를 붙인 구조
- `2-5` [π0.5: a Vision-Language-Action Model with Open-World Generalization](https://arxiv.org/abs/2504.16054) (2025.04): FAST token과 flow matching을 함께 쓰는 π0의 후속
- `2-6` [Knowledge Insulating Vision-Language-Action Models: Train Fast, Run Fast, Generalize Better](https://arxiv.org/abs/2505.23705) (2025.05): action expert의 gradient가 VLM backbone으로 흐르지 않게 차단
- `2-7` [Fine-Tuning Vision-Language-Action Models: Optimizing Speed and Success](https://arxiv.org/abs/2502.19645) (2025.02): parallel decoding, action chunking, L1 regression으로 개선
- `2-8` [GR00T N1: An Open Foundation Model for Generalist Humanoid Robots](https://arxiv.org/abs/2503.14734) (2025.03): VLM(System 2)과 DiT(System 1)의 dual-system

### 3단계. WAM 계보

확인 질문: 각 모델에서 action token은 미래 video token을 볼 수 있는가?

- `3-1` [Learning Universal Policies via Text-Guided Video Generation](https://arxiv.org/abs/2302.00111) (2023.02): video를 먼저 생성하고 inverse dynamics로 action을 추출
- `3-2` [Video Prediction Policy](https://arxiv.org/abs/2412.14803) (2024.12): video diffusion 내부 representation을 policy의 조건으로 사용
- ⭐ `3-3` [Unified World Models: Coupling Video and Action Diffusion for Pretraining on Large Robotic Datasets](https://arxiv.org/abs/2504.02792) (2025.04): video와 action에 독립적인 diffusion timestep을 부여
- `3-4` [Unified Video Action Model](https://arxiv.org/abs/2503.00200) (2025.03): joint latent를 공유하고 decoding은 분리. inference에서 video 생성 생략
- `3-5` [Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning](https://arxiv.org/abs/2601.16163) (2026.01): action, state, value를 latent frame으로 넣어 구조 변경 없이 학습
- `3-6` [Causal World Modeling for Robot Control](https://arxiv.org/abs/2601.21998) (2026.01): video와 action token을 하나의 autoregressive sequence로 interleave
- ⭐ `3-7` [World Action Models are Zero-shot Policies](https://arxiv.org/abs/2602.15922) (2026.02): 14B autoregressive video diffusion을 7Hz closed-loop로 구동

### 4단계. 비교와 논쟁

확인 질문: test time에 미래를 생성해야 하는 조건은?

- ⭐ `4-1` [Fast-WAM: Do World Action Models Need Test-time Future Imagination?](https://arxiv.org/abs/2603.16666) (2026.03): video는 학습 때만 쓰고 inference에서는 미래 생성을 생략
- `4-2` [Faster-WAM: Efficient Inference-Time Future Conditioning](https://arxiv.org/abs/2608.04404) (2026.08): 미래 표현을 한 번만 계산해 재사용. distribution shift에서의 가치를 주장
- ⭐ `4-3` [What Matters in Designing World Action Models: An Empirical Study](https://arxiv.org/abs/2609.24048) (2026.09): causal 구조, latent, objective를 통제 비교. 효과가 ID와 OOD에서 갈림
- `4-4` [Do World Action Models Generalize Better than VLAs? A Robustness Study](https://arxiv.org/abs/2603.22078) (2026.03): 교란 조건에서 VLA, WAM, hybrid의 robustness 비교
- `4-5` [Imagination Needs the Right History](https://arxiv.org/abs/2611.37173) (2026.11): 실측 latency까지 반영하면 VLA가 더 정확하다는 결과
- `4-6` [WAM Beats VLA on Most Tasks in a Controlled Comparison](https://arxiv.org/abs/2612.41454) (2026.12): 같은 action expert와 데이터로 비교. video loss가 순위를 뒤집음

### Quantization 트랙

VLA 쪽(Q-3~Q-12)은 2단계 뒤에, WAM 쪽(Q-13~Q-17)은 4단계 뒤에 읽으면 됩니다. 확인 질문: layer 출력 오차가 작아도 closed-loop 성공률이 떨어지는 이유는?

- `Q-1` [GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers](https://arxiv.org/abs/2210.17323) (2022.10): LLM post-training quantization(PTQ)의 기본 도구
- `Q-2` [SVDQuant: Absorbing Outliers by Low-Rank Components for 4-Bit Diffusion Models](https://arxiv.org/abs/2411.05007) (2024.11): outlier를 16-bit low-rank branch로 흡수하는 diffusion용 4-bit PTQ
- `Q-3` [Quantization-Aware Imitation-Learning for Resource-Efficient Robotic Control](https://arxiv.org/abs/2412.01034) (2024.12): quantization을 imitation learning의 fine-tuning에 통합
- `Q-4` [Saliency-Aware Quantized Imitation Learning for Efficient Robotic Control](https://arxiv.org/abs/2505.15304) (2025.05): 중요한 state의 loss에 가중치를 주는 quantization-aware training
- ⭐ `Q-5` [BitVLA: 1-bit Vision-Language-Action Models for Robotics Manipulation](https://arxiv.org/abs/2506.07530) (2025.06): BitNet b1.58 위에 만든 ternary {-1, 0, 1} native VLA
- ⭐ `Q-6` [QVLA: Not All Channels Are Equal in Vision-Language-Action Model's Quantization](https://arxiv.org/abs/2602.03782) (2026.02): 최종 action 변화량을 기준으로 channel마다 bit를 배분
- `Q-7` [QuantVLA: Scale-Calibrated Post-Training Quantization for Vision-Language-Action Models](https://arxiv.org/abs/2602.20309) (2026.02): DiT action head까지 다루는 training-free PTQ
- `Q-8` [DA-PTQ: Drift-Aware Post-Training Quantization for Efficient Vision-Language-Action Models](https://arxiv.org/abs/2604.11572) (2026.04): 실행 중 쌓이는 drift를 고려하는 PTQ
- `Q-9` [Mix-QVLA: Task-Evidence-Aware Mixed-Precision Quantization of Vision-Language-Action Models](https://arxiv.org/abs/2606.19565) (2026.06): action 결정을 뒷받침하는 task evidence의 보존 정도로 민감도를 측정
- ⭐ `Q-10` [VLAQuantBench: Closed-Loop Evaluation of Post-Training Quantization for Vision-Language-Action Models](https://arxiv.org/abs/2609.25376) (2026.09): layer 범위, 수치 형식, calibration의 상호작용을 closed-loop로 평가
- `Q-11` [FoldQuantVLA: Native Low-Bit Quantization of Vision-Language-Action Models via Consistent Folding](https://arxiv.org/abs/2609.24433) (2026.09): W4A4를 TensorRT로 Ada GPU와 Jetson AGX Orin에서 실행
- `Q-12` [CHASE-VLA: Post-Training Quantization Framework for Vision-Language-Action Models with Chunk-Aware Scale Estimation](https://arxiv.org/abs/2610.02666) (2026.10): 직전 action chunk로 activation scale을 추정
- `Q-13` [QuantWAMs: Calibrating at the Right Granularity for World Action Models](https://arxiv.org/abs/2607.28405) (2026.07): 모델 구조, rollout 분포, task 목적에 calibration을 맞춘 WAM용 PTQ
- ⭐ `Q-14` [Q-WAM: 4-Bit Quantization of World Action Models with Action-Subspace Protection](https://arxiv.org/abs/2609.33269) (2026.09): rounding 오차가 최종 action에 주는 영향을 Gramian으로 재고 민감한 방향을 보호
- `Q-15` [Predict Before You Deploy: Offline Prediction of Quantization-Induced Task Degradation for World Action Models](https://arxiv.org/abs/2609.19441) (2026.09): quantization에 따른 task 성능 저하를 offline으로 예측
- ⭐ `Q-16` [Don't Lose the Future: Latent-Aware 4-Bit Quantization of World Action Models](https://arxiv.org/abs/2611.25614) (2026.11): action 경로를 보호해도 남는 오차는 손상된 미래 latent에서 온다고 보고 이를 보존
- `Q-17` [Quantization for Action, Execution for Deployment: Joint Precision and Execution Selection for World Action Models](https://arxiv.org/abs/2611.30195) (2026.11): bit 배분과 실행 방식을 함께 선택하는 배포용 PTQ

### 5단계. 최신 WAM

가장 최근의 흐름입니다. 새 논문이 줄기로 자리 잡으면 3단계나 4단계로 옮깁니다.

- `5-1` [OpenWAM: An Open Framework for Composable World-Action Models](https://arxiv.org/abs/2610.07922) (2026.10): 구성 요소를 조합하는 공개 framework
- `5-2` [A Simple World Action Model](https://arxiv.org/abs/2612.07966) (2026.12): frozen visual feature에서 L1 loss만으로 action을 바로 regression
- `5-3` [Next-WAM: Any-to-any World Action Model for Robotic Manipulation](https://arxiv.org/abs/2612.05971) (2026.12): understanding, generation, action expert를 MoT로 결합
- `5-4` [Act by Drawing: Robot Actions as Pixels for World Action Models](https://arxiv.org/abs/2612.32223) (2026.12): action을 video 안의 image tile로 그려 제어를 video generation으로 변환

### 6단계. Safe control 접점

확인 질문: safety filter에 넣을 미래 예측은 무엇을 맞혀야 하는가?

- `6-1` [VLSA: VLA Models with Plug-and-Play Safety Constraint Layer](https://arxiv.org/abs/2512.11891) (2025.12): CBF 기반 safety layer를 기존 VLA에 부착
- `6-2` [SafeDojo: Safe Reinforcement Learning for VLA via Interactive World Model](https://arxiv.org/abs/2606.20698) (2026.06): world model 안에서 VLA를 safe RL로 학습
- `6-3` [Detecting Is Not Choosing: What a World Model Needs to Keep a VLA Policy Safe](https://arxiv.org/abs/2611.29553) (2026.11): lookahead safety filter에 필요한 world model의 조건을 분석
- `6-4` [Noise-Space Safety Corrector for Vision-Language-Action Models](https://arxiv.org/abs/2612.03665) (2026.12): action 단위 safety 강제가 만드는 deadlock과 성능 저하를 지적
<!-- /LIST -->
