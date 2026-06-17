export const SCENE_DATA = [
  {
    id: 'spring',
    title: '01. 봄마을, 시작',
    background: 'bg_spring',
    playerStartX: 140,
    groundY: 430,
    npc: { type: 'cat', key: 'cat_idle', x: 700, y: 430, label: '도서관 고양이' },
    memory: 'old_note',
    dialogue: [
      { speaker: '도서관 고양이', text: '여긴 봄마을이야. 네 이야기가 시작된 곳.' },
      { speaker: '주인공', emotion: 'thinking', text: '언젠가 멋진 사람이 되고, 지키고 싶은 사람도 지킬 수 있을까?' },
      { speaker: '시스템', text: '기억 조각을 얻었다. 낡은 노트.' }
    ]
  },
  {
    id: 'room',
    title: '02. 꿈꾸는 소년',
    background: 'bg_room',
    playerStartX: 140,
    groundY: 430,
    npc: { type: 'object', key: 'memory_icon', x: 720, y: 405, label: '책상 위 노트북' },
    memory: 'first_code',
    dialogue: [
      { speaker: '주인공', emotion: 'thinking', text: '공부하고, 만들고, 실패하고... 그래도 오늘 하나는 배웠다.' },
      { speaker: '시스템', text: '능력치가 올랐다. 개발력 +1, 용기 +1.' },
      { speaker: '시스템', text: '기억 조각을 얻었다. 첫 번째 코드.' }
    ]
  },
  {
    id: 'cafe',
    title: '03. 처음 만난 그녀',
    background: 'bg_cafe',
    playerStartX: 140,
    groundY: 430,
    npc: { type: 'girlfriend', key: 'girlfriend_idle', x: 700, y: 430, label: '그녀' },
    memory: 'small_umbrella',
    dialogue: [
      { speaker: '그녀', actor: 'girlfriend', emotion: 'smile', text: '비 오는데 우산 없어요? 같이 써요.' },
      { speaker: '주인공', actor: 'hero', emotion: 'surprised', text: '그날부터 이상하게, 비가 싫지만은 않았다.' },
      { speaker: '시스템', text: '기억 조각을 얻었다. 작은 우산.' }
    ]
  },
  {
    id: 'company',
    title: '04. 회사 생활',
    background: 'bg_company',
    playerStartX: 140,
    groundY: 430,
    npc: { type: 'slime', key: 'slime_idle', x: 720, y: 430, label: '버그 슬라임' },
    memory: 'first_badge',
    dialogue: [
      { speaker: '버그 슬라임', text: '긴급 수정! 확인 요청! 다시 긴급 수정!' },
      { speaker: '주인공', actor: 'hero', emotion: 'tired', text: '그래도 나는 도망치지 않았다. 조금씩 단단해졌다.' },
      { speaker: '시스템', text: '기억 조각을 얻었다. 첫 출근 명찰.' }
    ]
  },
  {
    id: 'night_office',
    title: '05. 야근의 숲',
    background: 'bg_night_office',
    playerStartX: 140,
    groundY: 430,
    npc: { type: 'future', key: 'future_idle', x: 720, y: 430, label: '미래의 나' },
    memory: 'late_light',
    dialogue: [
      { speaker: '미래의 나', actor: 'future', text: '야근은 이제 일상이야. 버티면 성장하겠지?' },
      { speaker: '주인공', actor: 'hero', emotion: 'thinking', text: '성장도 좋지만, 내가 사라지면 아무 의미가 없다.' },
      { speaker: '시스템', text: '기억 조각을 얻었다. 늦은 퇴근길의 불빛.' }
    ]
  },
  {
    id: 'meeting',
    title: '06. 회의 지옥',
    background: 'bg_meeting',
    playerStartX: 140,
    groundY: 430,
    npc: { type: 'future', key: 'future_idle', x: 705, y: 430, label: '회의의 망령' },
    memory: 'rewritten_plan',
    dialogue: [
      { speaker: '회의의 망령', actor: 'future', text: '또 수정이야? 대체 언제 끝나는 거냐고...' },
      { speaker: '주인공', actor: 'hero', emotion: 'smile', text: '정답보다 중요한 건, 문제를 다시 정의하는 힘이다.' },
      { speaker: '시스템', text: '기억 조각을 얻었다. 고쳐 쓴 기획서.' }
    ]
  },
  {
    id: 'river',
    title: '07. 가까워지는 우리',
    background: 'bg_river',
    playerStartX: 140,
    groundY: 430,
    npc: { type: 'girlfriend', key: 'girlfriend_idle', x: 705, y: 430, label: '그녀' },
    memory: 'river_lamp',
    dialogue: [
      { speaker: '그녀', actor: 'girlfriend', emotion: 'smile', text: '이런 시간이 좋아. 아무 말 하지 않아도 편안해.' },
      { speaker: '주인공', actor: 'hero', emotion: 'smile', text: '큰 성공보다 이런 밤이 오래 남을지도 몰라.' },
      { speaker: '시스템', text: '기억 조각을 얻었다. 강변의 가로등.' }
    ]
  },
  {
    id: 'street',
    title: '08. 함께하는 일상',
    background: 'bg_street',
    playerStartX: 140,
    groundY: 430,
    npc: { type: 'girlfriend', key: 'girlfriend_idle', x: 710, y: 430, label: '그녀' },
    memory: 'flower_smile',
    dialogue: [
      { speaker: '그녀', actor: 'girlfriend', emotion: 'shy', text: '작지만 확실한 행복. 이게 진짜 아닐까?' },
      { speaker: '주인공', actor: 'hero', emotion: 'smile', text: '맞아. 내가 계속 찾던 건 멀리 있지 않았어.' },
      { speaker: '시스템', text: '기억 조각을 얻었다. 꽃집 앞의 미소.' }
    ]
  },
  {
    id: 'choice',
    title: '09. 중요한 선택의 순간',
    background: 'bg_choice',
    playerStartX: 140,
    groundY: 430,
    npc: { type: 'future', key: 'future_idle', x: 720, y: 430, label: '미래의 나' },
    memory: 'open_hill',
    dialogue: [
      { speaker: '미래의 나', actor: 'future', text: '더 큰 성공을 좇을래, 그녀와의 시간을 지킬래?' },
      { speaker: '주인공', actor: 'hero', emotion: 'thinking', text: '지금의 선택이 우리의 미래를 바꿀 거야.' }
    ],
    choice: {
      id: 'final_choice',
      question: '무엇을 지킬까?',
      choices: [
        { text: '더 큰 성공을 좇는다', flag: 'success_path' },
        { text: '그녀와의 시간을 지킨다', flag: 'love_path' }
      ]
    },
    afterChoiceDialogue: {
      success_path: [
        { speaker: '주인공', actor: 'hero', emotion: 'thinking', text: '성공을 좇더라도, 사랑을 미뤄두는 방식은 선택하지 않을래.' },
        { speaker: '시스템', text: '닫혀 있던 유채꽃 언덕이 열렸다.' }
      ],
      love_path: [
        { speaker: '주인공', actor: 'hero', emotion: 'smile', text: '성공은 삶을 위한 수단이지, 삶을 밀어내는 이유가 아니야.' },
        { speaker: '시스템', text: '닫혀 있던 유채꽃 언덕이 열렸다.' }
      ]
    }
  },
  {
    id: 'ending_field',
    title: '10. 우리의 봄',
    background: 'bg_final_ending',
    playerStartX: 120,
    groundY: 432,
    npc: { type: 'girlfriend', key: 'girlfriend_idle', x: 730, y: 430, label: '그녀' },
    memory: 'our_spring',
    dialogue: [
      { speaker: '그녀', actor: 'girlfriend', emotion: 'smile', text: '많이 돌아왔네.' },
      { speaker: '주인공', actor: 'hero', emotion: 'smile', text: '이제 알 것 같아. 내가 지키고 싶었던 봄이 뭔지.' },
      { speaker: '그녀', actor: 'girlfriend', emotion: 'shy', text: '그럼 이제 어디 안 가는 거지?' },
      { speaker: '주인공', actor: 'hero', emotion: 'smile', text: '응. 멀리 가더라도, 너를 두고 가진 않을게.' }
    ]
  }
];
