import { useState } from 'preact/hooks';
import rules from '../data/rules.ko.json';
import presets from '../data/presets.json';
import { endTurn, setState } from '../store/gameState';
import type { GameState, UsedKey } from '../store/gameState';
import { turnBanners } from '../lib/turnContext';
import { buzz } from '../lib/device';

const CHECKS: { k: UsedKey; label: string }[] = [
  { k: 'energy', label: '에너지' },
  { k: 'supporter', label: '서포트' },
  { k: 'retreat', label: '후퇴' },
];

export function GameScreen(props: { s: GameState; onGuide: (id: string) => void; onSettings: () => void }) {
  const { s } = props;
  const [warn, setWarn] = useState(false);
  const banners = turnBanners({ turn: s.turn, firstPlayer: s.firstPlayer, current: s.current });
  const preset = presets[s.deckMode];

  const open = (id: string) => {
    if (id === 'checkup') setState((g) => ({ ...g, checkupSeen: true }));
    setWarn(false);
    props.onGuide(id);
  };

  const finish = () => {
    if (!s.checkupSeen && !warn) {
      setWarn(true);
      buzz(s.settings.haptics, 15);
      return;
    }
    buzz(s.settings.haptics, 40);
    setWarn(false);
    setState(endTurn);
  };

  return (
    <div class="game">
      <header class="top">
        <div class="who">
          <b class="turn">턴 {s.turn}</b>
          <span class="name">{s.names[s.current]}</span>
          <span class="mode">{preset.label}</span>
        </div>
        <button class="btn icon" onClick={props.onSettings} aria-label="설정">
          ⚙
        </button>
      </header>

      <div class="banners">
        {banners.map((b) => (
          <div class="banner" key={b.id}>
            ⚠ {b.text}
          </div>
        ))}
      </div>

      <main class="phases">
        {rules.phases.map((p) =>
          p.id === 'main' ? (
            <section class="phase main" key={p.id}>
              <button class="phase-head" onClick={() => open('main')}>
                <b>{p.title}</b>
                <span>{p.line}</span>
                <i>›</i>
              </button>
              <div class="chips">
                {rules.mainActions.map((a) => (
                  <button class="chip" key={a.id} onClick={() => open(a.id)}>
                    <b>{a.title}</b>
                    <small>{a.limit}</small>
                  </button>
                ))}
              </div>
            </section>
          ) : (
            <button
              class={`phase ${p.id === 'checkup' && s.checkupSeen ? 'done' : ''}`}
              key={p.id}
              onClick={() => open(p.id)}
            >
              <b>{p.title}</b>
              <span>{p.line}</span>
              <i>{p.id === 'checkup' && s.checkupSeen ? '✓' : '›'}</i>
            </button>
          ),
        )}
      </main>

      <div class="checks" role="group" aria-label="이번 턴 사용 체크">
        {CHECKS.map((c) => (
          <button
            key={c.k}
            class={`check ${s.used[c.k] ? 'on' : ''}`}
            aria-pressed={s.used[c.k]}
            onClick={() => setState((g) => ({ ...g, used: { ...g.used, [c.k]: !g.used[c.k] } }))}
          >
            <span>{s.used[c.k] ? '✔' : '☐'}</span> {c.label}
          </button>
        ))}
      </div>

      <button class={`btn primary end ${warn ? 'warn' : ''}`} onClick={finish}>
        {warn ? '체크업 안 봤어요 · 한 번 더 누르면 종료' : '턴 종료 ↻'}
      </button>
    </div>
  );
}
