# 논문 선정 기준

세 주제(VLA와 WAM, Quantization, MARL)에 똑같이 적용한다. 이 보드에서 좋은 논문은 성능 수치가 가장 높은 논문이 아니라 분야의 흐름이나 설계 선택을 이해하는 데 도움이 되는 논문이다.

## 1. 필수 조건

하나라도 충족하지 못하면 넣지 않는다.

- arXiv 초록 페이지에서 ID, 제목, 제출일, 핵심 주장을 확인했다. arXiv에 없는 논문은 학회나 저널에 실렸고 DOI로 제목과 저자를 확인할 수 있을 때만 넣는다
- 저자를 검증했다. 방법은 아래 "저자 검증"을 따른다
- 아래 "주제별 범위"에 드는 내용을 직접 다룬다. 기초 도구는 지도 안의 논문이 실제로 쓰는 경우만 넣는다
- 무엇을 바꿨고 무엇과 비교했는지 한 문장으로 쓸 수 있다
- 이미 있는 논문과 역할이 겹치지 않는다. 겹치면 더 나은 쪽 하나만 남긴다

### 주제별 범위

| 주제 | 다루는 내용 |
|---|---|
| VLA와 WAM | VLA, WAM, WAM의 바탕이 되는 World Model, 비교 연구, 두 계열의 quantization, fault tolerance, safe control |
| Quantization | PTQ, QAT, 1-bit, FP4 학습, mixed-precision, diffusion, 평가와 scaling, World Model과 policy의 quantization, guarantee(출력 오차의 상한, 검증, 보장을 지키는 bit 배분, closed-loop 안전) |
| MARL | value decomposition, policy gradient, self-play, benchmark, communication과 관측, 부분관측(시야 제한, 가려진 partner의 추론), partner 협력(ad hoc teamwork, zero-shot coordination), World Model, LLM, 로봇, 안전 분야로 확장한 연구 |

한 논문이 두 주제에 걸치면 양쪽에 넣을 수 있다. 이때 제목과 설명은 똑같이 쓴다.

### 저자 검증

저자가 실제 연구자이고 논문이 그 저자의 것인지 확인하는 절차다. 저자의 유명세는 보지 않는다.

1. arXiv의 저자 목록이 PDF 첫 장과 일치하는지 보고 소속을 확인한다
2. 제1저자, 교신저자, 프로젝트 책임자 중 한 명 이상을 논문 밖의 출처에서 확인한다. 소속 기관 페이지, 개인 홈페이지, OpenReview, Google Scholar, 공식 프로젝트 페이지나 코드 저장소를 쓴다
3. 확인한 내용을 `data/`의 `authors`에 적는다

- 이전 논문이 적거나 처음 보는 저자라는 이유로 빼지 않는다
- 저자나 소속이 출처마다 다르거나 논문 밖의 출처를 찾지 못하면 보류하고 `CHANGELOG.md`에 이유를 적는다
- 동명이인일 수 있으면 소속이나 공저자까지 맞는지 본다

## 2. 선정 이유

`data/`의 `why`에 하나 이상 적는다.

| 값 | 기준 |
|---|---|
| `foundation` | 뒤 논문들이 구조나 학습 방법으로 가져다 쓰는 출발점 |
| `method` | 구조, 표현, 학습 방법에서 기존과 다른 선택지를 제안 |
| `comparison` | 조건을 맞춘 비교나 원인 분석으로 설계 선택의 근거가 됨 |
| `benchmark` | 다른 연구가 함께 쓸 수 있는 평가 방법이나 기준을 제안 |
| `open` | 코드, weight, framework 공개를 확인. 단독으로는 선정 이유가 되지 않음 |
| `survey` | 분야의 용어와 분류를 정리 |

## 3. 후보가 많을 때의 우선순위

위에서부터 차례로 비교한다.

1. 기존 논문의 결론을 반박하거나 적용 범위를 좁히는 결과
2. baseline과 조건을 맞춘 실험. OOD나 closed-loop 평가가 있으면 우선
3. 실제 로봇 실험이나 실측 latency, memory 보고
4. 코드나 weight 공개
5. 학회나 저널 게재

다음은 근거로 쓰지 않는다.

- 기관이나 저자의 유명세, SNS 반응
- 비교 조건이 불분명한 최고 성능 주장
- 나온 지 6개월이 안 된 논문의 인용 수

## 4. 핵심 논문

- 주제마다 기본 흐름만 대상으로 한다. 관심 트랙 논문은 핵심으로 올리지 않는다. 핵심은 기본 흐름을 따라가기 위한 구분이며 중요도를 뜻하지 않는다
- VLA와 WAM의 핵심에는 두 계열을 이해하는 데 필요한 리뷰, 공통 도구, World Model, 비교 연구를 포함한다
- 다음 논문을 이해하는 데 필요하고 같은 역할의 논문 중 가장 대표적인 것을 고른다
- 새 논문은 추가한 달에 바로 핵심으로 올리지 않고 다음 달 이후에 검토한다
- 이미 검증된 고전은 예외로 추가한 달에 바로 올릴 수 있다. 추가 시점에 나온 지 3년이 넘었고 `why`에 `foundation`이 있는 논문을 고전으로 본다
- 주제마다 11편 안팎을 유지한다. 하나를 올리면 역할이 겹치는 논문을 내릴 수 있는지 함께 본다

## 5. 관심 트랙

다음은 집중해서 추적하는 트랙이다. 핵심 경로와 별개로 매달 꼼꼼히 확인한다.

- VLA와 WAM: quantization, fault tolerance, safe control
- Quantization: guarantee, mixed-precision, World Model과 policy, FP4 학습. guarantee에는 quantization을 직접 다루지 않아도 오차 상한이나 closed-loop 보장의 바탕이 되는 논문을 넣을 수 있다
- MARL: communication과 관측, 부분관측(시야 제한, belief 추론, 환경), partner 협력(AHT, ZSC, 평가), 확장 연구

트랙마다 이렇게 확인한다.

- 트랙마다 따로 검색한다. 검색어를 바꿔 3번 이상 찾는다
- 추가 편수에 상한을 두지 않는다. 기준을 충족하면 모두 넣고, 충족하는 논문이 없으면 넣지 않는다
- 필수 조건과 저자 검증은 똑같이 적용한다. 대신 초록에서 멈추지 않고 본문의 실험 조건, 비교 대상, 한계까지 확인한 뒤 설명을 쓴다
- 다른 트랙과 만나는 논문을 우선 살핀다. 예를 들면 quantization이 safety나 실패율에 주는 영향을 다룬 논문이다
- 트랙의 시작 논문은 단계 설명(`note`)에 적고 더 나은 논문이 나오면 바꾼다
- 새 논문이 없는 달에도 찾아본 검색어와 결과를 `CHANGELOG.md`에 남긴다

## 6. 기록과 재검토

- 매달 `CHANGELOG.md`에 추가한 논문의 선정 이유와, 마지막까지 고민하다 뺀 후보(최대 5편)의 제외 이유를 남긴다
- 3월, 6월, 9월, 12월에는 기존 논문도 다시 본다. 철회됐거나 더 나은 논문이 같은 역할을 하면 내리거나 목록에만 남긴다
- 기준을 바꾸면 바꾼 이유를 `CHANGELOG.md`에 적는다

## 최초 세팅의 한계

2026-12의 논문은 이 문서를 만들면서 함께 골랐다. 모든 논문의 ID, 제목, 저자 목록은 arXiv 기록과 대조했다.

- 본문으로 확인한 범위: VLA와 WAM의 관심 트랙, Quantization의 World Model과 policy, guarantee와 mixed-precision의 주요 논문, 최근 FP4 논문, MARL의 최근 communication, partner, benchmark, 안전, 로봇 논문. QAIL, QuantVLA, VLAQuantBench, Efficient QNN Verification, AHT from Human Demos, MA-JEPA, CHORUS, How Many Bits, NN Replacement Review는 초록만 봤다
- 나머지 논문의 설명은 대부분 초록을 기준으로 썼다
- 필수 조건대로라면 저자를 확인하지 못한 논문은 보류해야 하지만 최초 세팅에서는 넣고 `authors`를 비워 두었다. 2027년 3월에 다시 찾고, 그때도 확인하지 못한 최근 논문은 뺀다
- 저자를 확인하지 못한 최근 논문: QuantWAMs(2607.28405), Right History(2611.37173), Detecting Is Not Choosing(2611.29553), Dithered World Models(2611.11780), FP4 and Rare Facts(2611.12832), SLIM(2605.21085), PhysBarrier-WM(2612.41052), Barrier Enhanced Flow Matching(2607.29569)
- `authors`가 빈 나머지 논문은 대부분 널리 알려진 논문이다. `node scripts/check.mjs`가 주제별 편수를 출력한다
