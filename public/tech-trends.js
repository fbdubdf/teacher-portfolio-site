(function () {
  'use strict';

  const CATS = [
    { id: 'all', label: '전체' },
    { id: 'agent', label: '에이전트 · 프로토콜' },
    { id: 'dev', label: 'AI 개발 패러다임' },
    { id: 'model', label: '모델 · 검색 · 추론' },
    { id: 'infra', label: '로컬 · 인프라 · 엣지' },
    { id: 'trust', label: '보안 · 평가 · 거버넌스' }
  ];

  const TERMS = [
    {
      id: 'mcp',
      cat: 'agent',
      catLabel: '에이전트 · 프로토콜',
      heat: 'hot',
      heatLabel: '🔥 2025~2026 핵심 표준',
      title: 'MCP (모델 컨텍스트 프로토콜)',
      en: 'Model Context Protocol',
      analogy: 'AI 세계의 USB-C 포트 — 어떤 AI 모델이든 외부 파일·DB·노션·깃허브·학교 시스템을 규격 하나로 꽂아 쓰는 공통 연결 표준',
      summary: '과거에는 AI 모델마다, 연결할 서비스마다 제각각 API 연동 코드를 따로 짜야 했습니다(M×N 문제). MCP는 AI(클라이언트)와 도구·데이터(서버) 사이의 통신 규격을 JSON-RPC 기반으로 통일해 한 번 만든 도구를 여러 AI가 그대로 재사용하게 합니다.',
      trend: 'Anthropic이 공개한 뒤 OpenAI·Google·IDE·기업 SaaS 전반으로 확산되며 2025~2026년 LinkedIn 개발자 피드에서 가장 폭발적으로 공유되는 표준 프로토콜이 되었습니다.',
      example: '예: 학교 학사일정·문서·GitHub 저장소를 MCP 서버로 열어 두면, 여러 AI 어시스턴트가 별도 커스텀 개발 없이 안전하게 조회·실행.',
      edu: '정보 수업에서 "표준 인터페이스와 프로토콜이 왜 생태계를 키우는가(USB-C·HTTP와 비교)"를 설명하는 최고의 현대 사례입니다.',
      related: ['a2a', 'agentic-ai', 'tool-skills', 'guardrails']
    },
    {
      id: 'a2a',
      cat: 'agent',
      catLabel: '에이전트 · 프로토콜',
      heat: 'hot',
      heatLabel: '🔥 2025~2026 핵심 표준',
      title: 'A2A (에이전트 간 통신 프로토콜)',
      en: 'Agent-to-Agent Protocol',
      analogy: 'AI 에이전트끼리의 공용 외교 언어 — 서로 다른 회사·프레임워크로 만든 AI 에이전트들이 명함(Agent Card)을 주고받고 일을 위임하는 규약',
      summary: 'MCP가 "AI 한 명과 도구 사이의 연결(수직)"이라면, A2A는 "여러 전문 AI 에이전트끼리의 협업(수평)"을 표준화합니다. 조사 담당·코딩 담당·검수 담당 에이전트가 상태와 산출물을 표준 형식으로 주고받습니다.',
      trend: 'Google 등이 주도해 오픈 표준으로 발표하면서, 기업 내 멀티 에이전트 오케스트레이션 논의에서 MCP와 항상 쌍(MCP + A2A)으로 언급됩니다.',
      example: '예: "자료 조사 에이전트"가 학과 정보를 수집해 "보고서 작성 에이전트"에게 작업을 넘기고, "팩트체크 에이전트"가 검수 후 완료 보고.',
      edu: '모둠 프로젝트에서 역할을 나누듯 AI도 단일 만능 모델보다 "분업·검증 구조"가 오류를 줄인다는 원리를 가르칠 수 있습니다.',
      related: ['mcp', 'agentic-ai', 'harness']
    },
    {
      id: 'agentic-ai',
      cat: 'agent',
      catLabel: '에이전트 · 프로토콜',
      heat: 'hot',
      heatLabel: '🔥 2025~2026 핵심 표준',
      title: 'Agentic AI (에이전틱 AI)',
      en: 'Autonomous Goal-Driven AI Agents',
      analogy: '물어보면 답하는 백과사전이 아니라, 목표를 주면 계획·검색·실행·오류 수정까지 스스로 해내는 디지털 동료',
      summary: '단발성 질의응답(Chatbot)을 넘어 목표 분해(Planning) → 도구 실행(Action) → 결과 관찰(Observation) → 자기 수정(Reflection) 루프를 반복하며 복합 업무를 끝까지 완수하는 AI 패러다임입니다.',
      trend: 'Gartner·LinkedIn 2025~2026 전략 기술 1순위로 꼽히며, SaaS 업계 전체가 "클릭하는 소프트웨어"에서 "목표를 위임하는 에이전트"로 재편 중입니다.',
      example: '예: 코딩 에이전트가 버그 리포트를 읽고 관련 코드를 찾은 뒤 패치를 작성하고, 테스트가 실패하면 로그를 보고 스스로 고쳐 PR을 올림.',
      edu: '에이전트의 자율성이 커질수록 "최소 권한"과 "중요 작업 전 사람 승인(Human-in-the-Loop)" 설계가 필수라는 AI 윤리·보안 수업으로 연결됩니다.',
      related: ['mcp', 'a2a', 'computer-use', 'harness']
    },
    {
      id: 'tool-skills',
      cat: 'agent',
      catLabel: '에이전트 · 프로토콜',
      heat: 'rise',
      heatLabel: '⚡ 실무 급상승',
      title: 'Tool Calling & Agent Skills',
      en: 'Function Calling & Modular Skill Packs',
      analogy: 'AI에게 쥐여 주는 "공구함(Tool)"과 "업무 매뉴얼 폴더(Skill)"',
      summary: 'Tool Calling은 LLM이 계산기·DB·웹검색 같은 외부 함수를 정확한 JSON 인자로 호출하는 능력이고, Agent Skills는 특정 작업의 절차·체크리스트·스크립트를 재사용 가능한 모듈(SKILL.md)로 묶어 필요할 때만 불러 쓰는 설계 방식입니다.',
      trend: '매번 긴 프롬프트를 복사·붙여넣기 하던 단계에서 벗어나, 팀의 노하우를 "스킬 패키지"로 표준화해 공유하는 흐름이 빠르게 정착하고 있습니다.',
      example: '예: "PDF 표 추출 스킬"이나 "수행평가 루브릭 검증 스킬"을 한 번 만들어 두면 에이전트가 해당 작업 시 자동으로 규칙을 읽어 실행.',
      edu: '학생들이 반복되는 문제 해결 절차를 함수와 문서(Skill)로 추상화하는 컴퓨팅 사고력(모듈화) 교육과 정확히 맞닿아 있습니다.',
      related: ['mcp', 'context-eng', 'spec-driven']
    },
    {
      id: 'computer-use',
      cat: 'agent',
      catLabel: '에이전트 · 프로토콜',
      heat: 'rise',
      heatLabel: '⚡ 실무 급상승',
      title: 'Computer Use · Browser Agent',
      en: 'Vision-Based GUI & Browser Automation',
      analogy: 'API가 없는 옛날 프로그램도 사람처럼 화면을 눈으로 보고 마우스를 클릭해 처리하는 AI',
      summary: '멀티모달 비전 모델이 컴퓨터 화면 스크린샷이나 웹 DOM 구조를 이해하고, 클릭·스크롤·입력·다운로드 같은 UI 조작을 직접 수행해 레거시 시스템까지 자동화합니다.',
      trend: '기존 RPA(고정 좌표 매크로)는 버튼 위치가 1px만 바뀌어도 깨졌지만, AI 기반 GUI 에이전트는 화면 맥락을 이해해 유연하게 대응해 업무 자동화 판도를 바꾸고 있습니다.',
      example: '예: 웹 브라우저에서 여러 사이트의 공지사항을 열어 첨부 파일을 확인하고 표로 정리하거나, 웹앱 UI 테스트를 자동 검증.',
      edu: '결제·로그인·CAPTCHA·개인정보 영역에서는 반드시 자동화를 멈추고 사람이 직접 처리해야 하는 경계(안전 가드레일)를 함께 배워야 합니다.',
      related: ['agentic-ai', 'guardrails', 'world-model']
    },
    {
      id: 'context-eng',
      cat: 'dev',
      catLabel: 'AI 개발 패러다임',
      heat: 'hot',
      heatLabel: '🔥 2025~2026 핵심 표준',
      title: 'Context Engineering (컨텍스트 엔지니어링)',
      en: 'Designing the Complete Information Environment for LLMs',
      analogy: '질문 문장 하나를 다듬는 게 아니라, AI가 일하는 책상 위에 꼭 필요한 자료·규칙·기억만 깔끔히 배치하는 기술',
      summary: '기존 "프롬프트 엔지니어링"을 대체하며 부상한 개념입니다. 시스템 지시, 검색된 문서(RAG), 대화 요약 메모리, 도구 정의, 출력 형식 등 LLM의 컨텍스트 창에 무엇을 넣고 무엇을 뺄지 동적으로 설계합니다.',
      trend: 'Andrej Karpathy와 Shopify CEO Tobi Lütke 등이 강조하면서 LinkedIn 엔지니어링 리드들의 핵심 화두가 되었습니다. "모델 탓하기 전에 컨텍스트 설계를 보라"가 새 격언입니다.',
      example: '예: 수만 줄 코드를 통째로 던져 환각을 일으키는 대신, 관련 인터페이스 파일·에러 로그·제약 조건 3가지만 선별 주입해 정확도를 급상승.',
      edu: '학생들에게 AI 활용 능력은 "마법의 주문 암기"가 아니라 "문제의 맥락·조건·근거 자료를 구조화하는 능력"임을 보여 줍니다.',
      related: ['vibe-coding', 'spec-driven', 'agentic-rag', 'tool-skills']
    },
    {
      id: 'vibe-coding',
      cat: 'dev',
      catLabel: 'AI 개발 패러다임',
      heat: 'hot',
      heatLabel: '🔥 2025~2026 핵심 표준',
      title: 'Vibe Coding (바이브 코딩)',
      en: 'Intent-Driven Conversational Software Creation',
      analogy: '벽돌을 한 장씩 직접 쌓는 대신 건축 감독처럼 의도와 느낌(Vibe)을 설명하고, 결과를 보며 AI와 대화해 앱을 완성하는 개발',
      summary: 'Andrej Karpathy가 2025년 초 제안해 전 세계로 퍼진 용어입니다. 문법 타이핑보다 "무엇을 만들고 왜 필요한가"를 자연어로 지시하고, 실행 결과를 보며 반복 수정해 빠르게 프로토타입을 구현합니다.',
      trend: '비전공자·교사·기획자도 몇 시간 만에 쓸 만한 웹 도구를 만드는 사례가 LinkedIn을 휩쓸었으며, 동시에 "유지보수·보안 부채"를 어떻게 관리할지가 2026년 핵심 토론 주제가 되었습니다.',
      example: '예: 수업에 필요한 수행평가 채점 도구나 PDF 유틸리티를 AI 코딩 도구와 대화하며 하루 만에 프로토타입 제작 후 현장에 투입.',
      edu: '바이브 코딩으로 진입장벽은 낮아졌지만, 생성된 코드의 취약점(SQLi·XSS)과 논리 오류를 검증할 기본 정보 역량은 오히려 더 중요해졌습니다.',
      related: ['spec-driven', 'context-eng', 'harness', 'guardrails']
    },
    {
      id: 'spec-driven',
      cat: 'dev',
      catLabel: 'AI 개발 패러다임',
      heat: 'rise',
      heatLabel: '⚡ 실무 급상승',
      title: 'Spec-Driven Development (스펙 기반 개발)',
      en: 'Specification-First AI Engineering',
      analogy: 'AI에게 바로 코드부터 짜라고 하지 않고, 먼저 명확한 설계도(Spec)에 합의한 뒤 구현·검증하게 하는 안전장치',
      summary: '바이브 코딩만으로는 규모가 커질수록 요구사항이 꼬이고 기존 기능이 망가집니다. 목표·입력/출력·예외 조건·완료 기준을 마크다운 명세서(Spec)로 먼저 작성해 AI와 사람의 단일 진실 원천으로 삼습니다.',
      trend: '2025년 하반기~2026년 "바이브 코딩의 성숙한 진화형"으로 LinkedIn 시니어 개발자들 사이에서 빠르게 표준 프로세스로 자리잡고 있습니다.',
      example: '예: 기능을 고치기 전 `spec.md`에 "학생 데이터 미저장, k=2~15 허용, 단위 테스트 14건 통과"를 명시한 뒤 AI가 구현하고 스스로 체크.',
      edu: '학생 수행평가에서 "코드만 제출"이 아니라 "문제 정의서(Spec) + AI 협업 로그 + 테스트 결과"를 함께 평가하는 모델에 딱 맞습니다.',
      related: ['vibe-coding', 'context-eng', 'harness', 'ai-evals']
    },
    {
      id: 'harness',
      cat: 'dev',
      catLabel: 'AI 개발 패러다임',
      heat: 'rise',
      heatLabel: '⚡ 실무 급상승',
      title: 'Harness Engineering (하네스 엔지니어링)',
      en: 'Evaluation, Sandbox & Guardrail Harness for AI',
      analogy: '강력한 경주마(AI 모델)가 트랙 밖으로 튀어나가지 않고 최고 속도를 내도록 채워 주는 마구(Harness)와 안전 펜스',
      summary: 'AI 모델 자체를 바꾸기보다 모델 주변을 감싸는 실행 환경 — 자동 테스트, 린터, 격리 샌드박스, 권한 제한, 재시도 루프, 검증 체크리스트 — 을 정교하게 설계해 실전 신뢰도를 끌어올리는 공학입니다.',
      trend: '2026년 테크 업계에서는 "같은 모델이라도 하네스 설계에 따라 실전 성능이 2~3배 차이 난다"는 인식이 확산되며 핵심 엔지니어링 역량으로 주목받고 있습니다.',
      example: '예: AI가 코드를 고칠 때마다 자동 회귀 테스트·보안 헤더 검사·실제 서버 헬스체크가 통과해야만 배포되게 묶어 두는 파이프라인.',
      edu: 'cmhong95.com의 "하네스" 섹션처럼, 학교 교육용 AI도 모델 성능만큼이나 질문 유도 규칙·개인정보 차단·채점 검증 장치가 핵심입니다.',
      related: ['spec-driven', 'ai-evals', 'guardrails', 'agentic-ai']
    },
    {
      id: 'reasoning',
      cat: 'model',
      catLabel: '모델 · 검색 · 추론',
      heat: 'hot',
      heatLabel: '🔥 2025~2026 핵심 표준',
      title: 'Reasoning Model & Test-Time Compute',
      en: 'Inference-Time Scaling & Chain-of-Thought Reasoning',
      analogy: '문제를 보자마자 직감으로 찍지 않고, 연습장에 단계별로 검산(추론 시간 연산)을 거친 뒤 답을 내는 AI',
      summary: '과거에는 훈련 데이터와 파라미터 크기만 키웠다면(Pre-training Scaling), 이제는 답을 내기 직전 AI가 스스로 사고·검증하는 시간과 연산량(Test-Time Compute)을 늘려 수학·코딩·과학 추론 정확도를 비약적으로 높입니다.',
      trend: 'o1/o3, DeepSeek-R1, Gemini·Claude 추론 모드 등장 이후 "생각하는 시간(Reasoning Effort)을 문제 난이도에 맞게 조절"하는 것이 AI 활용의 새 기준이 되었습니다.',
      example: '예: 단순 번역은 빠른 경량 모델로 즉시 처리하고, 복잡한 알고리즘 디버깅이나 데이터 분석 설계는 추론 모드로 깊이 검증.',
      edu: '"학생이 먼저 생각하고 근거를 검증하는 과정"이 AI 성능 향상 원리(추론 과정)와도 동일하다는 점을 보여 줄 수 있습니다.',
      related: ['moe-kv', 'slm-local', 'distillation']
    },
    {
      id: 'agentic-rag',
      cat: 'model',
      catLabel: '모델 · 검색 · 추론',
      heat: 'rise',
      heatLabel: '⚡ 실무 급상승',
      title: 'Agentic RAG & GraphRAG',
      en: 'Iterative Retrieval & Knowledge-Graph Augmented Generation',
      analogy: '키워드 한 번 검색하고 끝내는 게 아니라, 개념 간 관계 지도(Graph)를 따라가며 부족한 근거를 다시 찾아 확인하는 AI 검색',
      summary: '기존 단순 RAG는 유사한 문단 몇 개만 뽑아와 전체 맥락이 끊기는 한계가 있었습니다. GraphRAG는 개체·관계 그래프로 큰 그림을 파악하고, Agentic RAG는 검색 결과가 부족하면 스스로 검색어를 바꿔 재조회합니다.',
      trend: '기업 문서·법률·논문·교육 자료처럼 정확성과 출처가 생명인 분야에서 "환각을 줄이는 가장 현실적인 아키텍처"로 널리 도입되고 있습니다.',
      example: '예: 대학 학과 홈페이지·교수 연구실·최근 논문 데이터를 교차 검색해 근거 출처와 함께 전공 적합성을 분석.',
      edu: '단순 키워드 검색과 "관계·맥락 기반 탐색"의 차이를 비교하며 정보 리터러시와 출처 검증 수업을 심화할 수 있습니다.',
      related: ['context-eng', 'agentic-ai', 'ai-evals']
    },
    {
      id: 'world-model',
      cat: 'model',
      catLabel: '모델 · 검색 · 추론',
      heat: 'rise',
      heatLabel: '⚡ 실무 급상승',
      title: 'World Models & Physical AI',
      en: 'Spatial-Physical Simulation & Embodied Intelligence',
      analogy: '책으로만 세상을 배운 AI가 아니라, 중력·충돌·공간을 이해하고 로봇·센서로 현실 세계와 상호작용하는 AI',
      summary: '텍스트 예측을 넘어 3차원 공간과 물리 법칙의 인과관계를 내부 시뮬레이션으로 예측하는 월드 모델(World Model)과, 이를 휴머노이드·자율주행·스마트 센서 하드웨어에 결합한 피지컬 AI입니다.',
      trend: 'NVIDIA·Google DeepMind 등이 차세대 AI 물결로 "Physical AI & World Models"를 선언하면서 제조·로보틱스·교육 분야 LinkedIn에서 큰 주목을 받고 있습니다.',
      example: '예: 시뮬레이션 가상 공간에서 로봇 팔이나 자율주행 모형을 수만 번 학습시킨 뒤 실제 하드웨어에 적용(Sim-to-Real).',
      edu: '라즈베리파이 피코 센서·로보틱스 실습과 결합하면 "가상 시뮬레이션 → 실제 하드웨어 제어"라는 피지컬 AI의 축소판을 교실에서 체험할 수 있습니다.',
      related: ['webgpu-edge', 'computer-use', 'slm-local']
    },
    {
      id: 'distillation',
      cat: 'model',
      catLabel: '모델 · 검색 · 추론',
      heat: 'core',
      heatLabel: '🧭 필수 기본기',
      title: 'Fine-Tuning · LoRA · Distillation',
      en: 'Parameter-Efficient Adaptation & Knowledge Distillation',
      analogy: '거장(대형 모델)의 핵심 노하우만 뽑아 작고 날렵한 제자(소형 모델)에게 압축 전수(증류)하는 기술',
      summary: 'Fine-Tuning은 특정 도메인 데이터로 모델을 추가 학습하는 것이고, LoRA는 전체 가중치 대신 작은 어댑터만 학습해 비용을 1/100로 줄입니다. Distillation(지식 증류)은 거대 교사 모델의 추론 능력을 소형 학생 모델로 압축합니다.',
      trend: '오픈웨이트 모델 생태계가 커지면서 "초거대 API 종속에서 벗어나 증류된 중·소형 모델을 직접 튜닝·운영"하는 전략이 기업·학교 현장에서 현실화되었습니다.',
      example: '예: 거대 추론 모델의 풀이 과정을 증류해 7B~32B급 경량 모델이 학교 로컬 서버에서도 높은 코딩·분석 성능을 발휘.',
      edu: '기계학습 단원에서 모델 크기·추론 비용·정확도 사이의 트레이드오프를 설명할 때 핵심 개념으로 활용됩니다.',
      related: ['slm-local', 'reasoning', 'moe-kv']
    },
    {
      id: 'slm-local',
      cat: 'infra',
      catLabel: '로컬 · 인프라 · 엣지',
      heat: 'hot',
      heatLabel: '🔥 2025~2026 핵심 표준',
      title: 'SLM & Local / On-Device AI',
      en: 'Small Language Models & Zero-Leakage Local Inference',
      analogy: '외부 대형 발전소만 쓰지 않고, 우리 학교·내 노트북 안에 소형 발전기를 두어 개인정보 유출 없이 바로 쓰는 AI',
      summary: '수천억 파라미터 클라우드 LLM 대신 3B~35B급 고효율 소형 언어모델(SLM)을 양자화(Quantization)해 학교 서버나 PC·스마트폰 내부에서 직접 구동하는 방식입니다.',
      trend: 'API 과금 부담과 개인정보·기밀 유출 우려가 커지면서, 2025~2026년 교육·의료·금융·공공 분야에서 "로컬 AI 전환"이 가장 실용적인 트렌드로 떠올랐습니다.',
      example: '예: 학성고 시나브로 AI·생기부 분석·보안 실습 랩처럼 학생 질문과 문서를 외부 AI 회사로 전송하지 않고 교내 서버에서 즉시 처리.',
      edu: '개인정보 보호(Zero-Retention)와 AI 활용을 동시에 만족시키는 현실적 해법으로 학교 디지털 전환의 핵심 모델입니다.',
      related: ['sovereign-ai', 'distillation', 'moe-kv', 'webgpu-edge']
    },
    {
      id: 'sovereign-ai',
      cat: 'infra',
      catLabel: '로컬 · 인프라 · 엣지',
      heat: 'rise',
      heatLabel: '⚡ 실무 급상승',
      title: 'Sovereign AI (소버린 AI · AI 주권)',
      en: 'National & Institutional AI Infrastructure Sovereignty',
      analogy: '우리 땅의 데이터·언어·문화·규범을 남의 플랫폼에만 맡기지 않고 스스로 통제·운영할 수 있는 AI 자주권',
      summary: '국가·지자체·교육기관·기업이 자체 데이터, 컴퓨팅 인프라, 모델 선택권, 보안 정책을 독립적으로 통제해 특정 해외 빅테크 정책 변화나 데이터 반출 위험에 휘둘리지 않는 전략입니다.',
      trend: '각국 정부의 AI 인프라 투자와 맞물려 LinkedIn 정책·CTO·교육혁신 커뮤니티에서 "공공·교육 데이터의 AI 주권"이 핵심 의제로 다뤄지고 있습니다.',
      example: '예: 학교·교육청이 자체 GPU 서버와 오픈웨이트 모델로 학생 학습 데이터와 교수학습 도구를 안전하게 자립 운영.',
      edu: '정보 사회 윤리 단원에서 "기술 종속, 데이터 주권, 한국어·지역 문화 편향 문제"를 토론하는 시사 주제로 탁월합니다.',
      related: ['slm-local', 'guardrails', 'zero-trust']
    },
    {
      id: 'webgpu-edge',
      cat: 'infra',
      catLabel: '로컬 · 인프라 · 엣지',
      heat: 'core',
      heatLabel: '🧭 필수 기본기',
      title: 'WebGPU & Edge AI',
      en: 'In-Browser GPU Acceleration & Edge Device Inference',
      analogy: '무거운 프로그램을 깔거나 서버로 파일을 보내지 않아도, 웹 브라우저와 초소형 보드가 자기 GPU로 직접 AI를 돌리는 기술',
      summary: 'WebGPU는 웹 브라우저가 사용자 PC의 GPU 연산력을 안전하게 직접 활용할 수 있게 하는 차세대 웹 표준입니다. Edge AI는 클라우드를 거치지 않고 현장 기기(브라우저·SBC·마이크로컨트롤러)에서 즉각 추론합니다.',
      trend: '서버 비용 0원 + 네트워크 지연 0ms + 파일 외부 전송 0건이라는 3중 장점 덕분에 브라우저 기반 AI 도구와 교육용 웹앱이 빠르게 늘고 있습니다.',
      example: '예: 브라우저 안에서 PDF 편집·음성 인식·실시간 비전 분류를 서버 업로드 없이 즉시 처리(docs.cmhong95.com의 브라우저 전용 도구 구조).',
      edu: '학생 PC 환경(크롬북·태블릿)에서 설치 없이 바로 실습할 수 있는 보편적 정보교육 도구를 설계하는 핵심 기술입니다.',
      related: ['slm-local', 'world-model', 'moe-kv']
    },
    {
      id: 'moe-kv',
      cat: 'infra',
      catLabel: '로컬 · 인프라 · 엣지',
      heat: 'core',
      heatLabel: '🧭 필수 기본기',
      title: 'MoE & KV Cache (전문가 혼합 · 캐시 최적화)',
      en: 'Mixture of Experts & Key-Value Attention Caching',
      analogy: '질문이 들어올 때 전교생이 다 풀지 않고 해당 과목 전문가 몇 명만 호출(MoE)하고, 이미 푼 앞부분 계산은 메모장에 저장해 재활용(KV Cache)하는 비법',
      summary: 'MoE는 전체 파라미터는 크지만 토큰 하나를 처리할 때 소수의 전문가 신경망만 활성화해 속도와 지능을 동시에 잡습니다. KV Cache는 긴 문맥의 이전 계산 결과를 메모리에 보관해 대화·문서 처리 지연을 획기적으로 줄입니다.',
      trend: '최신 오픈웨이트 모델(Qwen3·DeepSeek·Mixtral 등)과 vLLM 서빙 엔진의 핵심 기술로, "왜 35B 모델이 3B 속도처럼 빠르게 돌아가는가"를 설명해 줍니다.',
      example: '예: 전체 35B 규모지만 실제 활성 파라미터는 일부만 작동하는 MoE 모델 덕분에 학교 서버 1대로 30명 동시 실습을 쾌적하게 감당.',
      edu: '컴퓨터 구조의 "캐시(Cache) 지역성"과 "분할 정복" 원리가 최신 AI 서빙 최적화에도 그대로 쓰인다는 점을 연결해 줄 수 있습니다.',
      related: ['slm-local', 'reasoning', 'distillation']
    },
    {
      id: 'ai-evals',
      cat: 'trust',
      catLabel: '보안 · 평가 · 거버넌스',
      heat: 'hot',
      heatLabel: '🔥 2025~2026 핵심 표준',
      title: 'AI Evals & LLM Observability',
      en: 'Systematic AI Evaluation & Production Tracing',
      analogy: '"눈대중으로 그럴듯해 보이네"를 끝내고, 수백 개 시험 문제로 AI 실력을 자동 채점하고 원인을 추적하는 성적표 시스템',
      summary: 'AI는 확률적으로 답하기 때문에 프롬프트 한 줄만 고쳐도 다른 질문에서 오답이 생길 수 있습니다. AI Evals는 기준 데이터셋으로 정확성·안전성·지연시간을 자동 채점하고, Observability는 에이전트의 도구 호출 경로와 실패 지점을 추적합니다.',
      trend: 'LinkedIn AI PM·엔지니어 사이에서 "Evals is the new PRD(기획서)"라는 말이 유행할 정도로 2025~2026년 프로덕션 AI의 가장 중요한 실무 역량입니다.',
      example: '예: 수행평가 채점 도구를 업데이트할 때 기존 70건 실제 학생 제출물로 회귀 검증해 "악화 0건, 개선 20건"을 수치로 확인 후 반영.',
      edu: '교사의 "사전·사후 진단(Hake 학습이득 g)"과 AI 공학의 "Evals"가 똑같이 "감(느낌)이 아닌 데이터로 효과 검증"하는 과학적 태도임을 배웁니다.',
      related: ['harness', 'spec-driven', 'guardrails']
    },
    {
      id: 'guardrails',
      cat: 'trust',
      catLabel: '보안 · 평가 · 거버넌스',
      heat: 'hot',
      heatLabel: '🔥 2025~2026 핵심 표준',
      title: 'AI Guardrails & Prompt Security',
      en: 'OWASP LLM01 Defense in Depth (Input · Isolation · DLP)',
      analogy: 'AI 앞뒤에 세우는 3중 검문소 — 위험한 명령은 입구에서 걸러 내고, 외부 문서는 격리 상자에 넣으며, 출력 직전 비밀 유출을 한 번 더 검사',
      summary: '프롬프트 인젝션(OWASP LLM 1위 위협), 탈옥(Jailbreak), 간접 문서 공격, 개인정보(PII) 유출을 막기 위해 ① 입력 패턴 탐지 ② XML 경계 태그 격리 ③ 출력 DLP 필터와 최소 권한 원칙을 결합한 다층 방어입니다.',
      trend: 'AI가 이메일·DB·결제 도구를 다루기 시작하면서 보안 사고 파급력이 커졌고, 모든 기업 AI 도입 체크리스트 1번 항목이 되었습니다.',
      example: '예: sec.cmhong95.com의 Lab 3처럼 취약 AI vs 3중 가드레일 AI를 직접 비교해 "프롬프트 문구 하나만으로는 방어가 불완전함"을 검증.',
      edu: '직접 해킹·방어를 체험할 수 있는 시나브로 사이버 보안 랩(sec.cmhong95.com) 5차시 수업과 바로 이어집니다.',
      related: ['mcp', 'agentic-ai', 'harness', 'zero-trust']
    },
    {
      id: 'zero-trust',
      cat: 'trust',
      catLabel: '보안 · 평가 · 거버넌스',
      heat: 'core',
      heatLabel: '🧭 필수 기본기',
      title: 'Zero Trust · Passkey · PQC',
      en: 'Never Trust Always Verify, FIDO2 & Post-Quantum Crypto',
      analogy: '"내부자니까 괜찮겠지"를 버리고 매번 신원을 확인(Zero Trust), 비밀번호 대신 생체·공개키로 로그인(Passkey), 미래 양자컴퓨터도 못 푸는 자물쇠(PQC)로 교체',
      summary: 'Zero Trust는 내부망이라도 모든 요청을 검증·최소 권한화하는 보안 철학, Passkey(FIDO2)는 피싱을 원천 차단하는 비밀번호 없는 인증, PQC(양자내성암호)는 양자컴퓨터의 해독 위협에 대비해 NIST가 표준화한 차세대 암호 체계입니다.',
      trend: '피싱·계정 탈취가 전체 침해의 68%를 차지하는 가운데 글로벌 빅테크의 패스키 전면 도입과 브라우저·TLS의 PQC 전환이 2025~2026년 가속화되고 있습니다.',
      example: '예: 구글·애플·깃허브 계정에 패스키와 2단계 인증(MFA) 적용 + Chrome·Cloudflare의 하이브리드 양자내성 TLS(ML-KEM) 통신.',
      edu: '정보보안 단원에서 "왜 비밀번호만으로는 한계가 있는지", "미래 양자컴퓨터 시대에 암호가 어떻게 바뀌는지"를 연결해 줍니다.',
      related: ['guardrails', 'sovereign-ai', 'slm-local']
    }
  ];

  const state = { cat: 'all', q: '', open: new Set(['mcp', 'context-eng']), quizOn: false, quizIdx: 0, quizScore: 0, quizDone: 0, quizAnswered: false };
  const byId = Object.fromEntries(TERMS.map(t => [t.id, t]));

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function renderCats() {
    const el = document.getElementById('ttCats');
    if (!el) return;
    el.innerHTML = CATS.map(c => {
      const cnt = c.id === 'all' ? TERMS.length : TERMS.filter(t => t.cat === c.id).length;
      const cls = 'tt-cat' + (state.cat === c.id ? ' active' : '');
      return '<button type="button" class="' + cls + '" data-cat="' + c.id + '">' + esc(c.label) + ' (' + cnt + ')</button>';
    }).join('');
    el.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.cat = btn.dataset.cat;
        renderCats();
        renderCards();
      });
    });
  }

  function filtered() {
    const q = state.q.trim().toLowerCase();
    return TERMS.filter(t => {
      if (state.cat !== 'all' && t.cat !== state.cat) return false;
      if (!q) return true;
      const hay = (t.title + ' ' + t.en + ' ' + t.analogy + ' ' + t.summary + ' ' + t.trend + ' ' + t.catLabel).toLowerCase();
      return hay.includes(q);
    });
  }

  function jumpToTerm(id) {
    if (!byId[id]) return;
    state.cat = 'all';
    state.q = '';
    const sEl = document.getElementById('ttSearch');
    if (sEl) sEl.value = '';
    state.open.add(id);
    renderCats();
    renderCards();
    const card = document.getElementById('term-' + id);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.add('flash');
      setTimeout(() => card.classList.remove('flash'), 1400);
    }
  }

  function renderCards() {
    const grid = document.getElementById('ttGrid');
    const countEl = document.getElementById('ttCount');
    if (!grid) return;
    const list = filtered();
    if (countEl) {
      countEl.textContent = '표시 중인 개념카드: ' + list.length + ' / ' + TERMS.length + '개 (카드의 "자세히 보기"를 누르면 트렌드 배경·실전 예시·수업 팁이 펼쳐집니다)';
    }
    if (!list.length) {
      grid.innerHTML = '<div class="tt-panel" style="grid-column:1/-1;text-align:center">검색어와 일치하는 용어가 없습니다. 다른 키워드(예: MCP, A2A, 바이브, 로컬, 보안)로 찾아보세요.</div>';
      return;
    }
    grid.innerHTML = list.map(t => {
      const isOpen = state.open.has(t.id);
      const relHtml = (t.related || []).filter(r => byId[r]).map(r =>
        '<button type="button" data-jump="' + r + '">#' + esc(byId[r].title.split('(')[0].trim()) + '</button>'
      ).join('');
      return (
        '<article class="tt-card" id="term-' + t.id + '">' +
          '<div class="tt-card-top">' +
            '<div class="tt-badges">' +
              '<span class="tt-badge">' + esc(t.catLabel) + '</span>' +
              '<span class="tt-badge ' + t.heat + '">' + esc(t.heatLabel) + '</span>' +
            '</div>' +
          '</div>' +
          '<h3>' + esc(t.title) + '<span class="tt-en">' + esc(t.en) + '</span></h3>' +
          '<div class="tt-analogy"><b>한 줄 비유</b>' + esc(t.analogy) + '</div>' +
          '<p class="tt-summary">' + esc(t.summary) + '</p>' +
          '<button type="button" class="tt-toggle" data-toggle="' + t.id + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
            (isOpen ? '상세 해설 접기 ▲' : '트렌드 배경 · 활용 예시 · 수업 팁 보기 ▼') +
          '</button>' +
          '<div class="tt-details"' + (isOpen ? '' : ' hidden') + '>' +
            '<div class="tt-dblock"><strong>📈 LinkedIn · 현업 트렌드 배경</strong>' + esc(t.trend) + '</div>' +
            '<div class="tt-dblock"><strong>🛠️ 실전 활용 예시</strong>' + esc(t.example) + '</div>' +
            '<div class="tt-dblock edu"><strong>🏫 교실 · 학생 프로젝트 적용 포인트</strong>' + esc(t.edu) + '</div>' +
            (relHtml ? '<div class="tt-rel"><span>연관 키워드</span>' + relHtml + '</div>' : '') +
          '</div>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('[data-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggle;
        if (state.open.has(id)) state.open.delete(id);
        else state.open.add(id);
        renderCards();
      });
    });
    grid.querySelectorAll('[data-jump]').forEach(btn => {
      btn.addEventListener('click', () => jumpToTerm(btn.dataset.jump));
    });
  }

  // Flashcard Quiz (비유를 보고 용어 맞히기)
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  let quizOrder = [];
  function renderQuiz() {
    const box = document.getElementById('ttQuizBox');
    if (!box) return;
    box.hidden = !state.quizOn;
    if (!state.quizOn) return;
    if (!quizOrder.length) quizOrder = shuffle(TERMS);
    const cur = quizOrder[state.quizIdx % quizOrder.length];
    const distractors = shuffle(TERMS.filter(t => t.id !== cur.id)).slice(0, 3);
    const opts = shuffle([cur, ...distractors]);
    state.quizAnswered = false;
    box.innerHTML =
      '<div class="tt-quiz-head">' +
        '<b>🎯 개념카드 퀴즈 — 한 줄 비유를 보고 알맞은 기술용어를 골라 보세요!</b>' +
        '<span>맞힌 개수: <b>' + state.quizScore + ' / ' + state.quizDone + '</b></span>' +
      '</div>' +
      '<p class="tt-quiz-q">“' + esc(cur.analogy) + '”</p>' +
      '<div class="tt-quiz-opts">' +
        opts.map(o => '<button type="button" class="tt-qopt" data-ans="' + o.id + '">' + esc(o.title) + '</button>').join('') +
      '</div>' +
      '<div class="tt-quiz-fb" id="ttQuizFb"></div>';

    box.querySelectorAll('.tt-qopt').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.quizAnswered) return;
        state.quizAnswered = true;
        state.quizDone += 1;
        const pick = btn.dataset.ans;
        const ok = pick === cur.id;
        if (ok) state.quizScore += 1;
        box.querySelectorAll('.tt-qopt').forEach(b => {
          if (b.dataset.ans === cur.id) b.classList.add('ok');
          else if (b.dataset.ans === pick) b.classList.add('bad');
        });
        const fb = document.getElementById('ttQuizFb');
        fb.innerHTML = (ok ? '✅ <b>정답입니다!</b> ' : '❌ <b>아쉽습니다!</b> 정답은 <b>' + esc(cur.title) + '</b>입니다. ') +
          esc(cur.summary) +
          ' <button type="button" class="tt-btn soft" id="ttQuizNext" style="margin-left:8px;padding:5px 12px;font-size:.8rem">다음 문제 →</button>';
        document.getElementById('ttQuizNext').addEventListener('click', () => {
          state.quizIdx += 1;
          renderQuiz();
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderCats();
    renderCards();

    const search = document.getElementById('ttSearch');
    if (search) {
      search.addEventListener('input', () => {
        state.q = search.value;
        renderCards();
      });
    }
    const expAll = document.getElementById('ttExpandAll');
    if (expAll) {
      expAll.addEventListener('click', () => {
        if (state.open.size === TERMS.length) {
          state.open.clear();
          expAll.textContent = '모두 펼치기';
        } else {
          TERMS.forEach(t => state.open.add(t.id));
          expAll.textContent = '모두 접기';
        }
        renderCards();
      });
    }
    const qBtn = document.getElementById('ttQuizToggle');
    if (qBtn) {
      qBtn.addEventListener('click', () => {
        state.quizOn = !state.quizOn;
        qBtn.textContent = state.quizOn ? '퀴즈 닫기' : '🎯 용어 퀴즈 풀기';
        renderQuiz();
      });
    }
    const printBtn = document.getElementById('ttPrintBtn');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }
    document.querySelectorAll('[data-stack-jump]').forEach(chip => {
      chip.addEventListener('click', () => jumpToTerm(chip.dataset.stackJump));
    });
  });
})();
