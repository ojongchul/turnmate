import { setState, initialState } from '../store/gameState';
import type { GameState, FontSize } from '../store/gameState';

export function Settings(props: { s: GameState; onClose: () => void }) {
  const { s } = props;
  const set = (patch: Partial<GameState['settings']>) =>
    setState((g) => ({ ...g, settings: { ...g.settings, ...patch } }));
  const Toggle = (p: { label: string; k: 'rotate' | 'haptics' | 'wakeLock' }) => (
    <label class="row">
      <span>{p.label}</span>
      <input type="checkbox" checked={s.settings[p.k]} onChange={(e) => set({ [p.k]: e.currentTarget.checked })} />
    </label>
  );
  return (
    <div class="sheet-back" onClick={props.onClose}>
      <div class="sheet" role="dialog" aria-modal="true" aria-label="설정" onClick={(e) => e.stopPropagation()}>
        <div class="sheet-head">
          <h2>설정</h2>
          <button class="btn close" onClick={props.onClose} aria-label="닫기">
            ✕
          </button>
        </div>
        <div class="sheet-body">
          <Toggle label="턴 종료 시 화면 180° 회전" k="rotate" />
          <Toggle label="진동" k="haptics" />
          <Toggle label="화면 꺼짐 방지" k="wakeLock" />
          <div class="row">
            <span>글자 크기</span>
            <div class="seg">
              {(['M', 'L', 'XL'] as FontSize[]).map((f) => (
                <button class={s.settings.fontSize === f ? 'on' : ''} onClick={() => set({ fontSize: f })}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div class="row">
            <span>테마</span>
            <div class="seg">
              <button class={s.settings.theme === 'light' ? 'on' : ''} onClick={() => set({ theme: 'light' })}>
                밝게
              </button>
              <button class={s.settings.theme === 'dark' ? 'on' : ''} onClick={() => set({ theme: 'dark' })}>
                어둡게
              </button>
            </div>
          </div>
          <button
            class="btn danger wide"
            onClick={() => {
              if (confirm('진행 중인 게임을 끝내고 처음 화면으로 돌아갈까요?')) {
                setState((g) => ({ ...initialState(), settings: g.settings, names: g.names }));
                props.onClose();
              }
            }}
          >
            새 게임 / 초기화
          </button>
          <p class="fine">TurnMate는 비공식 팬 제작 도구이며 The Pokémon Company와 무관합니다. 규칙 기준: {`스탠다드 기본 규칙`}</p>
        </div>
      </div>
    </div>
  );
}
