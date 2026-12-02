import { useEffect, useState } from 'preact/hooks';
import { otherPlayer } from '../lib/turnContext';

export type DeckMode = 'full' | 'half';
export type FontSize = 'M' | 'L' | 'XL';
export type Theme = 'light' | 'dark';
export type UsedKey = 'energy' | 'supporter' | 'retreat';

export interface GameState {
  started: boolean;
  deckMode: DeckMode;
  firstPlayer: 0 | 1;
  current: 0 | 1;
  turn: number;
  /** 화면이 180° 회전된 상태인지 */
  flipped: boolean;
  used: Record<UsedKey, boolean>;
  checkupSeen: boolean;
  startChecks: string[];
  names: [string, string];
  settings: {
    rotate: boolean;
    haptics: boolean;
    wakeLock: boolean;
    fontSize: FontSize;
    theme: Theme;
  };
}

const KEY = 'turnmate:v1';

export const initialState = (): GameState => ({
  started: false,
  deckMode: 'full',
  firstPlayer: 0,
  current: 0,
  turn: 1,
  flipped: false,
  used: { energy: false, supporter: false, retreat: false },
  checkupSeen: false,
  startChecks: [],
  names: ['플레이어 A', '플레이어 B'],
  settings: {
    rotate: true,
    haptics: true,
    wakeLock: true,
    fontSize: 'L',
    theme: 'light',
  },
});

/** 턴 종료 시의 상태 전이 (순수 함수, 테스트 대상). */
export function endTurn(s: GameState): GameState {
  const next = otherPlayer(s.current);
  return {
    ...s,
    current: next,
    turn: s.turn + 1,
    flipped: s.settings.rotate ? !s.flipped : false,
    used: { energy: false, supporter: false, retreat: false },
    checkupSeen: false,
  };
}

export function startGame(s: GameState, deckMode: DeckMode, firstPlayer: 0 | 1): GameState {
  return {
    ...s,
    started: true,
    deckMode,
    firstPlayer,
    current: firstPlayer,
    turn: 1,
    // 선공이 B이면 B 쪽(맞은편)에서 읽을 수 있게 처음부터 뒤집는다
    flipped: s.settings.rotate ? firstPlayer === 1 : false,
    used: { energy: false, supporter: false, retreat: false },
    checkupSeen: false,
  };
}

function load(): GameState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const base = initialState();
      const saved = JSON.parse(raw);
      return { ...base, ...saved, settings: { ...base.settings, ...saved.settings } };
    }
  } catch {
    /* ignore */
  }
  return initialState();
}

let state: GameState = load();
const listeners = new Set<(s: GameState) => void>();

export function getState(): GameState {
  return state;
}

export function setState(fn: (s: GameState) => GameState): void {
  state = fn(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l(state));
}

export function useGame(): GameState {
  const [s, set] = useState(state);
  useEffect(() => {
    listeners.add(set);
    set(state);
    return () => {
      listeners.delete(set);
    };
  }, []);
  return s;
}
