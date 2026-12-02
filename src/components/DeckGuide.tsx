import deck from '../data/deck.json';
import presets from '../data/presets.json';
import type { DeckMode } from '../store/gameState';

export function DeckGuide(props: { mode: DeckMode; onClose: () => void }) {
  const d = deck[props.mode];
  const p = presets[props.mode];
  const total = d.groups.reduce((a, g) => a + g.def, 0);
  return (
    <div class="sheet-back" onClick={props.onClose}>
      <div class="sheet" role="dialog" aria-modal="true" aria-label="덱 구성 가이드" onClick={(e) => e.stopPropagation()}>
        <div class="sheet-head">
          <h2>덱 구성 · {p.label} {p.deck}장</h2>
          <button class="btn close" onClick={props.onClose} aria-label="닫기">
            ✕
          </button>
        </div>
        <div class="sheet-body">
          <section class="sec can">
            <h3>📏 규칙 (반드시 지킬 것)</h3>
            <ul>
              {d.rules.map((r) => (
                <li>{r}</li>
              ))}
            </ul>
          </section>

          <section class="sec">
            <h3>📊 기본 추천 구성 (합계 {total}장)</h3>
            <div class="bar" role="img" aria-label={d.groups.map((g) => `${g.label} ${g.def}장`).join(', ')}>
              {d.groups.map((g) => (
                <div style={{ flex: g.def, background: g.color }}>{g.def}</div>
              ))}
            </div>
            {d.groups.map((g) => (
              <div class="grp" key={g.id}>
                <div class="grp-h">
                  <i style={{ background: g.color }} />
                  <b>{g.label}</b>
                  <span>
                    기본 {g.def}장 <small>(권장 {g.min}~{g.max})</small>
                  </span>
                </div>
                <ul>
                  {g.sub.map(([k, v]) => (
                    <li>
                      <b>{k}</b> {v}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section class="sec mistake">
            <h3>💡 팁</h3>
            <ul>
              {d.tips.map((t) => (
                <li>{t}</li>
              ))}
            </ul>
          </section>
          <p class="fine">{deck.disclaimer}</p>
        </div>
      </div>
    </div>
  );
}
