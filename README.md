# TurnMate

포켓몬 카드게임 턴 가이드 PWA. 턴마다 할 수 있는 행동을 보여주고, 턴 종료 시 화면을 180° 회전해 상대가 읽을 수 있게 합니다.
자세한 설계는 [SPEC.md](SPEC.md) 참고.

> 비공식 팬 제작 도구이며 The Pokémon Company 및 관련 회사와 무관합니다.

```bash
npm install
npm run dev      # 개발 서버
npm test         # 상태 로직 테스트
npm run build    # dist/ 생성 (base: /turnmate/)
```

- 규칙 문구: `src/data/rules.ko.json`, 덱 프리셋: `src/data/presets.json` (하프덱은 `verified: false`)
- 배포: main push → GitHub Actions → GitHub Pages (저장소 Settings → Pages → Source: GitHub Actions)
- 저장소 이름이 다르면 `BASE_PATH=/이름/` 환경변수로 빌드

## 인쇄용 하프덱 구성 시트
A4 세로, 카드 실제 크기(63×88mm, 슬리브 없음) 겹침 배치. `npm run print:gen` 으로 `public/print/half-deck-sheet.html` 재생성
(장수는 `src/data/deck.json`의 half 값). PDF는 브라우저에서 해당 HTML을 **100% 배율 / 여백 없음**으로 인쇄해 저장.
