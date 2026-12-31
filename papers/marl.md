# MARL 발전 흐름

마지막 업데이트: 2026-12-31, 논문 88편 (⭐는 핵심 학습 경로)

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
- `4-10` [TeamCraft: A Benchmark for Multi-Modal Multi-Agent Systems in Minecraft](https://arxiv.org/abs/2412.05255) (2024.12): Minecraft에서 1인칭 화면을 보고 협력하는 benchmark예요. RL이 아니라 시연을 따라 배우는 VLA를 평가해요. 자기 화면만 보는 분산 방식은 건축과 농사의 성공률이 0%였어요.
- `4-11` [Collaborating Action by Action: A Multi-agent LLM Framework for Embodied Reasoning](https://arxiv.org/abs/2504.17950) (2025.04): LLM agent가 Minecraft에서 협력하는 플랫폼과 MineCollab benchmark예요. 자세한 계획을 말로 나눠야 하면 성능이 최대 15% 떨어져요.

## Communication과 관측 트랙

무엇을 말할지, 언제 볼지를 배워요. CommNet, IC3Net, SLIM, CASA 순서로 시작해요. partner를 보는 데 비용이 든다면 언제 봐야 할까요?

- `C-1` [Learning Multiagent Communication with Backpropagation](https://arxiv.org/abs/1605.07736) (2016.05): agent의 hidden state를 평균해 주고받는 통신을 end-to-end로 학습해요.
- `C-2` [Learning to Communicate with Deep Multi-Agent Reinforcement Learning](https://arxiv.org/abs/1605.06676) (2016.05): 통신 channel로 gradient를 흘려보내 무엇을 말할지 배워요.
- `C-3` [Learning when to Communicate at Scale in Multiagent Cooperative and Competitive Tasks](https://arxiv.org/abs/1812.09755) (2018.12): gate로 언제 통신할지 배워요. 협력과 경쟁 환경에 모두 써요.
- `C-4` [TarMAC: Targeted Multi-Agent Communication](https://arxiv.org/abs/1810.11187) (2018.10): attention으로 누구의 메시지를 들을지 골라요.
- `C-5` [Bandwidth-constrained Variational Message Encoding for Cooperative Multi-agent Reinforcement Learning](https://arxiv.org/abs/2512.11179) (2025.12): 메시지를 확률 분포로 압축해요. SMAC 3s5z에서 메시지 크기를 83% 줄이고도 승률이 더 높아요. 촘촘한 통신에서는 이득이 작아요.
- `C-6` [Decoupling Communication from Policy: Robust MARL under Bandwidth Constraints](https://arxiv.org/abs/2605.21085) (2026.05): 메시지 경로를 policy의 latent에서 떼어내 통신량이 적어도 버텨요. packet loss와 지연은 다루지 않아요.
- `C-7` [Adaptive Sensing for Cooperative Multi-Agent Reinforcement Learning](https://arxiv.org/abs/2612.14359) (2026.12): task action과 별도로 무엇을 관측할지 고르고 그 기여도를 따로 계산해요. LBF, SMAX, predator-prey 평균이 0.630으로 가장 좋은 baseline의 0.530보다 높아요. 주요 실험에서는 관측 비용을 0으로 뒀어요.
- `C-8` [Multi-agent active perception with prediction rewards](https://arxiv.org/abs/2010.11835) (2020.10): 여러 agent가 숨은 변수를 알아내려고 관측을 모으는 문제를 Dec-POMDP로 풀어요. agent마다 따로 예측하게 바꿔도 손실이 일정 범위를 넘지 않음을 증명해요.

## 부분관측 트랙

시야가 좁아 partner나 환경의 일부가 보이지 않는 MARL이에요. PRIMAL, MARVEL, PIP, Allocentric Belief 순서로 시작해요. partner가 시야 밖에 있을 때 무엇을 보고 상태를 추정할까요?

- `O-1` [Deep Decentralized Multi-task Multi-Agent Reinforcement Learning under Partial Observability](https://arxiv.org/abs/1703.06182) (2017.03): 부분관측에서 agent마다 따로 학습하고 여러 task의 policy를 하나로 합쳐요.
- `O-2` [PRIMAL: Pathfinding via Reinforcement and Imitation Multi-Agent Learning](https://arxiv.org/abs/1809.03531) (2018.09): 주변만 보는 로봇들이 각자 길을 찾아요. 중앙 planner의 시연과 RL을 함께 써요.
- `O-3` [MineLand: Simulating Large-Scale Multi-Agent Interactions with Limited Multimodal Senses and Physical Needs](https://arxiv.org/abs/2403.19267) (2024.03): 시각과 청각이 제한된 agent를 64개 이상 돌리는 Minecraft simulator예요.
- `O-4` [POGEMA: A Benchmark Platform for Cooperative Multi-Agent Pathfinding](https://arxiv.org/abs/2407.14931) (2024.07): 여러 로봇의 길 찾기에서 고전 탐색과 학습 방법을 같은 조건으로 비교해요.
- `O-5` [MARVEL: Multi-Agent Reinforcement Learning for constrained field-of-View multi-robot Exploration in Large-scale environments](https://arxiv.org/abs/2502.20217) (2025.02): 시야각이 120도인 로봇들이 갈 곳과 바라볼 방향을 함께 골라요. 4대일 때 이동 거리가 가장 좋은 baseline보다 14.2% 짧아요. 지도 공유와 완벽한 통신을 가정해요.
- `O-6` [Think How Your Teammates Think: Active Inference Can Benefit Decentralized Execution](https://arxiv.org/abs/2511.18761) (2025.11): 통신 없이 자기 관측만으로 팀원의 관측, 믿음, action을 추정해요. 학습할 때는 팀원의 실제 action을 정답으로 써요.
- `O-7` [Partially Observable Zero-shot coordination by Predicting Intention of Partner](https://arxiv.org/abs/2610.08142) (2026.10): 시야 밖에 있는 partner의 위치와 행동 성향을 추정해 처음 만난 상대와 협력해요. 5x5나 7x7 시야의 환경과 66명 실험에서 baseline을 앞서요. 학습할 때는 partner의 실제 상태가 필요해요.
- `O-8` [Communications-free Collective Intelligence Via Allocentric Belief](https://arxiv.org/abs/2611.24858) (2026.11): 한 번에 대상 하나만 볼 수 있을 때 모두가 같은 대상을 보고 팀 상태를 추정해요. predator-prey 성공률이 92.0%로 각자 볼 곳을 고르는 방식의 13.3%보다 높아요. simulation 결과이고 관찰 대상의 policy는 고정돼 있어요.
- `O-9` [Close encounters: decentralized multi-agent policy learning for contact-rich embodied interaction](https://arxiv.org/abs/2612.37736) (2026.12): 시선 방향의 90도 시야만 가진 가상 인간 둘이 접촉이 많은 동작을 함께 해요. policy 하나를 둘이 나눠 써요.

## Partner 협력 트랙

처음 만난 partner와 협력해요. ZSC는 따로 학습한 agent끼리 바로 맞추고, AHT는 모르는 팀원에게 맞춰 가요. Other-Play, FCP, OvercookedV2, NAHT, ROTATE 순서로 시작해요. partner의 정보를 관측, 공유, 예측 중 무엇으로 얻는 게 나을까요?

- `T-1` [Modeling Others using Oneself in Multi-Agent Reinforcement Learning](https://arxiv.org/abs/1802.09640) (2018.02): 자기 policy를 이용해 다른 agent의 목표를 추론해요.
- `T-2` [On the Utility of Learning about Humans for Human-AI Coordination](https://arxiv.org/abs/1910.05789) (2019.10): self-play로 배운 agent는 사람과 잘 맞지 않아요. 사람 모델로 학습하면 나아져요.
- `T-3` ["Other-Play" for Zero-Shot Coordination](https://arxiv.org/abs/2003.02979) (2020.03): 환경의 대칭성을 이용해 임의로 정한 약속에 기대지 않게 학습해요.
- `T-4` [Agent Modelling under Partial Observability for Deep Reinforcement Learning](https://arxiv.org/abs/2006.09447) (2020.06): 학습할 때만 partner의 정보를 쓰고 실행할 때는 자기 관측만으로 partner를 추정해요.
- `T-5` [Towards Open Ad Hoc Teamwork Using Graph-based Policy Learning](https://arxiv.org/abs/2006.10412) (2020.06): 팀원이 드나드는 환경에서 graph network로 협력해요.
- `T-6` [Collaborating with Humans without Human Data](https://arxiv.org/abs/2110.08176) (2021.10): 실력이 다른 여러 partner와 학습해 사람 데이터 없이 사람과 협력해요.
- `T-7` [Unsupervised Partner Design Enables Robust Ad-hoc Teamwork](https://arxiv.org/abs/2508.06336) (2025.08): partner 집단을 미리 만들지 않고 학습 중에 만들어 골라요. Overcooked 평균이 94.4로 E3T의 76.8보다 높고 12명과의 실험도 했어요.
- `T-8` [Observe, Share, or Predict? Disentangling Partner Information in Embodied Multi-Agent Collaboration](https://arxiv.org/abs/2610.16895) (2026.10): partner를 관측하면 작업 품질이 오르고 정보를 나누면 step이 최대 25% 줄어요. 다음 행동을 예측하면 대체로 나빠졌어요. LLM planner로 한 simulation이에요.
- `T-9` [Ad-Hoc Teamwork from Human Demonstrations](https://arxiv.org/abs/2612.08646) (2026.12): 사람의 시연에서 협력 방식의 종류를 찾아 연습 상대를 만들어요. Hanabi로 시험했어요.
- `T-10` [The Hanabi Challenge: A New Frontier for AI Research](https://arxiv.org/abs/1902.00506) (2019.02): 자기 카드는 못 보고 남의 카드만 보는 협력 게임으로 상대의 믿음과 의도를 추론하는 능력을 시험해요.
- `T-11` [Off-Belief Learning](https://arxiv.org/abs/2103.04000) (2021.03): 상대의 지난 action에 숨은 약속이 없다고 보고 학습해 임의의 약속이 생기지 않게 해요.
- `T-12` [Maximum Entropy Population-Based Training for Zero-Shot Human-AI Coordination](https://arxiv.org/abs/2112.11701) (2021.12): partner 집단의 entropy를 높여 서로 다른 상대를 만들고 그 집단과 연습해요.
- `T-13` [Assisting Unknown Teammates in Unknown Tasks: Ad Hoc Teamwork under Partial Observability](https://arxiv.org/abs/2201.03538) (2022.01): 팀원의 action이 보이지 않아도 자기 관측으로 팀이 하는 task를 알아내요.
- `T-14` [Generating Teammates for Training Robust Ad Hoc Teamwork Agents via Best-Response Diversity](https://arxiv.org/abs/2207.14138) (2022.07): 최선의 대응이 서로 달라지도록 연습 상대를 만들어요. 겉만 다른 팀원이 생기는 문제를 줄여요.
- `T-15` [A General Learning Framework for Open Ad Hoc Teamwork Using Graph-based Policy Learning](https://arxiv.org/abs/2210.05448) (2022.10): GPL을 부분관측으로 넓혀요. 팀원이 드나들어도 숨은 상태의 belief를 유지해요.
- `T-16` [Learning Zero-Shot Cooperation with Humans, Assuming Humans Are Biased](https://arxiv.org/abs/2302.01605) (2023.02): 사람마다 선호가 다르다고 보고 숨은 보상으로 편향된 partner를 만들어 연습해요.
- `T-17` [ZSC-Eval: An Evaluation Toolkit and Benchmark for Multi-agent Zero-shot Coordination](https://arxiv.org/abs/2310.05208) (2023.10): 평가용 partner를 만들고 고르는 방법까지 갖춘 ZSC benchmark예요.
- `T-18` [N-Agent Ad Hoc Teamwork](https://arxiv.org/abs/2404.10740) (2024.04): 한 명이 아니라 여러 명을 조종하면서 수와 종류가 바뀌는 모르는 팀원과 협력해요.
- `T-19` [Learning to Cooperate with Humans using Generative Agents](https://arxiv.org/abs/2411.13934) (2024.11): 사람 partner의 생성 모델을 학습해 다양한 전략의 연습 상대를 뽑아요.
- `T-20` [OvercookedV2: Rethinking Overcooked for Zero-Shot Coordination](https://arxiv.org/abs/2503.17821) (2025.03): 기존 Overcooked의 ZSC 실패는 주로 학습 때 못 본 상태 때문이라고 밝혀요. 새 버전은 시야 반경을 제한하고 agent마다 다른 정보를 줘요. 시험한 방법은 모두 처음 만난 상대와 점수가 떨어져요.
- `T-21` [Cross-environment Cooperation Enables Zero-shot Multi-agent Coordination](https://arxiv.org/abs/2504.12714) (2025.04): partner는 하나로 두고 환경을 수없이 바꿔 학습해요. 처음 보는 상대와 문제에 모두 대응해요.
- `T-22` [ROTATE: Regret-driven Open-ended Training for Ad Hoc Teamwork](https://arxiv.org/abs/2505.23686) (2025.05): agent의 약점을 드러내는 팀원을 만드는 일과 agent 학습을 번갈아 해요.
- `T-23` [Ad-Hoc Human-AI Coordination Challenge](https://arxiv.org/abs/2506.21490) (2025.06): 사람의 게임 기록으로 만든 대리 agent로 Hanabi에서 사람과의 협력을 평가해요.
- `T-24` [CooT: Learning to Coordinate In-Context with Coordination Transformers](https://arxiv.org/abs/2506.23549) (2025.06): partner의 행동을 context로 보고 fine-tuning 없이 바로 맞춰요.
- `T-25` [The Yokai Learning Environment: Tracking Beliefs Over Space and Time](https://arxiv.org/abs/2508.12480) (2025.08): 움직이는 카드의 belief를 추적해야 하는 ZSC benchmark예요. Hanabi에서 잘하던 방법이 여기서는 처음 만난 상대와 점수가 떨어져요.
- `T-26` [Benchmarking the Limits of In-Context Reinforcement Learning for Ad-Hoc Teamwork](https://arxiv.org/abs/2605.24423) (2026.05): in-context RL이 모르는 팀원에게 적응하는지 5x5 시야의 OvercookedV2로 시험해요. 여러 조건에서 무작위 policy보다 못하고 시간이 지나도 나아지지 않아요.
- `T-27` [Multi-Robot Open Adaptive Teaming Across Unseen Environments, Partners, and Scales](https://arxiv.org/abs/2607.04972) (2026.07): 처음 보는 환경과 팀원, 바뀌는 팀 규모를 함께 다뤄요. 팀 규모를 고정하면 성공률이 82%로 FCP의 72%보다 높지만, 처음 보는 배치에서는 44%로 PBT의 42.67%와 비슷해요. 실제 드론과 사족 로봇의 성공률은 보고하지 않아요.
- `T-28` [Is Inter-Seed Cross-Play Enough? Evaluating the Robustness of Zero-Shot Coordination Algorithms to Implementation Details](https://arxiv.org/abs/2608.03644) (2026.08): 구현 세부를 바꿔도 결론이 유지되는지 Other-Play로 확인해요. seed만 바꾸는 기존 평가도 쓸 만하다고 봐요.
- `T-29` [JaxAHT: A JAX-Based Library for Ad Hoc Teamwork](https://arxiv.org/abs/2609.13716) (2026.09): AHT 학습과 평가를 JAX로 묶어 PyTorch 구현보다 약 95배 빨라요. 계산량을 맞춰 비교하면 늘 가장 좋은 알고리즘은 없어요.
- `T-30` [Grounded Joint-Attention Other-Play for Zero-Shot Coordination](https://arxiv.org/abs/2610.06025) (2026.10): partner의 attention map을 입력으로 받아 같은 물체에 주목하게 해요. OvercookedV2에서 처음 만난 상대와의 점수가 132.2로 Other-Play의 116.8보다 높아요. layout 하나에서만 시험했어요.
- `T-31` [Zero-Shot Coordination among LLM Agents](https://arxiv.org/abs/2611.06409) (2026.11): 최신 LLM agent도 단순한 환경에서 처음 만난 상대와 맞추기 어려워해요. partner의 믿음을 잘 추론하지 못해요.
- `T-32` [Coding Agents Are Zero-Shot Coordinators](https://arxiv.org/abs/2611.37528) (2026.11): coding agent가 policy를 코드로 쓰고 self-play 결과를 보며 고쳐요. OvercookedV2와 Yokai에서 기존 방법을 앞서지만 Hanabi에서는 뒤져요.
- `T-33` [Unifying Partner and Environment Diversity to Improve Human-AI Coordination](https://arxiv.org/abs/2611.32031) (2026.11): 여러 환경에서 만든 partner 집단과 연습해 환경과 상대가 모두 새로울 때를 대비해요.
- `T-34` [PACT: Pre-Action Conditioned with Team Attention for Open Ad Hoc Teamwork](https://arxiv.org/abs/2612.20584) (2026.12): 팀 상태를 더 잘 추정해도 점수는 떨어질 수 있음을 보여요. 후보 action마다 추정한 정보를 따로 골라 써요.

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
