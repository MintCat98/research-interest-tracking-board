# MARL 발전 흐름

마지막 업데이트: 2026-12-31, 논문 51편 (⭐는 핵심 학습 경로)

## 0단계. 지도 그리기

cooperative MARL의 문제 설정과 CTDE부터 익혀요. 중앙에서 학습하고 따로 실행하면 무엇이 쉬워질까요?

- ⭐ `0-1` [An Initial Introduction to Cooperative Multi-Agent Reinforcement Learning](https://arxiv.org/abs/2405.06161) (2024.05): cooperative MARL의 주요 개념과 흔한 오해를 정리한 입문서예요.
- ⭐ `0-2` [Multi-Agent Reinforcement Learning: A Selective Overview of Theories and Algorithms](https://arxiv.org/abs/1911.10635) (2019.11): 협력, 경쟁, 혼합 환경의 이론과 알고리즘을 정리해요.
- `0-3` [A Survey of Multi-Agent Deep Reinforcement Learning with Communication](https://arxiv.org/abs/2203.08975) (2022.03): agent 사이의 통신을 배우는 deep MARL 방법을 정리해요.
- `0-4` [A Survey of Ad Hoc Teamwork Research](https://arxiv.org/abs/2202.10450) (2022.02): 미리 맞춰 보지 않은 팀원과 협력하는 연구를 정리해요.
- `0-5` [Reinforcement Learning for LLM-based Multi-Agent Systems through Orchestration Traces](https://arxiv.org/abs/2605.02801) (2026.05): LLM 기반 multi-agent system을 RL로 학습하는 연구를 정리해요.

## 1단계. Value decomposition 계보

팀 전체의 Q를 agent별 Q로 나눠요. 팀 Q를 단조 함수로 제한하면 어떤 협력을 표현하지 못할까요?

- ⭐ `1-1` [Value-Decomposition Networks For Cooperative Multi-Agent Learning](https://arxiv.org/abs/1706.05296) (2017.06): 팀의 Q를 agent별 Q의 합으로 나눠요.
- ⭐ `1-2` [QMIX: Monotonic Value Function Factorisation for Deep Multi-Agent Reinforcement Learning](https://arxiv.org/abs/1803.11485) (2018.03): agent별 Q를 단조 mixing network로 합쳐요. 각자 자기 Q만 보고 action을 고를 수 있어요.
- `1-3` [QTRAN: Learning to Factorize with Transformation for Cooperative Multi-Agent Reinforcement Learning](https://arxiv.org/abs/1905.05408) (2019.05): 단조 제한 없이 팀의 Q를 나누는 방법을 제안해요.
- `1-4` [QPLEX: Duplex Dueling Multi-Agent Q-Learning](https://arxiv.org/abs/2008.01062) (2020.08): dueling 구조로 표현할 수 있는 협력의 범위를 넓혀요.

## 2단계. Policy gradient 계보

중앙 critic으로 각자의 policy를 학습해요. 단순한 PPO가 왜 복잡한 방법만큼 잘할까요?

- ⭐ `2-1` [Multi-Agent Actor-Critic for Mixed Cooperative-Competitive Environments](https://arxiv.org/abs/1706.02275) (2017.06): critic은 모든 agent의 정보를 보고 actor는 자기 관측만 봐요. 협력과 경쟁에 모두 써요.
- ⭐ `2-2` [Counterfactual Multi-Agent Policy Gradients](https://arxiv.org/abs/1705.08926) (2017.05): 한 agent의 action만 바꿨을 때와 비교해 기여도를 계산해요.
- `2-3` [Is Independent Learning All You Need in the StarCraft Multi-Agent Challenge?](https://arxiv.org/abs/2011.09533) (2020.11): agent마다 따로 PPO를 돌려도 SMAC에서 강한 방법과 비슷하거나 더 낫다고 보고해요.
- ⭐ `2-4` [The Surprising Effectiveness of PPO in Cooperative, Multi-Agent Games](https://arxiv.org/abs/2103.01955) (2021.03): 중앙 value function을 쓰는 PPO가 여러 cooperative benchmark에서 강한 baseline임을 보여요.
- `2-5` [Trust Region Policy Optimisation in Multi-Agent Reinforcement Learning](https://arxiv.org/abs/2109.11251) (2021.09): agent를 차례로 update해서 팀 성능이 떨어지지 않게 해요.
- `2-6` [Multi-Agent Reinforcement Learning is a Sequence Modeling Problem](https://arxiv.org/abs/2205.14953) (2022.05): MARL을 sequence modeling으로 보고 agent의 action을 차례로 만들어요.

## 3단계. Self-play와 게임

상대도 함께 배우는 환경에서 전략을 키워요. 자기 자신과만 연습하면 어떤 약점이 남을까요?

- ⭐ `3-1` [A Unified Game-Theoretic Approach to Multiagent Reinforcement Learning](https://arxiv.org/abs/1711.00832) (2017.11): 지금까지 모은 상대 전략을 이기는 policy를 반복해서 추가해요.
- `3-2` [Emergent Tool Use From Multi-Agent Autocurricula](https://arxiv.org/abs/1909.07528) (2019.09): 숨바꼭질을 하는 agent가 서로 경쟁하며 도구 쓰는 법을 익혀요.
- `3-3` [Dota 2 with Large Scale Deep Reinforcement Learning](https://arxiv.org/abs/1912.06680) (2019.12): 대규모 self-play로 Dota 2 세계 챔피언 팀을 이겨요.

## 4단계. Benchmark와 평가

같은 알고리즘도 환경에 따라 결론이 달라지는지 확인해요. 이 benchmark는 정말 부분관측 추론을 요구할까요?

- `4-1` [The StarCraft Multi-Agent Challenge](https://arxiv.org/abs/1902.04043) (2019.02): StarCraft II의 소규모 전투로 cooperative MARL을 평가해요.
- ⭐ `4-2` [Benchmarking Multi-Agent Deep Reinforcement Learning Algorithms in Cooperative Tasks](https://arxiv.org/abs/2006.07869) (2020.06): cooperative MARL 알고리즘을 같은 조건으로 비교하고 LBF와 RWARE 환경을 공개해요.
- `4-3` [PettingZoo: Gym for Multi-Agent Reinforcement Learning](https://arxiv.org/abs/2009.14471) (2020.09): multi-agent 환경을 하나의 API로 묶은 라이브러리예요.
- `4-4` [Scalable Evaluation of Multi-Agent Reinforcement Learning with Melting Pot](https://arxiv.org/abs/2107.06857) (2021.07): 학습 때 만나지 않은 상대와의 사회적 상호작용을 평가해요.
- `4-5` [Towards a Standardised Performance Evaluation Protocol for Cooperative MARL](https://arxiv.org/abs/2209.10485) (2022.09): 논문마다 다른 평가 방식을 조사하고 표준 절차를 제안해요.
- ⭐ `4-6` [SMACv2: An Improved Benchmark for Cooperative Multi-Agent Reinforcement Learning](https://arxiv.org/abs/2212.07489) (2022.12): SMAC은 관측 없이도 풀리는 경우가 있다고 보이고 환경을 무작위로 바꿔 고쳐요.
- `4-7` [JaxMARL: Multi-Agent RL Environments and Algorithms in JAX](https://arxiv.org/abs/2311.10090) (2023.11): 여러 MARL 환경과 알고리즘을 JAX로 옮겨 GPU에서 빠르게 돌려요.
- `4-8` [Multi-Agent Craftax: Benchmarking Open-Ended Multi-Agent Reinforcement Learning at the Hyperscale](https://arxiv.org/abs/2511.04904) (2025.11): Minecraft와 비슷한 부분관측 환경이에요. agent 4개의 2.5억 step을 GPU 한 장으로 57분에 돌려요. 기존 방법은 긴 협력에서 모두 고전해요.
- `4-9` [Probing Dec-POMDP Reasoning in Cooperative MARL](https://arxiv.org/abs/2602.20804) (2026.02): benchmark 37개 중 절반 넘는 곳에서 기억이 없는 policy도 기억이 있는 policy만큼 잘해요. 부분관측 추론을 시험하는지 먼저 확인하라고 권해요.

## Communication과 관측 트랙

무엇을 말할지, 언제 볼지를 배워요. CommNet, IC3Net, SLIM, CASA 순서로 시작해요. partner를 보는 데 비용이 든다면 언제 봐야 할까요?

- `C-1` [Learning Multiagent Communication with Backpropagation](https://arxiv.org/abs/1605.07736) (2016.05): agent의 hidden state를 평균해 주고받는 통신을 end-to-end로 학습해요.
- `C-2` [Learning to Communicate with Deep Multi-Agent Reinforcement Learning](https://arxiv.org/abs/1605.06676) (2016.05): 통신 channel로 gradient를 흘려보내 무엇을 말할지 배워요.
- `C-3` [Learning when to Communicate at Scale in Multiagent Cooperative and Competitive Tasks](https://arxiv.org/abs/1812.09755) (2018.12): gate로 언제 통신할지 배워요. 협력과 경쟁 환경에 모두 써요.
- `C-4` [TarMAC: Targeted Multi-Agent Communication](https://arxiv.org/abs/1810.11187) (2018.10): attention으로 누구의 메시지를 들을지 골라요.
- `C-5` [Bandwidth-constrained Variational Message Encoding for Cooperative Multi-agent Reinforcement Learning](https://arxiv.org/abs/2512.11179) (2025.12): 메시지를 확률 분포로 압축해요. SMAC 3s5z에서 메시지 크기를 83% 줄이고도 승률이 더 높아요. 촘촘한 통신에서는 이득이 작아요.
- `C-6` [Decoupling Communication from Policy: Robust MARL under Bandwidth Constraints](https://arxiv.org/abs/2605.21085) (2026.05): 메시지 경로를 policy의 latent에서 떼어내 통신량이 적어도 버텨요. packet loss와 지연은 다루지 않아요.
- `C-7` [Adaptive Sensing for Cooperative Multi-Agent Reinforcement Learning](https://arxiv.org/abs/2612.14359) (2026.12): task action과 별도로 무엇을 관측할지 고르고 그 기여도를 따로 계산해요. LBF, SMAX, predator-prey 평균이 0.630으로 가장 좋은 baseline의 0.530보다 높아요. 주요 실험에서는 관측 비용을 0으로 뒀어요.

## Partner 협력 트랙

처음 만난 partner와 협력해요. Other-Play, FCP, LIAM, UPD 순서로 시작해요. partner의 정보를 관측, 공유, 예측 중 무엇으로 얻는 게 나을까요?

- `T-1` [Modeling Others using Oneself in Multi-Agent Reinforcement Learning](https://arxiv.org/abs/1802.09640) (2018.02): 자기 policy를 이용해 다른 agent의 목표를 추론해요.
- `T-2` [On the Utility of Learning about Humans for Human-AI Coordination](https://arxiv.org/abs/1910.05789) (2019.10): self-play로 배운 agent는 사람과 잘 맞지 않아요. 사람 모델로 학습하면 나아져요.
- `T-3` ["Other-Play" for Zero-Shot Coordination](https://arxiv.org/abs/2003.02979) (2020.03): 환경의 대칭성을 이용해 임의로 정한 약속에 기대지 않게 학습해요.
- `T-4` [Agent Modelling under Partial Observability for Deep Reinforcement Learning](https://arxiv.org/abs/2006.09447) (2020.06): 학습할 때만 partner의 정보를 쓰고 실행할 때는 자기 관측만으로 partner를 추정해요.
- `T-5` [Towards Open Ad Hoc Teamwork Using Graph-based Policy Learning](https://arxiv.org/abs/2006.10412) (2020.06): 팀원이 드나드는 환경에서 graph network로 협력해요.
- `T-6` [Collaborating with Humans without Human Data](https://arxiv.org/abs/2110.08176) (2021.10): 실력이 다른 여러 partner와 학습해 사람 데이터 없이 사람과 협력해요.
- `T-7` [Unsupervised Partner Design Enables Robust Ad-hoc Teamwork](https://arxiv.org/abs/2508.06336) (2025.08): partner 집단을 미리 만들지 않고 학습 중에 만들어 골라요. Overcooked 평균이 94.4로 E3T의 76.8보다 높고 12명과의 실험도 했어요.
- `T-8` [Observe, Share, or Predict? Disentangling Partner Information in Embodied Multi-Agent Collaboration](https://arxiv.org/abs/2610.16895) (2026.10): partner를 관측하면 작업 품질이 오르고 정보를 나누면 step이 최대 25% 줄어요. 다음 행동을 예측하면 대체로 나빠졌어요. LLM planner로 한 simulation이에요.
- `T-9` [Ad-Hoc Teamwork from Human Demonstrations](https://arxiv.org/abs/2612.08646) (2026.12): 사람의 시연에서 협력 방식의 종류를 찾아 연습 상대를 만들어요. Hanabi로 시험했어요.

## 확장 연구 트랙

MARL을 World Model, LLM, 로봇, 안전으로 넓혀요. MARIE, MAGRPO, MAWAM, Distilled Safety Filter 순서로 시작해요. agent가 늘어날 때 중앙에 남겨야 할 것은 무엇일까요?

- `X-1` [Decentralized Transformers with Centralized Aggregation are Sample-Efficient Multi-Agent World Models](https://arxiv.org/abs/2406.15836) (2024.06): agent별 dynamics는 따로, 표현은 모아서 학습하는 Transformer World Model이에요.
- `X-2` [MA-JEPA: Joint-Embedding World Models for Multi-Agent Reinforcement Learning](https://arxiv.org/abs/2609.33563) (2026.09): 관측을 복원하지 않고 미래 embedding을 예측해요. SMAC 8개 중 7개에서 model-free baseline을 앞서요.
- `X-3` [LLM Collaboration With Multi-Agent Reinforcement Learning](https://arxiv.org/abs/2508.04652) (2025.08): 여러 LLM의 협업을 cooperative MARL로 보고 함께 학습해요. 글쓰기와 코딩으로 시험했어요.
- `X-4` [CHORUS: Decentralized Multi-Embodiment Collaboration with One VLA Policy](https://arxiv.org/abs/2606.12352) (2026.06): VLA 하나를 여러 로봇에 복사해 각자 자기 관측만으로 협력해요. 실제 로봇으로 시험했어요.
- `X-5` [MAWAM: A Multi-Agent World-Action Model for Coordinated Manipulation](https://arxiv.org/abs/2611.25105) (2026.11): 모든 로봇의 미래 화면과 action을 함께 만들어요. 실제 로봇 평균 성공률이 67.8%예요. 실행 중에는 팀원을 바꿀 수 없어요.
- `X-6` [Multi-Agent Constrained Policy Optimisation](https://arxiv.org/abs/2110.02793) (2021.10): 안전 제약을 지키면서 팀 보상을 높이는 trust region 방법이에요.
- `X-7` [GCBF+: A Neural Graph Control Barrier Function Framework for Distributed Safe Multi-Agent Control](https://arxiv.org/abs/2401.14554) (2024.01): graph network로 CBF를 학습해 agent 1,024개까지 충돌을 피해요.
- `X-8` [Distilling Safety Filters for Filter-free Multi-agent RL](https://arxiv.org/abs/2611.19190) (2026.11): 중앙 safety filter로 학습하고 실행할 때는 filter 없이 움직여요. 시험 1,800회에서 충돌이 없었지만 agent가 늘면 충돌이 생겨요.
