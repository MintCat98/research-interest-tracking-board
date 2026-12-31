# VLA and WAM trends

Vision-Language-Action model(VLA), World Action Model(WAM), 그 바탕이 되는 World Model, 두 계열의 quantization과 fault tolerance 연구를 시간순 계보와 읽는 순서로 정리한 논문 지도예요. 매월 말 업데이트해요.

## 보는 법

- 레포를 내려받아 `index.html`을 브라우저로 열면 인터랙티브 그래프가 나와요.
- 월별 변경 내용은 [CHANGELOG.md](CHANGELOG.md)에 있어요.
- 논문을 고르는 기준은 [CRITERIA.md](CRITERIA.md)에 있어요.
- 논문 선정, 핵심 표시, 점선 관계는 편집자의 해석이에요. 설명은 대체로 초록을 보고 썼으니, 인용하기 전에 원문을 확인해요.

## 논문 목록

<!-- LIST -->
마지막 업데이트: 2026-12-31, 논문 74편 (⭐는 핵심 학습 경로)

### 0단계. 지도 그리기

용어와 분류부터 잡아요.

- ⭐ `0-1` [From World Models to World Action Models: A Concise Tutorial for Robotics](https://arxiv.org/abs/2607.00836) (2026.07): WAM을 네 가지 대표 paradigm으로 정리한 입문 tutorial이에요.
- ⭐ `0-2` [Vision-Language-Action Models: A Life-Cycle Survey](https://arxiv.org/abs/2611.18372) (2026.11): 설계, 학습, 배포를 함께 다루고 VLA와 WAM도 비교하는 리뷰예요.
- `0-3` [World Action Models: A Survey](https://arxiv.org/abs/2606.20781) (2026.06): substrate, backbone, action coupling, deployment로 WAM을 나눠 설명해요.
- `0-4` [World-Action Models for Robot Learning and Control: A Survey](https://arxiv.org/abs/2609.16074) (2026.09): 로보틱스 관점에서 WAM을 정리한 리뷰예요.
- `0-5` [World Action Models: The Next Frontier in Embodied AI](https://arxiv.org/abs/2605.12090) (2026.05): 미래 state와 action의 joint distribution으로 WAM을 정의해요.
- `0-6` [An Anatomy of Vision-Language-Action Models](https://arxiv.org/abs/2512.11362) (2025.12): module, milestone, challenge 순서로 VLA를 살펴봐요.

### 1단계. 공통 도구

VLA와 WAM이 함께 쓰는 부품을 익혀요. action chunk를 regression 대신 생성 모델로 뽑으면 무엇이 좋을까요?

- ⭐ `1-1` [Diffusion Policy: Visuomotor Policy Learning via Action Diffusion](https://arxiv.org/abs/2303.04137) (2023.03): policy를 action 공간의 conditional denoising으로 표현해요.
- `1-2` [Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware](https://arxiv.org/abs/2304.13705) (2023.04): action을 chunk 단위로 예측해서 쌓이는 오차를 줄여요.
- `1-3` [Flow Matching for Generative Modeling](https://arxiv.org/abs/2210.02747) (2022.10): vector field를 regression해서 생성 모델을 학습해요.
- `1-4` [Scalable Diffusion Models with Transformers](https://arxiv.org/abs/2212.09748) (2022.12): latent diffusion의 backbone을 U-Net에서 transformer로 바꿔요.

### 2단계. VLA 계보

action을 표현하는 방식이 token에서 연속값으로 넓어져요. action expert의 gradient가 VLM backbone으로 흐르면 무엇이 나빠질까요?

- `2-1` [RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control](https://arxiv.org/abs/2307.15818) (2023.07): action을 text token으로 바꿔 VLM과 함께 학습해요. VLA라는 이름이 여기서 나왔어요.
- ⭐ `2-2` [OpenVLA: An Open-Source Vision-Language-Action Model](https://arxiv.org/abs/2406.09246) (2024.06): action 차원마다 256 bin으로 나눠 LLM token으로 예측해요.
- `2-3` [FAST: Efficient Action Tokenization for Vision-Language-Action Models](https://arxiv.org/abs/2501.09747) (2025.01): DCT로 고주파 action을 압축해서 token으로 만들어요.
- ⭐ `2-4` [π0: A Vision-Language-Action Flow Model for General Robot Control](https://arxiv.org/abs/2410.24164) (2024.10): VLM 옆에 flow matching action expert를 붙여요.
- `2-5` [π0.5: a Vision-Language-Action Model with Open-World Generalization](https://arxiv.org/abs/2504.16054) (2025.04): π0를 이어받아 FAST token과 flow matching을 함께 써요.
- `2-6` [Knowledge Insulating Vision-Language-Action Models: Train Fast, Run Fast, Generalize Better](https://arxiv.org/abs/2505.23705) (2025.05): action expert의 gradient가 VLM backbone으로 흐르지 않게 막아요.
- `2-7` [Fine-Tuning Vision-Language-Action Models: Optimizing Speed and Success](https://arxiv.org/abs/2502.19645) (2025.02): parallel decoding, action chunking, L1 regression으로 속도와 성공률을 높여요.
- `2-8` [GR00T N1: An Open Foundation Model for Generalist Humanoid Robots](https://arxiv.org/abs/2503.14734) (2025.03): VLM(System 2)과 DiT(System 1)를 묶은 dual-system이에요.

### World Model 기초

환경을 예측하는 모델로 계획하고 학습하는 방법을 익혀요. 3단계 WAM을 읽기 전에 보면 좋아요. 미래를 pixel로 예측할 때와 latent로 예측할 때 무엇이 달라질까요?

- ⭐ `W-1` [World Models](https://arxiv.org/abs/1803.10122) (2018.03): 환경을 압축해서 예측하는 모델을 먼저 배우고, 그 모델이 만든 가상 환경에서 agent를 학습해요.
- `W-2` [Learning Latent Dynamics for Planning from Pixels](https://arxiv.org/abs/1811.04551) (2018.11): pixel에서 latent dynamics를 배우고 latent 공간에서 online planning으로 action을 골라요.
- ⭐ `W-3` [Dream to Control: Learning Behaviors by Latent Imagination](https://arxiv.org/abs/1912.01603) (2019.12): world model이 상상한 latent 궤적 위에서 value의 gradient로 policy를 학습해요.
- `W-4` [DayDreamer: World Models for Physical Robot Learning](https://arxiv.org/abs/2206.14176) (2022.06): Dreamer를 실제 로봇 4대에 적용해 simulator 없이 online으로 학습해요.
- `W-5` [Mastering Diverse Domains through World Models](https://arxiv.org/abs/2301.04104) (2023.01): 하나의 설정으로 150개가 넘는 task를 학습해요.
- `W-6` [TD-MPC2: Scalable, Robust World Models for Continuous Control](https://arxiv.org/abs/2310.16828) (2023.10): decoder가 없는 latent world model 안에서 궤적을 최적화해요. MPC와 RL을 잇는 대표 방법이에요.
- `W-7` [Cosmos World Foundation Model Platform for Physical AI](https://arxiv.org/abs/2501.03575) (2025.01): 대규모 video로 world foundation model을 학습하고 목적에 맞게 post-training해요.
- `W-8` [V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning](https://arxiv.org/abs/2506.09985) (2025.06): pixel 대신 representation을 예측해요. 로봇 video로 post-training한 모델은 planning에도 써요.

### 3단계. WAM 계보

처음에는 video를 먼저 만들었고 이후에는 video와 action을 함께 만들어요. 각 모델에서 action token은 미래 video token을 볼 수 있을까요?

- `3-1` [Learning Universal Policies via Text-Guided Video Generation](https://arxiv.org/abs/2302.00111) (2023.02): video를 먼저 생성하고 inverse dynamics로 action을 뽑아요.
- `3-2` [Video Prediction Policy](https://arxiv.org/abs/2412.14803) (2024.12): video diffusion의 내부 representation을 policy의 조건으로 써요.
- ⭐ `3-3` [Unified World Models: Coupling Video and Action Diffusion for Pretraining on Large Robotic Datasets](https://arxiv.org/abs/2504.02792) (2025.04): video와 action에 독립적인 diffusion timestep을 각각 줘요.
- `3-4` [Unified Video Action Model](https://arxiv.org/abs/2503.00200) (2025.03): joint latent를 공유하고 decoding은 나눠요. 그래서 inference에서 video 생성을 건너뛰어요.
- `3-5` [Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning](https://arxiv.org/abs/2601.16163) (2026.01): action, state, value를 latent frame으로 넣어 구조를 그대로 두고 학습해요.
- `3-6` [Causal World Modeling for Robot Control](https://arxiv.org/abs/2601.21998) (2026.01): video와 action token을 하나의 autoregressive sequence에 번갈아 넣어요.
- ⭐ `3-7` [World Action Models are Zero-shot Policies](https://arxiv.org/abs/2602.15922) (2026.02): 14B autoregressive video diffusion을 7Hz closed-loop로 돌려요.
- `3-8` [Unleashing Large-Scale Video Generative Pre-training for Visual Robot Manipulation](https://arxiv.org/abs/2312.13139) (2023.12): video 예측으로 pre-training한 GPT 구조에서 미래 image와 action을 함께 예측해요.
- `3-9` [Prediction with Action: Visual Policy Learning via Joint Denoising Process](https://arxiv.org/abs/2411.18179) (2024.11): DiT 하나로 미래 image와 action을 함께 denoising해요.

### 4단계. 비교와 논쟁

두 계열의 차이와 쟁점을 실험 결과로 확인해요. test time에 미래를 생성해야 하는 조건은 무엇일까요?

- ⭐ `4-1` [Fast-WAM: Do World Action Models Need Test-time Future Imagination?](https://arxiv.org/abs/2603.16666) (2026.03): video는 학습할 때만 쓰고 inference에서는 미래 생성을 건너뛰어요.
- `4-2` [Faster-WAM: Efficient Inference-Time Future Conditioning](https://arxiv.org/abs/2608.04404) (2026.08): 미래 표현을 한 번만 계산해서 다시 써요. distribution shift에서 유용하다고 주장해요.
- ⭐ `4-3` [What Matters in Designing World Action Models: An Empirical Study](https://arxiv.org/abs/2609.24048) (2026.09): causal 구조, latent, objective를 통제해서 비교해요. ID와 OOD에서 효과가 달라요.
- `4-4` [Do World Action Models Generalize Better than VLAs? A Robustness Study](https://arxiv.org/abs/2603.22078) (2026.03): 교란 조건에서 VLA, WAM, hybrid의 robustness를 비교해요.
- `4-5` [Imagination Needs the Right History](https://arxiv.org/abs/2611.37173) (2026.11): 실측 latency까지 반영하면 VLA가 더 정확하다고 보고해요.
- `4-6` [WAM Beats VLA on Most Tasks in a Controlled Comparison](https://arxiv.org/abs/2612.41454) (2026.12): 같은 action expert와 데이터로 비교해요. video loss를 더하면 순위가 뒤집혀요.

### Quantization 트랙

tag가 VLA인 논문은 2단계 다음에, WAM인 논문은 4단계 다음에 읽으면 좋아요. BitVLA, QVLA, VLAQuantBench, Q-WAM, LAQ 순서로 시작해요. layer 출력 오차가 작아도 closed-loop 성공률은 왜 떨어질까요?

- `Q-1` [GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers](https://arxiv.org/abs/2210.17323) (2022.10): LLM을 다시 학습하지 않고 quantize하는 기본 도구예요.
- `Q-2` [SVDQuant: Absorbing Outliers by Low-Rank Components for 4-Bit Diffusion Models](https://arxiv.org/abs/2411.05007) (2024.11): outlier를 16-bit low-rank branch로 흡수해서 diffusion 모델을 4-bit로 줄여요.
- `Q-3` [Quantization-Aware Imitation-Learning for Resource-Efficient Robotic Control](https://arxiv.org/abs/2412.01034) (2024.12): imitation learning의 fine-tuning에 quantization을 넣어요.
- `Q-4` [Saliency-Aware Quantized Imitation Learning for Efficient Robotic Control](https://arxiv.org/abs/2505.15304) (2025.05): 중요한 state의 loss에 가중치를 주면서 quantization-aware training을 해요.
- `Q-5` [BitVLA: 1-bit Vision-Language-Action Models for Robotics Manipulation](https://arxiv.org/abs/2506.07530) (2025.06): BitNet b1.58 위에 만든 ternary {-1, 0, 1} native VLA예요.
- `Q-6` [QVLA: Not All Channels Are Equal in Vision-Language-Action Model's Quantization](https://arxiv.org/abs/2602.03782) (2026.02): 최종 action이 얼마나 변하는지 보고 channel마다 bit를 나눠요.
- `Q-7` [QuantVLA: Scale-Calibrated Post-Training Quantization for Vision-Language-Action Models](https://arxiv.org/abs/2602.20309) (2026.02): 다시 학습하지 않고 DiT action head까지 quantize해요.
- `Q-8` [DA-PTQ: Drift-Aware Post-Training Quantization for Efficient Vision-Language-Action Models](https://arxiv.org/abs/2604.11572) (2026.04): 실행하면서 쌓이는 drift를 고려해서 quantize해요.
- `Q-9` [Mix-QVLA: Task-Evidence-Aware Mixed-Precision Quantization of Vision-Language-Action Models](https://arxiv.org/abs/2606.19565) (2026.06): action 결정을 뒷받침하는 task evidence가 얼마나 남는지로 민감도를 재요.
- `Q-10` [VLAQuantBench: Closed-Loop Evaluation of Post-Training Quantization for Vision-Language-Action Models](https://arxiv.org/abs/2609.25376) (2026.09): layer 범위, 수치 형식, calibration이 서로 주는 영향을 closed-loop로 평가해요.
- `Q-11` [FoldQuantVLA: Native Low-Bit Quantization of Vision-Language-Action Models via Consistent Folding](https://arxiv.org/abs/2609.24433) (2026.09): W4A4를 TensorRT로 Ada GPU와 Jetson AGX Orin에서 실행해요.
- `Q-12` [CHASE-VLA: Post-Training Quantization Framework for Vision-Language-Action Models with Chunk-Aware Scale Estimation](https://arxiv.org/abs/2610.02666) (2026.10): 직전 action chunk를 보고 activation scale을 추정해요.
- `Q-13` [QuantWAMs: Calibrating at the Right Granularity for World Action Models](https://arxiv.org/abs/2607.28405) (2026.07): 모델 구조, rollout 분포, task 목적에 맞춰 WAM을 calibration해요.
- `Q-14` [Q-WAM: 4-Bit Quantization of World Action Models with Action-Subspace Protection](https://arxiv.org/abs/2609.33269) (2026.09): rounding 오차가 최종 action에 주는 영향을 Gramian으로 재고 민감한 방향을 보호해요.
- `Q-15` [Predict Before You Deploy: Offline Prediction of Quantization-Induced Task Degradation for World Action Models](https://arxiv.org/abs/2609.19441) (2026.09): quantization으로 task 성능이 얼마나 떨어질지 offline에서 예측해요.
- `Q-16` [Don't Lose the Future: Latent-Aware 4-Bit Quantization of World Action Models](https://arxiv.org/abs/2611.25614) (2026.11): action 경로를 보호해도 남는 오차는 손상된 미래 latent에서 온다고 보고 그 latent를 보존해요.
- `Q-17` [Quantization for Action, Execution for Deployment: Joint Precision and Execution Selection for World Action Models](https://arxiv.org/abs/2611.30195) (2026.11): bit 배분과 실행 방식을 함께 골라서 배포해요.

### Fault tolerance 트랙

실패 감지(F-1~F-4), 관절 고장 적응(F-5, F-6), 실패 복구(F-7, F-8)로 나눠 읽어요. 관절 고장과 작업 실패는 원인이 달라서 대응도 달라요. SAFE, RESCUE, CAPABLE, FLARE 순서로 시작해요. 실패를 일찍 감지해도 복구하지 못하는 상황은 언제일까요?

- `F-1` [Unpacking Failure Modes of Generative Policies: Runtime Monitoring of Consistency and Progress](https://arxiv.org/abs/2410.04640) (2024.10): 실패를 불안정한 action과 진행 정체로 나누고 서로 다른 detector로 찾아요.
- `F-2` [SAFE: Multitask Failure Detection for Vision-Language-Action Models](https://arxiv.org/abs/2506.09937) (2025.06): VLA 내부 feature로 실패 가능성을 예측하고 처음 보는 task에서도 실패를 찾아요.
- `F-3` [Foresight: Failure Detection for Long-Horizon Robotic Manipulation with Action-Conditioned World Model Latents](https://arxiv.org/abs/2606.23085) (2026.06): world model의 latent로 긴 작업의 실패를 찾아요. policy 내부를 보지 않아도 돼요.
- `F-4` [RESCUE: Is This Alarm Worth Acting On? Counterfactual Evaluation of VLA Runtime Monitors](https://arxiv.org/abs/2610.13516) (2026.10): 경보가 실제 복구에 도움이 되는지 평가해요. 감지 점수가 좋아도 개입 비용이 줄지는 않았다고 보고해요.
- `F-5` [Uncovering Vulnerability of Vision-Language-Action Models under Joint-Level Physical Faults](https://arxiv.org/abs/2606.10501) (2026.06): 관절 움직임으로 고장 상태를 추정하고 VLA는 고정한 채 action을 보정해요.
- `F-6` [CAPABLE: Capability-Aware Policy Adaptation via Behavioral Latent Encoding](https://arxiv.org/abs/2610.11971) (2026.10): 관절마다 남은 능력을 online으로 추정해요. 학습에서 뺀 관절이 고장 났을 때 성공률이 24.8%에서 59.3%로 올라요.
- `F-7` [FLARE: A Failure-Aware Framework for Autonomous Correction and Recovery in Visual-Language Robotic Manipulation](https://arxiv.org/abs/2608.26645) (2026.08): 작은 이탈은 다시 시도하고 큰 실패는 reset skill로 환경을 되돌린 뒤 이어가요.
- `F-8` [Future Anchored Verification and Online Recovery for World Action Models](https://arxiv.org/abs/2610.06280) (2026.10): WAM이 예측한 미래와 실제 관측을 비교해 이탈을 찾고 복구해요. LIBERO-Plus 성공률은 72.60%에서 72.98%로 소폭 올라요.

### 5단계. 최신 WAM

가장 최근의 흐름이에요. 새 논문이 계보에서 차지하는 위치가 분명해지면 3단계나 4단계로 옮겨요.

- `5-1` [OpenWAM: An Open Framework for Composable World-Action Models](https://arxiv.org/abs/2610.07922) (2026.10): 구성 요소를 조합할 수 있는 공개 framework예요.
- `5-2` [A Simple World Action Model](https://arxiv.org/abs/2612.07966) (2026.12): frozen visual feature에서 L1 loss만으로 action을 바로 regression해요.
- `5-3` [Next-WAM: Any-to-any World Action Model for Robotic Manipulation](https://arxiv.org/abs/2612.05971) (2026.12): understanding, generation, action expert를 MoT로 묶어요.
- `5-4` [Act by Drawing: Robot Actions as Pixels for World Action Models](https://arxiv.org/abs/2612.32223) (2026.12): action을 video 안의 image tile로 그려서 제어를 video generation으로 바꿔요.

### 6단계. Safe control 접점

예측한 미래를 안전한 제어에 연결해요. VLSA (AEGIS)와 Detecting Is Not Choosing부터 시작해요. safety filter에 넣을 미래 예측은 무엇을 맞혀야 할까요?

- `6-1` [VLSA: VLA Models with Plug-and-Play Safety Constraint Layer](https://arxiv.org/abs/2512.11891) (2025.12): CBF 기반 safety layer를 기존 VLA에 붙여요.
- `6-2` [SafeDojo: Safe Reinforcement Learning for VLA via Interactive World Model](https://arxiv.org/abs/2606.20698) (2026.06): world model 안에서 VLA를 safe RL로 학습해요.
- `6-3` [Detecting Is Not Choosing: What a World Model Needs to Keep a VLA Policy Safe](https://arxiv.org/abs/2611.29553) (2026.11): lookahead safety filter에 어떤 world model이 필요한지 분석해요.
- `6-4` [Noise-Space Safety Corrector for Vision-Language-Action Models](https://arxiv.org/abs/2612.03665) (2026.12): action 하나하나에 safety를 강제하면 deadlock이 생기고 성능이 떨어질 수 있다고 지적해요.
<!-- /LIST -->
