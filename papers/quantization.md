# Quantization 발전 흐름

마지막 업데이트: 2026-12-31, 논문 93편 (⭐는 핵심 학습 경로)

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

## Mixed-precision 트랙

layer마다 다른 bit를 줘요. SQNR Bit Allocation, HAWQ, Q-Palette, Layerwise Error Attribution 순서로 시작해요. 어느 layer가 민감한지 실험 없이 계산할 수 있을까요?

- `M-1` [Fixed Point Quantization of Deep Convolutional Networks](https://arxiv.org/abs/1511.06393) (2015.11): layer마다 신호 대 quantization 잡음비(SQNR)를 맞춰 bit를 나눠요. 같은 bit를 쓸 때보다 모델 크기가 20% 넘게 줄어요.
- `M-2` [Mixed Precision Training](https://arxiv.org/abs/1710.03740) (2017.10): FP16으로 계산하고 FP32 weight에 update를 쌓아요. 작은 gradient가 사라지지 않게 loss scaling을 써요.
- `M-3` [Adaptive Quantization for Deep Neural Network](https://arxiv.org/abs/1712.01048) (2017.12): layer별 quantization 오차가 정확도에 주는 영향을 식으로 재고 최적 bit를 정해요.
- `M-4` [HAQ: Hardware-Aware Automated Quantization with Mixed Precision](https://arxiv.org/abs/1811.08886) (2018.11): hardware의 latency와 energy를 직접 받아 RL로 layer별 bit를 찾아요.
- `M-5` [Mixed Precision Quantization of ConvNets via Differentiable Neural Architecture Search](https://arxiv.org/abs/1812.00090) (2018.12): bit 선택을 gradient로 푸는 architecture search 문제로 바꿔요.
- `M-6` [HAWQ: Hessian AWare Quantization of Neural Networks with Mixed-Precision](https://arxiv.org/abs/1905.03696) (2019.05): Hessian의 가장 큰 고유값이 큰 layer에 bit를 더 줘요.
- `M-7` [Mixed Precision DNNs: All you need is a good parametrization](https://arxiv.org/abs/1905.11452) (2019.05): step size와 dynamic range를 학습하면 bit 수가 따라 정해져요. bit 수를 직접 학습하는 것보다 안정적이에요.
- `M-8` [HAWQ-V2: Hessian Aware trace-Weighted Quantization of Neural Networks](https://arxiv.org/abs/1911.03852) (2019.11): Hessian 고유값의 평균이 더 나은 민감도 지표임을 보이고 bit를 자동으로 골라요.
- `M-9` [HAWQV3: Dyadic Neural Network Quantization](https://arxiv.org/abs/2011.10680) (2020.11): 정수 연산만 쓰면서 latency 같은 제약 안에서 INT4와 INT8을 섞어요.
- `M-10` [OMPQ: Orthogonal Mixed Precision Quantization](https://arxiv.org/abs/2109.07865) (2021.09): network의 직교성을 대리 지표로 써서 반복 탐색 없이 linear programming으로 bit를 정해요.
- `M-11` [Mixed-Precision Quantization for Deep Vision Models with Integer Quadratic Programming](https://arxiv.org/abs/2307.05657) (2023.07): layer끼리 오차가 서로 영향을 주는 것까지 재서 bit를 나눠요.
- `M-12` [SliM-LLM: Salience-Driven Mixed-Precision Quantization for Large Language Models](https://arxiv.org/abs/2405.14917) (2024.05): LLM에서 중요한 weight가 모인 group에 bit를 더 줘요.
- `M-13` [Radio: Rate-Distortion Optimization for Large Language Model Compression](https://arxiv.org/abs/2505.03031) (2025.05): LLM quantization을 rate-distortion 최적화로 풀어요. 원하는 모델 크기나 정확도에 맞출 수 있어요.
- `M-14` [Q-Palette: Fractional-Bit Quantizers Toward Optimal Bit Allocation for Efficient LLM Deployment](https://arxiv.org/abs/2509.20214) (2025.09): weight가 Gaussian에 가깝다고 보고 최적 bit 배분을 닫힌 식으로 구해요. 소수점 bit를 쓰는 quantizer로 이론값과의 차이를 줄여요.
- `M-15` [dMX: Differentiable Mixed-Precision Assignment for Low-Precision Floating-Point Formats](https://arxiv.org/abs/2606.04115) (2026.06): layer마다 MXFP4와 MXFP8 가운데 무엇을 쓸지 학습해요. 1~2B 모델로만 시험했어요.
- `M-16` [Mix-QVLA: Task-Evidence-Aware Mixed-Precision Quantization of Vision-Language-Action Models](https://arxiv.org/abs/2606.19565) (2026.06): action 결정을 뒷받침하는 task evidence로 민감도를 재요. LIBERO에서 W4A4가 96.3%를 내요. OpenVLA 계열만 시험했어요.
- `M-17` [MixQuant: Adaptive Mixed-Precision Quantization for Large Language Models](https://arxiv.org/abs/2607.23047) (2026.07): 앞 layer의 bit에 따라 달라지는 뒤 layer의 민감도를 반영해요. 한 번 calibration하면 여러 메모리 예산에 쓸 수 있어요.
- `M-18` [Layerwise Error Attribution for Fast and Robust Mixed-Precision Post-Training Quantization](https://arxiv.org/abs/2610.09877) (2026.10): layer별 오차의 확률적 상한을 구하고 그 값으로 bit를 나눠요. 비교 방법보다 28~2,570배 빨라요. weight만 quantize했어요.
- `M-19` [Mixed Precision Scaling Laws for Quantized Pretraining](https://arxiv.org/abs/2610.17637) (2026.10): forward와 backward의 정밀도를 나눠 loss를 예측해요. 계산 예산이 클수록 더 높은 정밀도가 유리하다고 봐요. 0.9B 이하 모델로 확인했어요.
- `M-20` [Quantize by Doing: Task-Guided Mixed-Precision Quantization of Vision-Language-Action Models](https://arxiv.org/abs/2610.38661) (2026.10): layer 묶음의 bit를 하나씩 낮추고 closed-loop 성공률이 유지될 때만 받아들여요. LIBERO에서는 원본에 가깝지만 실제 로봇의 π0.5는 6번 모두 실패했어요.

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

## Guarantee 트랙

quantize한 뒤에도 성립하는 보장을 다뤄요. Robust Error Bounds, QEBVerif, Aster, Nexus, Finite-Precision Safe Control 순서로 시작해요. 앞의 셋은 network의 출력 오차를, 뒤의 둘은 closed-loop 안전을 봐요. network의 출력 오차가 작으면 closed-loop도 안전할까요?

- `V-1` [Scalable Verification of Quantized Neural Networks (Technical Report)](https://arxiv.org/abs/2012.08185) (2020.12): rounding까지 그대로 반영한 검증이 PSPACE-hard임을 보이고 SMT 검증을 빠르게 만들어요. 작은 분류 network로 시험했어요.
- `V-2` [Neural Network Compression of ACAS Xu Early Prototype is Unsafe: Closed-Loop Verification through Quantized State Backreachability](https://arxiv.org/abs/2201.06626) (2022.01): 상태를 격자로 quantize해 closed-loop 안전을 검증해요. weight quantization은 다루지 않아요. 원래 network에서도 충돌을 찾았어요.
- `V-3` [Towards Efficient Verification of Quantized Neural Networks](https://arxiv.org/abs/2312.12679) (2023.12): integer linear programming에 휴리스틱 탐색과 bound propagation을 더해 quantize한 network를 검증해요.
- `V-4` [Of Good Demons and Bad Angels: Guaranteeing Safe Control under Finite Precision](https://arxiv.org/abs/2507.22760) (2025.07): 센서, 구동, 계산의 유한 정밀도 오차가 있어도 무한 시간 안전을 보장해요. 이미 증명된 안전 영역이 있어야 해요.
- `V-5` [Quantization Robustness of Monotone Operator Equilibrium Networks](https://arxiv.org/abs/2603.10562) (2026.03): weight 변화량 하나만 확인하면 수렴이 유지되는지 보장하는 조건을 줘요. MNIST로만 시험했고 closed-loop 제어는 후속 과제예요.
- `V-6` [Exact minimum number of bits to stabilize a linear system](https://arxiv.org/abs/1807.07686) (2018.07): 선형 시스템을 안정시키는 데 필요한 최소 quantization 단계 수를 정확히 구해요. 여기서 bit는 weight가 아닌 상태 정보를 보내는 데 써요.
- `V-7` [Defensive Quantization: When Efficiency Meets Robustness](https://arxiv.org/abs/1904.08444) (2019.04): Lipschitz constant를 제한해서 quantization 오차가 layer를 지나며 커지지 않게 해요.
- `V-8` [Efficient and Accurate Estimation of Lipschitz Constants for Deep Neural Networks](https://arxiv.org/abs/1906.04893) (2019.06): semidefinite programming으로 network의 Lipschitz constant를 촘촘하게 구해요. 오차가 출력까지 얼마나 커지는지 재는 도구예요.
- `V-9` [Automatic Perturbation Analysis for Scalable Certified Robustness and Beyond](https://arxiv.org/abs/2002.12920) (2020.02): 입력이나 weight가 바뀔 때 출력의 범위를 자동으로 계산해요. weight quantization 오차에도 쓸 수 있어요.
- `V-10` [How Many Bits Does it Take to Quantize Your Neural Network?](https://doi.org/10.1007/978-3-030-45237-7_5) (2020.04): bit를 늘린다고 robustness가 꼭 좋아지지는 않는다는 것을 보여요. bit마다 따로 검증해야 해요.
- `V-11` [Robust error bounds for quantised and pruned neural networks](https://arxiv.org/abs/2012.00138) (2020.12): quantization이나 pruning으로 생기는 최악의 출력 오차를 semidefinite programming으로 구해요. 제어 loop와 layer별 bit는 다루지 않아요.
- `V-12` [Contraction Theory for Nonlinear Stability Analysis and Learning-based Control: A Tutorial Overview](https://arxiv.org/abs/2110.00675) (2021.10): contraction theory를 정리해요. 두 궤적이 서로 가까워지는 성질로 안정성을 증명해요. 학습한 제어기의 오차를 다루는 방법도 설명해요.
- `V-13` [Quantization-aware Interval Bound Propagation for Training Certifiably Robust Quantized Neural Networks](https://arxiv.org/abs/2211.16187) (2022.11): quantization을 반영한 interval bound로 학습해 robustness를 검증하기 쉬운 network를 만들어요.
- `V-14` [QEBVerif: Quantization Error Bound Verification of Neural Networks](https://arxiv.org/abs/2212.02781) (2022.12): 원본과 quantize한 network의 출력 차이가 정한 범위를 넘지 않는지 검증해요. 뉴런 310~4,890개인 network로 시험했어요.
- `V-15` [Sound Mixed Fixed-Point Quantization of Neural Networks](https://doi.org/10.1145/3609118) (2023.09): 출력 오차의 상한을 주면 이를 반드시 지키는 mixed-precision 고정소수점 배분을 찾아요. closed-loop 안전은 따로 증명해야 해요.
- `V-16` [Lyapunov-stable Neural Control for State and Output Feedback: A Novel Formulation](https://arxiv.org/abs/2404.07956) (2024.04): 신경망 제어기와 Lyapunov 함수를 함께 학습하고 안정성을 검증해요. 관측만으로 제어하는 경우도 다뤄요.
- `V-17` [Toward Precision-Aware Safe Neural-Controlled Cyber-Physical Systems](https://doi.org/10.1109/LES.2024.3444004) (2024.12): 오차를 넣은 reachability로 closed-loop 안전을 확인한 뒤 Aster로 bit를 나눠요. 오차 상한은 사용자가 정하고 유한 시간만 보장해요. 12개 가운데 8개에서 안전을 확인했어요.
- `V-18` [Conformal Contraction for Robust Nonlinear Control with Distribution-Free Uncertainty Quantification](https://arxiv.org/abs/2507.13613) (2025.07): contraction에 conformal prediction을 더해 모델 오차의 분포를 몰라도 추종 오차를 확률로 보장해요.
- `V-19` [Learning Quantized Continuous Controllers for Integer Hardware](https://arxiv.org/abs/2511.07046) (2025.11): 연속 제어 policy를 QAT로 2~3-bit까지 줄여 FPGA에서 돌려요. 보상만으로 bit를 고르고 안전 보장은 하지 않아요.
- `V-20` [TorchLean: Formalizing Neural Networks in Lean](https://arxiv.org/abs/2602.22631) (2026.02): network와 부동소수점 연산을 Lean으로 형식화하고 bound를 검사해요. 제어기 검증 한 번에 Python은 0.015초, 이 방법은 1,212초가 걸려요.
- `V-21` [Lipschitz-Based Robustness Certification Under Floating-Point Execution](https://arxiv.org/abs/2603.13334) (2026.03): 실수 연산으로 얻은 robustness 보장이 부동소수점 실행에서도 성립하는 조건을 증명해요. float32에서는 되지만 float16에서는 하나도 보장하지 못해요.
- `V-22` [When Neural Networks Replace Controllers: A Review of Inherited Properties and Closed-Loop Guarantees](https://arxiv.org/abs/2612.32695) (2026.12): 기존 제어기를 신경망으로 바꿀 때 closed-loop 보장이 어디까지 이어지는지 정리한 리뷰예요.
- `V-23` [Efficient Neural Network Robustness Certification with General Activation Functions](https://arxiv.org/abs/1811.00866) (2018.11): activation을 위아래에서 직선이나 이차식으로 감싸 출력의 범위를 빠르게 계산해요. auto_LiRPA의 바탕이 된 방법이에요.
- `V-24` [PhysBarrier-WM: Division-Free Polytope Control Barriers, Stateless Antithetic Dithering, and Structure-Preserving Online World Models](https://arxiv.org/abs/2612.41052) (2026.12): 4-bit rollout의 quantization 편향을 dither로 줄여요. 반올림 오차까지 여유로 잡은 CBF filter로 action을 고쳐요. 증명은 선형화한 모델에서만 성립하고 초록에 나온 결과는 모두 simulation이에요.
