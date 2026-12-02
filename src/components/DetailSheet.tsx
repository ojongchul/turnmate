import rules from '../data/rules.ko.json';
import presets from '../data/presets.json';
import type { DeckMode } from '../store/gameState';

type Guide = {
  title: string;
  summary: string;
  can: string[];
  cannot: string[];
  mistakes: string[];
  example: string;
};

export function DetailSheet(props: { id: string; deckMode: DeckMode; onClose: () => void }) {
  const g = (rules.guides as Record<string, Guide>)[props.id];
  const p = presets[props.deckMode];
  if (!g) return null;
  const fill = (t: string) => t.replace('{hand}', String(p.hand)).replace('{prizes}', String(p.prizes));
  const Sec = (q: { label: string; cls: string; items: string[] }) =>
    q.items.length ? (
      <section class={`sec ${q.cls}`}>
        <h3>{q.label}</h3>
        <ul>
          {q.items.map((t) => (
            <li>{fill(t)}</li>
          ))}
        </ul>
      </section>
    ) : null;
  return (
    <div class="sheet-back" onClick={props.onClose}>
      <div class="sheet" role="dialog" aria-modal="true" aria-label={g.title} onClick={(e) => e.stopPropagation()}>
        <div class="sheet-head">
          <h2>{g.title}</h2>
          <button class="btn close" onClick={props.onClose} aria-label="닫기">
            ✕
          </button>
        </div>
        <div class="sheet-body">
          <p class="summary">{fill(g.summary)}</p>
          <Sec label="✅ 할 수 있는 것" cls="can" items={g.can} />
          <Sec label="⛔ 못 하는 것" cls="cannot" items={g.cannot} />
          <Sec label="⚠ 자주 하는 실수" cls="mistake" items={g.mistakes} />
          {g.example && (
            <section class="sec example">
              <h3>💡 예시</h3>
              <p>{g.example}</p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
