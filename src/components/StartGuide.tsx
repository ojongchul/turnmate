import guide from '../data/startguide.json';
import { getState, setState } from '../store/gameState';

export function StartGuide(props: { checked: string[]; onClose: () => void }) {
  const total = guide.steps.reduce((a, s) => a + s.items.length, 0);
  const done = props.checked.length;
  const toggle = (id: string) =>
    setState((g) => {
      const cur = g.startChecks ?? [];
      return { ...g, startChecks: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] };
    });
  return (
    <div class="sheet-back" onClick={props.onClose}>
      <div class="sheet" role="dialog" aria-modal="true" aria-label="처음 시작하기" onClick={(e) => e.stopPropagation()}>
        <div class="sheet-head">
          <h2>처음 시작하기 ({done}/{total})</h2>
          <button class="btn close" onClick={props.onClose} aria-label="닫기">
            ✕
          </button>
        </div>
        <div class="sheet-body">
          <p class="summary">{guide.intro}</p>
          {guide.steps.map((s) => (
            <section class="sec" key={s.id}>
              <h3>{s.title}</h3>
              {s.items.map((it) => (
                <label class="todo" key={it.id}>
                  <input type="checkbox" checked={props.checked.includes(it.id)} onChange={() => toggle(it.id)} />
                  <span>{it.text}</span>
                </label>
              ))}
            </section>
          ))}
          <button
            class="btn ghost wide"
            onClick={() => {
              if (getState().startChecks?.length && confirm('체크를 모두 지울까요?')) setState((g) => ({ ...g, startChecks: [] }));
            }}
          >
            체크 초기화
          </button>
        </div>
      </div>
    </div>
  );
}
