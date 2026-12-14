// 프로젝트 데이터. 새 프로젝트는 이 배열에 하나만 추가하면 된다.
const projectData = [
  {
    id: 'jaebom',
    title: { ko: '재봄 (arfit)', en: 'Jaebom (arfit)' },
    label: {
      ko: '캡스톤 디자인 · 2026.09 – 2026.12 · 2인 팀 · 팀장',
      en: 'Capstone Design · Sep – Dec 2026 · Team of 2 · Team lead',
    },
    body: {
      ko: '냉장고를 사기 전에 우리 집 자리에 들어가는지, 문을 끝까지 열 수 있는지 휴대폰으로 알려 주는 서비스입니다. 2026학년도 2학기 G-앵커 캡스톤디자인 경진대회에서 대상을 받았습니다.',
      en: 'A mobile web service that tells you, before you buy a refrigerator, whether it fits your space and whether its doors can fully open. Won the Grand Prize at the Fall 2026 G-Anchor Capstone Design Competition.',
    },
    points: [
      { ko: '팀장을 맡고 경진대회 발표를 진행', en: 'Led the team and presented at the competition' },
      { ko: '방 입력부터 배치, 판정 결과까지 보여 주는 웹 화면 개발', en: 'Built the web interface, from room input and placement to fit results' },
      { ko: 'API 서버와 제품 DB 개발', en: 'Built the API server and product database' },
      { ko: 'AR 배치와 방 스캔 파일 불러오기 개발', en: 'Built AR placement and room-scan import' },
    ],
    tags: ['Python', 'FastAPI', 'JavaScript', 'AR'],
    link: 'https://github.com/kunoong/capstone-ar-fit',
  },
  {
    id: 'drug-repurposing',
    title: { ko: '지식 그래프 기반 약물 재창출 연구', en: 'Drug Repurposing with Knowledge Graphs' },
    label: {
      ko: '딥러닝 텀프로젝트 · 2026.11 – 2026.12 · 4인 팀 · 팀장',
      en: 'Deep Learning term project · Nov – Dec 2026 · Team of 4 · Team lead',
    },
    body: {
      ko: '생의학 지식 그래프 Hetionet에서 유전자를 제거하면 약물 재창출 모델의 성능이 오르는 원인을 분석한 연구입니다. 유전자 제거의 효과와 음성 샘플링의 효과를 나누어 실험했습니다.',
      en: 'A study of why removing genes from the Hetionet biomedical knowledge graph improves drug repurposing models, with experiments that separate the effect of gene removal from that of negative sampling.',
    },
    points: [
      { ko: '팀장을 맡아 프로젝트 진행', en: 'Led the team' },
      { ko: 'PyTorch 모델과 학습 코드 담당', en: 'Responsible for the PyTorch models and training code' },
      { ko: 'TransE, DistMult, R-GCN 세 모델로 비교 실험', en: 'Compared three models: TransE, DistMult and R-GCN' },
    ],
    tags: ['Python', 'PyTorch', 'Knowledge Graph'],
    link: 'https://github.com/7897nikey/26-2-DL-TermProject',
  },
  {
    id: 'ohgood',
    title: { ko: '언감생心', en: 'Eongamsaengsim (언감생심)' },
    label: {
      ko: '데이터 청년캠퍼스 · 2023 · 팀 프로젝트',
      en: 'Data Youth Campus · 2023 · Team project',
    },
    body: {
      ko: 'ChatGPT의 답변에서 언어 감수성을 분석하는 웹 서비스입니다. 장애 및 병력, 성과 가족, 사회적 신분, 출신, 욕설 등의 카테고리로 차별적이거나 불쾌감을 줄 수 있는 표현을 찾아 알려 줍니다.',
      en: "A web app that checks ChatGPT's answers for language sensitivity. It flags expressions that may be discriminatory or offensive, grouped into categories such as disability & medical history, gender & family, social status, origin and profanity.",
    },
    points: [
      { ko: 'React 프론트엔드에서 OpenAI Chat Completions API로 질문 전송', en: 'React front-end that sends questions to the OpenAI Chat Completions API' },
      { ko: 'Python(pandas) 사전 매칭 기반 라벨링 스크립트로 학습 데이터셋 구축', en: 'Built a labeled dataset with a Python (pandas) dictionary-matching labeling script' },
      { ko: '카테고리별로 주의가 필요한 단어를 표시해 답변을 검토할 수 있도록 구성', en: 'Shows flagged words by category so users can review the response' },
    ],
    tags: ['React', 'OpenAI API', 'Python', 'pandas', 'Jupyter'],
    link: 'https://github.com/Adonnno/ohgoodproject',
  },
];
