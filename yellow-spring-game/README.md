# 노란 봄의 끝에서

여자친구에게 선물하기 위한 고해상도 픽셀아트 스토리 어드벤처 웹게임입니다.

## 현재 버전

- Phaser 3 기반
- iPhone Safari 대응
- 16:9 / 960x540 기준
- 모바일 터치 조작
- PC 키보드 조작
- 장면 10개
- 대화 시스템
- 선택지 시스템
- 기억 조각 시스템
- 엔딩 연출
- 이미지 에셋 기반 캐릭터/배경 구조

## 실행 방법

### 가장 쉬운 방법: 정적 호스팅

이 폴더 전체를 GitHub Pages, Vercel, Netlify에 올리면 됩니다.

주의: `index.html`이 Phaser CDN을 사용하므로 인터넷 연결이 필요합니다.

### 로컬 개발

```bash
npm install
npm run dev
```

브라우저에서 표시되는 주소로 접속하면 됩니다.

## iPhone 테스트

1. GitHub Pages / Vercel / Netlify에 배포합니다.
2. iPhone Safari로 배포 링크를 엽니다.
3. 하단 버튼으로 이동/대화합니다.
4. Safari 공유 버튼 → 홈 화면에 추가를 누르면 앱처럼 실행할 수 있습니다.

## 조작

PC:
- 방향키 좌/우: 이동
- Space 또는 Enter: 대화/진행

iPhone:
- 하단 ← → 버튼: 이동
- 대화 버튼: 상호작용/진행

## 에셋 교체 방법

캐릭터 퀄리티를 더 올리고 싶으면 아래 파일만 교체하면 됩니다.

```text
assets/characters/hero/hero_idle.png
assets/characters/hero/hero_walk.png
assets/characters/hero/hero_talk.png
assets/characters/hero/hero_smile.png
assets/characters/hero/hero_tired.png
assets/characters/hero/hero_thinking.png
assets/characters/hero/hero_surprised.png

assets/characters/girlfriend/girlfriend_idle.png
assets/characters/girlfriend/girlfriend_walk.png
assets/characters/girlfriend/girlfriend_talk.png
assets/characters/girlfriend/girlfriend_smile.png
assets/characters/girlfriend/girlfriend_shy.png
assets/characters/girlfriend/girlfriend_worried.png
```

현재 프레임 규격:
- frameWidth: 128
- frameHeight: 128
- 가로형 스프라이트 시트

예:
- idle: 4프레임 → 512x128
- walk: 6프레임 → 768x128
- talk: 4프레임 → 512x128

## 배경 교체 방법

```text
assets/backgrounds/
```

배경은 960x540 JPG 기준입니다.
더 높은 품질의 배경을 쓰고 싶으면 같은 파일명으로 교체하면 됩니다.

## 개발 메모

현재 배경은 고해상도 픽셀아트 장면 이미지를 기반으로 넣었고,
캐릭터는 교체 가능한 스프라이트 시트 구조로 구현했습니다.

완성도를 더 올리는 다음 단계:
1. 남자/여자 캐릭터 실제 AI 스프라이트 시트 제작
2. 배경을 캐릭터 없는 순수 배경으로 재생성
3. 배경 전경 레이어 분리
4. BGM/효과음 추가
5. 둘만 아는 이스터에그 추가
