# VLA와 WAM 발전 흐름

마지막 업데이트: 2026-12-31, 논문 90편 (⭐는 핵심 학습 경로)

## 0단계. 지도 그리기

용어와 분류부터 잡아요.

- ⭐ `0-1` [From World Models to World Action Models: A Concise Tutorial for Robotics](https://arxiv.org/abs/2607.00836) (2026.07): WAM을 네 가지 대표 paradigm으로 정리한 입문 tutorial이에요.
- ⭐ `0-2` [Vision-Language-Action Models: A Life-Cycle Survey of Design, Training and Deployment](https://arxiv.org/abs/2611.18372) (2026.11): 설계, 학습, 배포를 함께 다루고 VLA와 WAM도 비교하는 리뷰예요.
- `0-3` [World Action Models: A Survey](https://arxiv.org/abs/2606.20781) (2026.06): substrate, backbone, action coupling, deployment로 WAM을 나눠 설명해요.
- `0-4` [World-Action Models for Robot Learning and Control: A Survey](https://arxiv.org/abs/2609.16074) (2026.09): 로보틱스 관점에서 WAM을 정리한 리뷰예요.
- `0-5` [World Action Models: The Next Frontier in Embodied AI](https://arxiv.org/abs/2605.12090) (2026.05): 미래 state와 action의 joint distribution으로 WAM을 정의해요.
- `0-6` [An Anatomy of Vision-Language-Action Models: From Modules to Milestones and Challenges](https://arxiv.org/abs/2512.11362) (2025.12): module, milestone, challenge 순서로 VLA를 살펴봐요.

## 1단계. 공통 도구

VLA와 WAM이 함께 쓰는 부품을 익혀요. action chunk를 regression 대신 생성 모델로 뽑으면 무엇이 좋을까요?

- ⭐ `1-1` [Diffusion Policy: Visuomotor Policy Learning via Action Diffusion](https://arxiv.org/abs/2303.04137) (2023.03): policy를 action 공간의 conditional denoising으로 표현해요.
- `1-2` [Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware](https://arxiv.org/abs/2304.13705) (2023.04): action을 chunk 단위로 예측해서 쌓이는 오차를 줄여요.
- `1-3` [Flow Matching for Generative Modeling](https://arxiv.org/abs/2210.02747) (2022.10): vector field를 regression해서 생성 모델을 학습해요.
- `1-4` [Scalable Diffusion Models with Transformers](https://arxiv.org/abs/2212.09748) (2022.12): latent diffusion의 backbone을 U-Net에서 transformer로 바꿔요.

## 2단계. VLA 계보

action을 표현하는 방식이 token에서 연속값으로 넓어져요. action expert의 gradient가 VLM backbone으로 흐르면 무엇이 나빠질까요?

- `2-1` [RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control](https://arxiv.org/abs/2307.15818) (2023.07): action을 text token으로 바꿔 VLM과 함께 학습해요. VLA라는 이름이 여기서 나왔어요.
- ⭐ `2-2` [OpenVLA: An Open-Source Vision-Language-Action Model](https://arxiv.org/abs/2406.09246) (2024.06): action 차원마다 256 bin으로 나눠 LLM token으로 예측해요.
- `2-3` [FAST: Efficient Action Tokenization for Vision-Language-Action Models](https://arxiv.org/abs/2501.09747) (2025.01): DCT로 고주파 action을 압축해서 token으로 만들어요.
- ⭐ `2-4` [π0: A Vision-Language-Action Flow Model for General Robot Control](https://arxiv.org/abs/2410.24164) (2024.10): VLM 옆에 flow matching action expert를 붙여요.
- `2-5` [π0.5: a Vision-Language-Action Model with Open-World Generalization](https://arxiv.org/abs/2504.16054) (2025.04): π0를 이어받아 FAST token과 flow matching을 함께 써요.
- `2-6` [Knowledge Insulating Vision-Language-Action Models: Train Fast, Run Fast, Generalize Better](https://arxiv.org/abs/2505.23705) (2025.05): action expert의 gradient가 VLM backbone으로 흐르지 않게 막아요.
- `2-7` [Fine-Tuning Vision-Language-Action Models: Optimizing Speed and Success](https://arxiv.org/abs/2502.19645) (2025.02): parallel decoding, action chunking, L1 regression으로 속도와 성공률을 높여요.
- `2-8` [GR00T N1: An Open Foundation Model for Generalist Humanoid Robots](https://arxiv.org/abs/2503.14734) (2025.03): VLM(System 2)과 DiT(System 1)를 묶은 dual-system이에요.

## World Model 기초

환경을 예측하는 모델로 계획하고 학습하는 방법을 익혀요. 3단계 WAM을 읽기 전에 보면 좋아요. 미래를 pixel로 예측할 때와 latent로 예측할 때 무엇이 달라질까요?

- ⭐ `W-1` [World Models](https://arxiv.org/abs/1803.10122) (2018.03): 환경을 압축해서 예측하는 모델을 먼저 배우고 그 모델이 만든 가상 환경에서 agent를 학습해요.
- `W-2` [Learning Latent Dynamics for Planning from Pixels](https://arxiv.org/abs/1811.04551) (2018.11): pixel에서 latent dynamics를 배우고 latent 공간에서 online planning으로 action을 골라요.
- ⭐ `W-3` [Dream to Control: Learning Behaviors by Latent Imagination](https://arxiv.org/abs/1912.01603) (2019.12): world model이 상상한 latent 궤적 위에서 value의 gradient로 policy를 학습해요.
- `W-4` [DayDreamer: World Models for Physical Robot Learning](https://arxiv.org/abs/2206.14176) (2022.06): Dreamer를 실제 로봇 4대에 적용해 simulator 없이 online으로 학습해요.
- `W-5` [Mastering Diverse Domains through World Models](https://arxiv.org/abs/2301.04104) (2023.01): 하나의 설정으로 150개가 넘는 task를 학습해요.
- `W-6` [TD-MPC2: Scalable, Robust World Models for Continuous Control](https://arxiv.org/abs/2310.16828) (2023.10): decoder가 없는 latent world model 안에서 궤적을 최적화해요. MPC와 RL을 잇는 대표 방법이에요.
- `W-7` [Cosmos World Foundation Model Platform for Physical AI](https://arxiv.org/abs/2501.03575) (2025.01): 대규모 video로 world foundation model을 학습하고 목적에 맞게 post-training해요.
- `W-8` [V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning](https://arxiv.org/abs/2506.09985) (2025.06): pixel 대신 representation을 예측해요. 로봇 video로 post-training한 모델은 planning에도 써요.

## 3단계. WAM 계보

처음에는 video를 먼저 만들었고 이후에는 video와 action을 함께 만들어요. 각 모델에서 action token은 미래 video token을 볼 수 있을까요?

- `3-1` [Learning Universal Policies via Text-Guided Video Generation](https://arxiv.org/abs/2302.00111) (2023.02): video를 먼저 생성하고 inverse dynamics로 action을 뽑아요.
- `3-2` [Video Prediction Policy: A Generalist Robot Policy with Predictive Visual Representations](https://arxiv.org/abs/2412.14803) (2024.12): video diffusion의 내부 representation을 policy의 조건으로 써요.
- ⭐ `3-3` [Unified World Models: Coupling Video and Action Diffusion for Pretraining on Large Robotic Datasets](https://arxiv.org/abs/2504.02792) (2025.04): video와 action에 독립적인 diffusion timestep을 각각 줘요.
- `3-4` [Unified Video Action Model](https://arxiv.org/abs/2503.00200) (2025.03): joint latent를 공유하고 decoding은 나눠요. 그래서 inference에서 video 생성을 건너뛰어요.
- `3-5` [Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning](https://arxiv.org/abs/2601.16163) (2026.01): action, state, value를 latent frame으로 넣어 구조를 그대로 두고 학습해요.
- `3-6` [Causal World Modeling for Robot Control](https://arxiv.org/abs/2601.21998) (2026.01): video와 action token을 하나의 autoregressive sequence에 번갈아 넣어요.
- ⭐ `3-7` [World Action Models are Zero-shot Policies](https://arxiv.org/abs/2602.15922) (2026.02): 14B autoregressive video diffusion을 7Hz closed-loop로 돌려요.
- `3-8` [Unleashing Large-Scale Video Generative Pre-training for Visual Robot Manipulation](https://arxiv.org/abs/2312.13139) (2023.12): video 예측으로 pre-training한 GPT 구조에서 미래 image와 action을 함께 예측해요.
- `3-9` [Prediction with Action: Visual Policy Learning via Joint Denoising Process](https://arxiv.org/abs/2411.18179) (2024.11): DiT 하나로 미래 image와 action을 함께 denoising해요.

## 4단계. 비교와 논쟁

두 계열의 차이와 쟁점을 실험 결과로 확인해요. test time에 미래를 생성해야 하는 조건은 무엇일까요?

- ⭐ `4-1` [Fast-WAM: Do World Action Models Need Test-time Future Imagination?](https://arxiv.org/abs/2603.16666) (2026.03): video는 학습할 때만 쓰고 inference에서는 미래 생성을 건너뛰어요.
- `4-2` [Faster-WAM: Efficient Inference-Time Future Conditioning for Robust World Action Models](https://arxiv.org/abs/2608.04404) (2026.08): 미래 표현을 한 번만 계산해서 다시 써요. LIBERO-Plus 성공률이 Fast-WAM의 49.14%에서 73.57%로 올라요.
- ⭐ `4-3` [What Matters in Designing World Action Models: An Empirical Study](https://arxiv.org/abs/2609.24048) (2026.09): causal 구조, latent, objective를 통제해서 비교해요. ID와 OOD에서 효과가 달라요.
- `4-4` [Do World Action Models Generalize Better than VLAs? A Robustness Study](https://arxiv.org/abs/2603.22078) (2026.03): 시각과 언어를 교란한 조건에서 VLA와 WAM을 비교해요. WAM이 강한 편이지만 다양한 데이터로 학습한 π0.5도 일부 task에서 비슷해요.
- `4-5` [Imagination Needs the Right History: World-Action Models versus VLAs for Long-Horizon Dexterous Bimanual Manipulation](https://arxiv.org/abs/2611.37173) (2026.11): 실제 로봇처럼 frame을 하나씩 받거나 latency까지 반영하면 WAM의 우위가 대부분 사라져요. 로봇을 움직이지 않은 offline 비교예요.
- `4-6` [WAM Beats VLA on Most Tasks in a Controlled Comparison](https://arxiv.org/abs/2612.41454) (2026.12): 같은 action expert와 데이터로 비교하면 WAM이 114개 task 중 62개에서 앞서요. 학습에서 video supervision을 빼면 WAM이 VLA보다 뒤처져요.

## 5단계. 최신 WAM

가장 최근의 흐름이에요. 새 논문이 계보에서 차지하는 위치가 분명해지면 3단계나 4단계로 옮겨요.

- `5-1` [OpenWAM: An Open Framework for Composable World-Action Models](https://arxiv.org/abs/2610.07922) (2026.10): 구성 요소를 조합할 수 있는 공개 framework예요.
- `5-2` [A Simple World Action Model](https://arxiv.org/abs/2612.07966) (2026.12): frozen visual feature에서 L1 loss만으로 action을 바로 regression해요. 학습에서 본 task를 기준으로 한 결과예요.
- `5-3` [Next-WAM: Any-to-any World Action Model for Robotic Manipulation](https://arxiv.org/abs/2612.05971) (2026.12): understanding, generation, action expert를 MoT로 묶어요.
- `5-4` [Act by Drawing: Robot Actions as Pixels for World Action Models](https://arxiv.org/abs/2612.32223) (2026.12): action을 video 안의 image tile로 그려서 제어를 video generation으로 바꿔요.

## Quantization 트랙

tag가 VLA인 논문은 2단계 다음에, WAM인 논문은 4단계 다음에 읽으면 좋아요. BitVLA, QVLA, VLAQuantBench, LoopQ, Q-WAM, LAQ 순서로 시작해요. layer 출력 오차가 작아도 closed-loop 성공률은 왜 떨어질까요?

- `Q-1` [GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers](https://arxiv.org/abs/2210.17323) (2022.10): LLM을 다시 학습하지 않고 layer마다 이차 근사로 오차를 줄이며 3~4-bit로 quantize해요.
- `Q-2` [SVDQuant: Absorbing Outliers by Low-Rank Components for 4-Bit Diffusion Models](https://arxiv.org/abs/2411.05007) (2024.11): outlier를 16-bit low-rank branch로 흡수해서 diffusion 모델을 4-bit로 줄여요.
- `Q-3` [Quantization-Aware Imitation-Learning for Resource-Efficient Robotic Control](https://arxiv.org/abs/2412.01034) (2024.12): imitation learning의 fine-tuning에 quantization을 넣어요. 같은 연구진의 후속 논문 SQIL을 먼저 읽는 편이 좋아요.
- `Q-4` [Saliency-Aware Quantized Imitation Learning for Efficient Robotic Control](https://arxiv.org/abs/2505.15304) (2025.05): 중요한 state의 loss에 가중치를 주는 quantization-aware training이에요. 실제 UR5에서 INT4 성공률이 77%로 원본 79%에 가까워요.
- `Q-5` [BitVLA: 1-bit Vision-Language-Action Models for Robotics Manipulation](https://arxiv.org/abs/2506.07530) (2025.06): BitNet b1.58 위에 만든 ternary {-1, 0, 1} native VLA예요. 메모리 1.4GB로 LIBERO 평균 96.0%를 내지만 처음부터 저비트로 학습해야 해요.
- `Q-6` [QVLA: Not All Channels Are Equal in Vision-Language-Action Model's Quantization](https://arxiv.org/abs/2602.03782) (2026.02): 최종 action이 얼마나 변하는지 보고 channel마다 bit를 나눠요. OpenVLA-OFT의 VRAM을 29.2%로 줄이고 성능은 98.9%를 유지해요.
- `Q-7` [QuantVLA: Scale-Calibrated Post-Training Quantization for Vision-Language-Action Models](https://arxiv.org/abs/2602.20309) (2026.02): 다시 학습하지 않고 language backbone과 DiT action head를 quantize해요. attention projection은 floating point로 남겨요.
- `Q-8` [DA-PTQ: Drift-Aware Post-Training Quantization for Efficient Vision-Language-Action Models](https://arxiv.org/abs/2604.11572) (2026.04): 실행하면서 쌓이는 drift를 고려해 quantize해요. SimplerEnv의 WidowX에서 48.9%로 원본 51.3%에 가깝지만 실제 로봇 실험은 없어요.
- `Q-9` [Mix-QVLA: Task-Evidence-Aware Mixed-Precision Quantization of Vision-Language-Action Models](https://arxiv.org/abs/2606.19565) (2026.06): action 결정을 뒷받침하는 task evidence로 민감도를 재요. LIBERO에서 W4A4가 96.3%를 내요. OpenVLA 계열만 시험했어요.
- `Q-10` [VLAQuantBench: Closed-Loop Evaluation of Post-Training Quantization for Vision-Language-Action Models](https://arxiv.org/abs/2609.25376) (2026.09): 94,574 episode로 layer 범위, 수치 형식, calibration의 상호작용을 재요. 민감한 layer는 모델과 recipe에 따라 달라진다고 봐요.
- `Q-11` [FoldQuantVLA: Native Low-Bit Quantization of Vision-Language-Action Models via Consistent Folding](https://arxiv.org/abs/2609.24433) (2026.09): W4A4를 TensorRT로 실행해 Jetson Orin에서 1.20~1.33배 빨라져요. SmolVLA와 Evo-1에서는 성능이 떨어졌어요.
- `Q-12` [CHASE-VLA: Post-Training Quantization Framework for Vision-Language-Action Models with Chunk-Aware Scale Estimation](https://arxiv.org/abs/2610.02666) (2026.10): 직전 action chunk를 보고 activation scale을 추정해요. π0.5의 W4A4가 LIBERO에서 97.3%로 원본과 비슷해요. simulation 결과만 있어요.
- `Q-13` [QuantWAMs: Calibrating at the Right Granularity for World Action Models](https://arxiv.org/abs/2607.28405) (2026.07): 모델 구조, rollout 분포, task 목적에 맞춰 WAM을 calibration해요. 실제 로봇에서 원본 19/30, quantize한 모델 17/30으로 표본이 작아요.
- `Q-14` [Q-WAM: 4-Bit Quantization of World Action Models with Action-Subspace Protection](https://arxiv.org/abs/2609.33269) (2026.09): rounding 오차가 action에 주는 영향을 Gramian으로 재고 민감한 방향을 보호해요. RoboTwin에서 원본과의 차이가 1.1%p 이내예요.
- `Q-15` [Predict Before You Deploy: Offline Prediction of Quantization-Induced Task Degradation for World Action Models](https://arxiv.org/abs/2609.19441) (2026.09): 고정된 관측에서 action 편차를 재서 배포해도 될지 미리 판단해요. 28개 설정 중 21개를 판정했고 모두 실제 결과와 맞았어요.
- `Q-16` [Don't Lose the Future: Latent-Aware 4-Bit Quantization of World Action Models](https://arxiv.org/abs/2611.25614) (2026.11): action 경로를 보호해도 남는 오차는 손상된 미래 latent에서 온다고 봐요. 실제 로봇에서 47.0%로 원본 52.0%보다 조금 낮아요.
- `Q-17` [Quantization for Action, Execution for Deployment: Joint Precision and Execution Selection for World Action Models](https://arxiv.org/abs/2611.30195) (2026.11): bit 배분과 실행 방식을 함께 골라요. 15개 workload에서 replay 속도가 중앙값 2.36배예요. 속도는 로봇이 아니라 GPU에서 쟀어요.
- `Q-18` [Quantizing in the Loop: Drift-Aware Ultra-Low-Bit Vision-Language-Action Models](https://arxiv.org/abs/2611.30178) (2026.11): 저비트 VLA가 closed-loop에서 무너지는 원인을 calibration에 없던 state와 어긋난 readout에서 찾아요. 실제 로봇에서 2-bit가 58/75, 원본이 59/75예요.
- `Q-19` [Recovering Low-Bit Failures in Vision-Language-Action Policies via Quantization-Conditioned Reinforcement Learning](https://arxiv.org/abs/2610.15675) (2026.10): 실제 로봇 4,050회 실험에서 QAT도 긴 작업과 시각 변화에서는 원본보다 뒤처져요. 남은 격차는 RL로 줄여요.
- `Q-20` [Bit-Flip Attacks on Vision-Language-Action Models: Action-Decoding Architecture Shapes the Vulnerability](https://arxiv.org/abs/2608.15475) (2026.08): INT8 weight에서 골라낸 bit 3개만 뒤집어도 성공률이 88%에서 0%로 떨어져요. quantize한 모델의 메모리 고장을 다뤄 fault tolerance와도 이어져요.

## Fault tolerance 트랙

실패 감지(F-1~F-4), 관절 고장 적응(F-5, F-6), 실패 복구(F-7, F-8)로 나눠 읽어요. 관절 고장과 작업 실패는 원인이 달라서 대응도 달라요. SAFE, RESCUE, CAPABLE, FLARE 순서로 시작해요. quantize한 모델의 메모리 고장은 Q-20에서 다뤄요. 실패를 일찍 감지해도 복구하지 못하는 상황은 언제일까요?

- `F-1` [Unpacking Failure Modes of Generative Policies: Runtime Monitoring of Consistency and Progress](https://arxiv.org/abs/2410.04640) (2024.10): 실패를 불안정한 action과 진행 정체로 나눠 서로 다른 detector로 찾아요. VLM 질의가 평균 14초라 느려요.
- `F-2` [SAFE: Multitask Failure Detection for Vision-Language-Action Models](https://arxiv.org/abs/2506.09937) (2025.06): VLA 내부 feature로 처음 보는 task의 실패도 찾아요. 처음 보는 task의 ROC-AUC는 평균 78.00이고 실제 로봇에서는 64.16이에요.
- `F-3` [Foresight: Failure Detection for Long-Horizon Robotic Manipulation with Action-Conditioned World Model Latents](https://arxiv.org/abs/2606.23085) (2026.06): world model의 latent로 긴 작업의 실패를 찾아요. policy 내부를 보지 않아도 되지만 질의마다 약 183ms가 걸려요.
- `F-4` [RESCUE: Is This Alarm Worth Acting On? Counterfactual Evaluation of VLA Runtime Monitors](https://arxiv.org/abs/2610.13516) (2026.10): 경보대로 개입했을 때 결과가 나아지는지 평가해요. 진행 정체 경보는 개입하지 않을 때보다 비용이 더 들었어요. simulation 결과예요.
- `F-5` [Uncovering Vulnerability of Vision-Language-Action Models under Joint-Level Physical Faults](https://arxiv.org/abs/2606.10501) (2026.06): 관절 고장을 추정하고 VLA는 고정한 채 action을 보정해요. 관절이 잠겼을 때 π0.5의 성공률이 48.4%에서 55.2%로 올라요.
- `F-6` [CAPABLE: Capability-Aware Policy Adaptation via Behavioral Latent Encoding](https://arxiv.org/abs/2610.11971) (2026.10): 관절마다 남은 능력을 online으로 추정해요. 학습에서 뺀 관절이 잠겨도 성공률이 24.8%에서 59.3%로 올라요. 관절 출력이 일부만 떨어지는 고장에는 이점이 없어요.
- `F-7` [FLARE: A Failure-Aware Framework for Autonomous Correction and Recovery in Visual-Language Robotic Manipulation](https://arxiv.org/abs/2608.26645) (2026.08): 작은 이탈은 다시 시도하고 큰 실패는 reset skill로 환경을 되돌린 뒤 이어가요. 평균 성공률은 84.0%로 π0.5의 72.2%보다 높아요.
- `F-8` [Future Anchored Verification and Online Recovery for World Action Models](https://arxiv.org/abs/2610.06280) (2026.10): WAM이 예측한 미래와 실제 관측을 비교해 이탈을 찾고 복구해요. LIBERO-Plus 성공률은 72.60%에서 72.98%로 소폭 올라요.

## 6단계. Safe control 트랙

필터는 실행 직전에 action을 고치고 계획은 안전한 궤적을 찾아요. 학습은 제약을 policy에 넣어요. CBF 계열은 VLSA (AEGIS), Barrier Enhanced Flow Matching, CRISP 순서로, 나머지는 SafeVLA, Latent Safety Filter, WMPSF, Detecting Is Not Choosing 순서로 시작해요. 안전을 보장한다는 주장은 어떤 가정 위에 서 있을까요?

- `6-1` [VLSA: Vision-Language-Action Models with Plug-and-Play Safety Constraint Layer](https://arxiv.org/abs/2512.11891) (2025.12): CBF 기반 safety layer를 기존 VLA에 붙여요. 충돌 회피율이 18.7%에서 77.9%로 오르지만 end-effector만 보호하고 인식이 정확하다고 가정해요.
- `6-2` [SafeDojo: Safe Reinforcement Learning for VLA via Interactive World Model](https://arxiv.org/abs/2606.20698) (2026.06): world model 안에서 VLA를 safe RL로 학습해요. Level I에서는 SafeVLA보다 8.25%p 앞서고 처음 보는 Level II에서는 비슷해요.
- `6-3` [Detecting Is Not Choosing: What a World Model Needs to Keep a VLA Policy Safe](https://arxiv.org/abs/2611.29553) (2026.11): 위험을 잘 감지하는 모델도 안전한 후보를 고르는 데는 약했어요. 정확한 simulator를 쓰면 안전 비율이 11.5~30.8%p 올라요. simulation 결과예요.
- `6-4` [Noise-Space Safety Corrector for Vision-Language-Action Models](https://arxiv.org/abs/2612.03665) (2026.12): action 대신 생성 전 noise를 고쳐 제약을 지켜요. SafeLIBERO에서 안전하게 성공한 비율이 66%로 VLSA의 55%보다 높아요. 장애물 위치를 안다고 가정해요.
- `6-5` [SafeVLA: Towards Safety Alignment of Vision-Language-Action Model via Constrained Learning](https://arxiv.org/abs/2503.03480) (2025.03): 안전을 constrained RL의 비용 제약으로 넣어 VLA를 학습해요. FLaRe보다 누적 비용이 83.58% 줄어요. 주요 결과는 simulation이에요.
- `6-6` [Generalizing Safety Beyond Collision-Avoidance via Latent-Space Reachability Analysis](https://arxiv.org/abs/2502.00935) (2025.02): world model의 latent 공간에서 HJ reachability를 풀어 쏟기처럼 식으로 쓰기 어려운 실패를 막아요. 안전을 수학적으로 보장하지는 않아요.
- `6-7` [How to Train Your Latent Control Barrier Function: Smooth Safety Filtering Under Hard-to-Model Constraints](https://arxiv.org/abs/2511.18606) (2025.11): latent value function을 매끄럽게 만들어 CBF filter에 써요. 실제 로봇의 작업 성공률이 38%에서 80%로 올라요. 안전을 수학적으로 보장하지는 않아요.
- `6-8` [World Model Predictive Safety Filtering](https://arxiv.org/abs/2612.06735) (2026.12): world model의 rollout을 predictive safety filter의 예측 모델로 써요. 실제 로봇의 실패율이 51.9%에서 25.9%로 줄지만 학습한 모델에서는 안전을 수학적으로 보장하지 못해요.
- `6-9` [Pixels to Proofs: Probabilistically-Safe Latent World Model Control via Parallel Conformal Robust MPC](https://arxiv.org/abs/2606.15594) (2026.06): latent world model 위에서 robust MPC로 안전한 궤적을 계획해요. calibration과 실행 조건이 같다는 가정에서 안전을 확률적으로 보장해요. robust planner는 실제 로봇에서 시험하지 않았어요.
- `6-10` [WAtcher: Watching Ahead for Safe Robotic Manipulation with Efficient World-Action Models](https://arxiv.org/abs/2611.34124) (2026.11): WAM이 상상한 미래에서 action chunk의 위험을 점수로 매기고 위험하면 물러나요. 실제 로봇 성공률은 74.0%로 π0.5의 59.5%보다 높아요.
- `6-11` [SafeVLA-Bench: A Benchmark for the Success-Safety Gap in Vision-Language-Action Models](https://arxiv.org/abs/2606.00773) (2026.06): 성공한 실행 안에 숨은 안전 위반을 재요. LIBERO에서 평균 성공률이 90%를 넘는 policy 15개도 실행의 18~28%가 안전하지 않았어요.
- `6-12` [PaCo-VLA: Passivity-Shielded Compliance Prior for Contact-Rich Vision-Language-Action Manipulation](https://arxiv.org/abs/2606.00515) (2026.06): VLA의 출력을 그대로 실행하지 않고 제안으로만 받아요. 접촉할 때의 에너지는 passivity와 energy tank로 제한해요. 순간적인 힘까지 제한하지는 않아요.
- `6-13` [Safe Vision Language Action Models via Barrier Enhanced Flow Matching](https://arxiv.org/abs/2607.29569) (2026.07): denoising 과정에 CBF를 넣어 처음부터 안전한 action chunk를 만들어요. 로봇 팔 2종에서 안전 비율이 100%였지만 방법마다 20번 정도만 시험했어요.
- `6-14` [ActSafeGuard: Differentiable and Training-Aligned Constraint Enforcement for Flow-Matching Policies](https://arxiv.org/abs/2609.11697) (2026.09): 미분 가능한 제약 layer를 flow matching에 넣고 함께 학습해요. 관절 위치와 속도 제한은 매 step 지키지만 장애물 충돌은 다루지 않아요. π0.5와 Fast-WAM에 써요.
- `6-15` [Multi-Link Safety Filtering for VLA Policies Around Moving Hazards](https://arxiv.org/abs/2609.40007) (2026.09): gripper부터 forearm까지 CBF로 보호하고 움직이는 장애물을 추적해요. 충돌률이 65.6%에서 27.3%로 줄지만 움직이는 장애물에서는 안전을 증명하지 못해요.
- `6-16` [Beyond the Executed Prefix: Risk-Aware Full-Chunk Optimization for Robotic Manipulation](https://arxiv.org/abs/2612.13380) (2026.12): 아직 실행하지 않은 action까지 보고 위험을 줄인 뒤 첫 명령을 CBF로 걸러요. 움직이는 장애물에서 안전하게 완료한 비율이 CBF만 쓸 때의 51.7%에서 71.0%로 올라요. 장애물 위치를 안다고 가정해요.
- `6-17` [PhysBarrier-WM: Division-Free Polytope Control Barriers, Stateless Antithetic Dithering, and Structure-Preserving Online World Models](https://arxiv.org/abs/2612.41052) (2026.12): 4-bit rollout의 quantization 편향을 dither로 줄여요. 반올림 오차까지 여유로 잡은 CBF filter로 action을 고쳐요. 증명은 선형화한 모델에서만 성립하고 초록에 나온 결과는 모두 simulation이에요.
