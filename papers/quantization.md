# Quantization 발전 흐름

마지막 업데이트: 2026-12-31, 논문 54편 (⭐는 핵심 학습 경로)

## 0단계. 지도 그리기

용어와 기본 수식부터 잡아요. scale, zero-point, granularity는 각각 무엇을 정할까요?

- ⭐ `0-1` [A Survey of Quantization Methods for Efficient Neural Network Inference](https://arxiv.org/abs/2103.13630) (2021.03): quantization의 기본 개념과 방법을 정리한 리뷰예요. 용어를 익히기에 좋아요.
- ⭐ `0-2` [A White Paper on Neural Network Quantization](https://arxiv.org/abs/2106.08295) (2021.06): PTQ와 QAT를 실제로 적용하는 순서를 설명해요.
- ⭐ `0-3` [Quantization and Training of Neural Networks for Efficient Integer-Arithmetic-Only Inference](https://arxiv.org/abs/1712.05877) (2017.12): 정수 연산만으로 inference하는 방식과 이에 맞춘 학습 방법을 함께 제안해요.
- `0-4` [A Survey of Large Language Model Quantization: Representation, Optimization, System, Evaluation, Application and Frontier](https://arxiv.org/abs/2612.04985) (2026.12): LLM quantization을 표현, 최적화, 시스템, 평가까지 나눠 정리해요.
- `0-5` [A Target-Centric Survey of Quantization-Aware Training](https://arxiv.org/abs/2608.29667) (2026.08): 무엇을 quantize하는지에 따라 QAT를 분류해요.
- `0-6` [Low-Precision Training of Large Language Models: Methods, Challenges, and Opportunities](https://arxiv.org/abs/2505.01043) (2025.05): LLM의 저정밀도 학습 방법을 숫자 형식별로 정리해요.

## 1단계. PTQ 계보

다시 학습하지 않고 줄여요. 큰 모델에서는 outlier를 어떻게 다루는지에 따라 방법이 나뉘어요. outlier를 따로 빼는 방법과 회전으로 퍼뜨리는 방법은 무엇이 다를까요?

- `1-1` [Data-Free Quantization Through Weight Equalization and Bias Correction](https://arxiv.org/abs/1906.04721) (2019.06): 데이터 없이 weight 범위를 맞추고 bias를 보정해서 quantize해요.
- `1-2` [Up or Down? Adaptive Rounding for Post-Training Quantization](https://arxiv.org/abs/2004.10568) (2020.04): 가장 가까운 값으로 반올림하는 대신 올릴지 내릴지를 최적화해요.
- `1-3` [BRECQ: Pushing the Limit of Post-Training Quantization by Block Reconstruction](https://arxiv.org/abs/2102.05426) (2021.02): block 단위로 출력을 복원하며 rounding을 최적화해요.
- ⭐ `1-4` [LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale](https://arxiv.org/abs/2208.07339) (2022.08): 큰 activation은 16-bit로 따로 계산하고 나머지를 8-bit로 처리해요.
- ⭐ `1-5` [GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers](https://arxiv.org/abs/2210.17323) (2022.10): LLM을 다시 학습하지 않고 layer마다 이차 근사로 오차를 줄이며 3~4-bit로 quantize해요.
- ⭐ `1-6` [SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models](https://arxiv.org/abs/2211.10438) (2022.11): activation의 outlier를 weight 쪽으로 옮겨 둘 다 8-bit로 quantize해요.
- ⭐ `1-7` [AWQ: Activation-aware Weight Quantization for LLM Compression and Acceleration](https://arxiv.org/abs/2306.00978) (2023.06): activation을 보고 중요한 weight channel을 골라 보호해요.
- `1-8` [QuIP#: Even Better LLM Quantization with Hadamard Incoherence and Lattice Codebooks](https://arxiv.org/abs/2402.04396) (2024.02): Hadamard 변환과 lattice codebook으로 2-bit까지 낮춰요.
- ⭐ `1-9` [QuaRot: Outlier-Free 4-Bit Inference in Rotated LLMs](https://arxiv.org/abs/2404.00456) (2024.04): 회전으로 outlier를 퍼뜨려 weight, activation, KV cache를 모두 4-bit로 줄여요.
- `1-10` [SpinQuant: LLM quantization with learned rotations](https://arxiv.org/abs/2405.16406) (2024.05): 무작위 회전 대신 학습한 회전을 써요.
- `1-11` [KIVI: A Tuning-Free Asymmetric 2bit Quantization for KV Cache](https://arxiv.org/abs/2402.02750) (2024.02): KV cache의 key와 value를 다른 방식으로 나눠 2-bit로 줄여요.
- `1-12` [TurboQuant: Online Vector Quantization with Near-optimal Distortion Rate](https://arxiv.org/abs/2504.19874) (2025.04): online vector quantization으로 이론 하한에 가까운 왜곡을 보여요. KV cache는 channel당 3.5 bit에서 품질이 그대로라고 보고해요.

## 2단계. QAT와 1-bit 계보

학습하면서 quantization 오차에 적응해요. rounding은 미분할 수 없는데 gradient를 어떻게 흘려보낼까요?

- `2-1` [BinaryConnect: Training Deep Neural Networks with binary weights during propagations](https://arxiv.org/abs/1511.00363) (2015.11): forward와 backward에서 weight를 두 값으로 제한하고 update는 실수 weight에 쌓아요.
- ⭐ `2-2` [Learned Step Size Quantization](https://arxiv.org/abs/1902.08153) (2019.02): quantizer의 step size를 weight와 함께 학습해요.
- `2-3` [LLM-QAT: Data-Free Quantization Aware Training for Large Language Models](https://arxiv.org/abs/2305.17888) (2023.05): 원본 모델이 만든 문장으로 LLM을 QAT해요. KV cache도 함께 quantize해요.
- `2-4` [QLoRA: Efficient Finetuning of Quantized LLMs](https://arxiv.org/abs/2305.14314) (2023.05): 4-bit로 줄인 모델은 고정하고 LoRA adapter만 학습해요.
- `2-5` [BitNet: Scaling 1-bit Transformers for Large Language Models](https://arxiv.org/abs/2310.11453) (2023.10): 1-bit weight를 쓰는 BitLinear로 LLM을 처음부터 학습해요.
- ⭐ `2-6` [The Era of 1-bit LLMs: All Large Language Models are in 1.58 Bits](https://arxiv.org/abs/2402.17764) (2024.02): 모든 weight를 {-1, 0, 1}로 제한한 LLM이에요.
- `2-7` [BitNet b1.58 2B4T Technical Report](https://arxiv.org/abs/2504.12285) (2025.04): 2B 규모의 ternary LLM을 4T token으로 학습하고 weight를 공개해요.
- `2-8` [EfficientQAT: Efficient Quantization-Aware Training for Large Language Models](https://arxiv.org/abs/2407.11062) (2024.07): block별 학습 뒤에 step size만 전체로 학습해요. 2-bit Llama-2-70B를 GPU 한 장으로 41시간 만에 만들어요.

## 3단계. FP4 학습

4-bit 부동소수점 형식으로 처음부터 학습하거나 QAT를 해요. gradient를 quantize하면 학습이 왜 불안정해질까요?

- `3-1` [Microscaling Data Formats for Deep Learning](https://arxiv.org/abs/2310.10537) (2023.10): block마다 scale 하나를 함께 쓰는 MX 형식을 제안해요. MXFP4가 여기서 나왔어요.
- `3-2` [FP4 All the Way: Fully Quantized Training of LLMs](https://arxiv.org/abs/2505.19115) (2025.05): weight, activation, gradient를 모두 FP4로 두고 7B 모델을 학습해요. BF16과 비슷한 성능을 보고해요.
- ⭐ `3-3` [Pretraining Large Language Models with NVFP4](https://arxiv.org/abs/2509.25149) (2025.09): NVFP4로 12B 모델을 10T token까지 학습해요. FP8과 비슷한 loss와 정확도를 보고해요.
- `3-4` [Quartet II: Accurate LLM Pre-Training in NVFP4 by Improved Unbiased Gradient Estimation](https://arxiv.org/abs/2601.22813) (2026.01): 편향이 없고 오차가 작은 gradient quantizer로 forward와 backward를 모두 NVFP4로 학습해요. 1.9B까지 확인했어요.
- `3-5` [Pretraining large language models with MXFP4 on Native FP4 Hardware](https://arxiv.org/abs/2605.09825) (2026.05): FP4를 어디에 쓰느냐에 따라 수렴이 어떻게 달라지는지 비교해요. weight gradient를 quantize할 때 손실이 가장 커요. 모델 하나로 한 실험이에요.
- `3-6` [ReQAT: Achieving Full-Precision Reasoning Accuracy with 4-bit Floating-Point Quantization-Aware Training](https://arxiv.org/abs/2606.15682) (2026.06): reasoning 모델을 NVFP4 W4A4와 4-bit KV cache로 QAT해요. AIME에서 PTQ는 50.13%, ReQAT는 65.94%예요.
- `3-7` [What Matters for NVFP4 Training? A Comparative Study of Low-Precision Pretraining Recipes](https://arxiv.org/abs/2610.24343) (2026.10): NVFP4 학습 recipe를 1T token까지 비교해요. 8B 모델에서 모든 layer를 quantize하면 발산해서 마지막 15%는 BF16으로 남겨요.
- `3-8` [What the Loss Curve Misses: FP4 Pretraining Slows the Acquisition of Rare Facts](https://arxiv.org/abs/2611.12832) (2026.11): loss가 비슷해도 NVFP4는 드문 사실을 외우는 데 1.3~1.5배 더 많은 노출이 필요해요. 100M 이하 모델과 emulation으로 확인했어요.

## 4단계. Diffusion

timestep마다 activation 분포가 달라지는 문제를 다뤄요. denoising을 반복하면 quantization 오차는 어떻게 쌓일까요?

- `4-1` [Q-Diffusion: Quantizing Diffusion Models](https://arxiv.org/abs/2302.04304) (2023.02): timestep별 분포를 반영한 calibration으로 diffusion model을 4-bit로 줄여요.
- `4-2` [PTQ4DiT: Post-training Quantization for Diffusion Transformers](https://arxiv.org/abs/2405.16005) (2024.05): DiT에서 channel과 timestep에 따라 달라지는 값의 범위를 다뤄요.
- `4-3` [ViDiT-Q: Efficient and Accurate Quantization of Diffusion Transformers for Image and Video Generation](https://arxiv.org/abs/2406.02540) (2024.06): image와 video를 만드는 DiT에 맞춘 PTQ예요.
- `4-4` [SVDQuant: Absorbing Outliers by Low-Rank Components for 4-Bit Diffusion Models](https://arxiv.org/abs/2411.05007) (2024.11): outlier를 16-bit low-rank branch로 흡수해서 diffusion 모델을 4-bit로 줄여요.

## 5단계. 평가와 scaling

몇 bit가 적당한지, 정확도 말고 무엇을 봐야 하는지 확인해요. 정확도가 같아도 달라지는 것은 무엇일까요?

- `5-1` [The case for 4-bit precision: k-bit Inference Scaling Laws](https://arxiv.org/abs/2212.09720) (2022.12): 35,000번 넘게 실험해 전체 bit 수가 같으면 4-bit가 거의 항상 유리하다고 보고해요.
- `5-2` [Scaling Laws for Precision](https://arxiv.org/abs/2411.04330) (2024.11): 많은 데이터로 학습한 모델일수록 PTQ 손실이 커져요. 465번이 넘는 학습으로 식을 맞췄어요.
- `5-3` ["Give Me BF16 or Give Me Death"? Accuracy-Performance Trade-Offs in LLM Quantization](https://arxiv.org/abs/2411.02355) (2024.11): LLM을 배포할 때의 정확도와 속도를 형식별로 비교해요. W4A16과 W8A8이 각각 언제 유리한지 알려줘요.
- `5-4` [Quantization Inflates Reasoning: Token Inflation as a Hidden Cost of Low-Bit Reasoning Models](https://arxiv.org/abs/2606.25519) (2026.06): 저비트 reasoning 모델은 답을 내기까지 token을 더 많이 써요. 정확도만 보면 이 비용을 놓쳐요.

## World Model과 policy 트랙

quantize한 모델을 계획과 제어에 쓸 때를 다뤄요. QuantWM, Dithered World Models, WM-Quant, Planning Recovery 순서로 시작해요. VLA와 WAM quantization은 VLA/WAM 페이지에서 더 자세히 볼 수 있어요. 한 step 예측 오차가 작아도 계획은 왜 실패할까요?

- `P-1` [An Empirical Study of World Model Quantization](https://arxiv.org/abs/2602.02110) (2026.02): DINO-WM에 PTQ 5종을 적용해 계획 성공률을 재요. encoder를 quantize하면 계획을 더 반복해도 회복하지 못해요. 환경 2개로 한 실험이에요.
- `P-2` [Planners Exploit Deterministic Error: Dithered Low-Bit World Models](https://arxiv.org/abs/2611.11780) (2026.11): MPPI와 CEM은 똑같이 되풀이되는 rounding 오차에 맞춰 최적화하다가 계획에 실패해요. 반복마다 dither를 바꾸면 성공률 하락이 절반 이상 줄어요. 실제 로봇 실험은 없어요.
- `P-3` [WM-Quant: Rollout-Aware Post-Training Quantization for JEPA-Style World Models](https://arxiv.org/abs/2611.21882) (2026.11): MPC rollout에서 쌓이는 오차를 고려해 quantize해요. LeWM PushT의 W4A4 성공률이 20.0%에서 81.3%로 올라요.
- `P-4` [Rethinking Planning Recovery in Quantized Latent World Models](https://arxiv.org/abs/2611.40265) (2026.11): 4-bit World Model의 계획 성능을 되살리는 조건을 분석해요. C-JEPA의 성공률이 37.7%에서 85.0%로 올라요. weight만 quantize했어요.
- `P-5` [BitVLA: 1-bit Vision-Language-Action Models for Robotics Manipulation](https://arxiv.org/abs/2506.07530) (2025.06): BitNet b1.58 위에 만든 ternary {-1, 0, 1} native VLA예요. 메모리 1.4GB로 LIBERO 평균 96.0%를 내지만 처음부터 저비트로 학습해야 해요.
- `P-6` [VLAQuantBench: Closed-Loop Evaluation of Post-Training Quantization for Vision-Language-Action Models](https://arxiv.org/abs/2609.25376) (2026.09): 94,574 episode로 layer 범위, 수치 형식, calibration의 상호작용을 재요. 민감한 layer는 모델과 recipe에 따라 달라진다고 봐요.
- `P-7` [Q-WAM: 4-Bit Quantization of World Action Models with Action-Subspace Protection](https://arxiv.org/abs/2609.33269) (2026.09): rounding 오차가 action에 주는 영향을 Gramian으로 재고 민감한 방향을 보호해요. RoboTwin에서 원본과의 차이가 1.1%p 이내예요.

## 검증과 제어 트랙

quantize한 network가 안전 조건을 지키는지 증명해요. Bit-Exact Verification, Finite-Precision Safe Control, MonDEQ Certificate 순서로 시작해요. quantization 오차를 어떤 외란으로 봐야 closed-loop 보장이 유지될까요?

- `V-1` [Scalable Verification of Quantized Neural Networks (Technical Report)](https://arxiv.org/abs/2012.08185) (2020.12): rounding까지 그대로 반영한 검증이 PSPACE-hard임을 보이고 SMT 검증을 빠르게 만들어요. 작은 분류 network로 시험했어요.
- `V-2` [Neural Network Compression of ACAS Xu Early Prototype is Unsafe: Closed-Loop Verification through Quantized State Backreachability](https://arxiv.org/abs/2201.06626) (2022.01): 상태를 격자로 quantize해 closed-loop 안전을 검증해요. weight quantization은 다루지 않아요. 원래 network에서도 충돌을 찾았어요.
- `V-3` [Towards Efficient Verification of Quantized Neural Networks](https://arxiv.org/abs/2312.12679) (2023.12): integer linear programming에 휴리스틱 탐색과 bound propagation을 더해 quantize한 network를 검증해요.
- `V-4` [Of Good Demons and Bad Angels: Guaranteeing Safe Control under Finite Precision](https://arxiv.org/abs/2507.22760) (2025.07): 센서, 구동, 계산의 유한 정밀도 오차가 있어도 무한 시간 안전을 보장해요. 이미 증명된 안전 영역이 있어야 해요.
- `V-5` [Quantization Robustness of Monotone Operator Equilibrium Networks](https://arxiv.org/abs/2603.10562) (2026.03): weight 변화량 하나만 확인하면 수렴이 유지되는지 보장하는 조건을 줘요. MNIST로만 시험했고 closed-loop 제어는 후속 과제예요.
