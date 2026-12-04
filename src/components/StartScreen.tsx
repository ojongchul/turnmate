import { useState } from 'preact/hooks';
import presets from '../data/presets.json';
import { setState, startGame } from '../store/gameState';
import type { DeckMode, GameState } from '../store/gameState';

export function StartScreen(props: { s: GameState; onGuide: (id: string) => void; onDeck: (m: DeckMode) => void; onStartGuide: () => void; onSettings: () => void }) {
  const { s } = props;
  const [mode, setMode] = useState<DeckMode>(s.deckMode);
  const [first, setFirst] = useState<0 | 1>(0);
  const [coin, setCoin] = useState('');
  const p = presets[mode];
  const toss = () => {
    const r = Math.random() < 0.5 ? 0 : 1;
    setCoin(r === 0 ? '앞면' : '뒷면');
  };
  return (
    <div class="start">
      <header class="top">
        <h1>TurnMate</h1>
        <button class="btn icon" onClick={props.onSettings} aria-label="설정">
          ⚙
        </button>
      </header>
      <p class="tag">포켓몬 카드게임 턴 가이드</p>

      <h2 class="lbl">덱 종류</h2>
      <div class="seg big">
        {(Object.keys(presets) as DeckMode[]).map((k) => (
          <button class={mode === k ? 'on' : ''} onClick={() => setMode(k)}>
            {presets[k].label} {presets[k].deck}장
          </button>
        ))}
      </div>
      <p class="stats">
        시작 패 {p.hand}장 · 사이드 {p.prizes}장 · 동명 카드 {p.sameName}장까지 · 벤치 최대 {p.bench}
      </p>
      {p.unofficial.length > 0 && <p class="badge">비공식 기준: {p.unofficial.join(', ')}</p>}
      {p.tips.length > 0 && (
        <ul class="tips">
          {p.tips.map((t) => (
            <li>{t}</li>
          ))}
        </ul>
      )}

      <h2 class="lbl">선공</h2>
      <div class="seg big">
        <button class={first === 0 ? 'on' : ''} onClick={() => setFirst(0)}>
          {s.names[0]}
        </button>
        <button class={first === 1 ? 'on' : ''} onClick={() => setFirst(1)}>
          {s.names[1]}
        </button>
      </div>
      <button class="btn ghost" onClick={toss}>
        🪙 동전 던지기 {coin && `→ ${coin}`}
      </button>

      <button class="btn ghost" onClick={props.onStartGuide}>
        🌱 처음 시작하기 (카드가 뒤섞여 있다면)
      </button>
      <button class="btn ghost" onClick={() => props.onDeck(mode)}>
        🃏 덱 구성 가이드 ({p.label})
      </button>
      <a class="btn ghost linkbtn" href={`${import.meta.env.BASE_URL}print/turnmate-half-deck-a4.pdf`} target="_blank" rel="noopener">
        🖨 인쇄용 하프덱 구성 시트 (A4 PDF)
      </a>
      <div class="links">
        <button class="btn ghost" onClick={() => props.onGuide('setup')}>
          게임 준비 방법
        </button>
        <button class="btn ghost" onClick={() => props.onGuide('win')}>
          승리 조건
        </button>
      </div>

      <button class="btn primary end" onClick={() => setState((g) => startGame(g, mode, first))}>
        게임 시작
      </button>
    </div>
  );
}
