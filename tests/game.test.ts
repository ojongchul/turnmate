import { describe, it, expect } from 'vitest';
import { endTurn, initialState, startGame } from '../src/store/gameState';
import { turnBanners, canAttack } from '../src/lib/turnContext';

describe('turn flow', () => {
  it('턴 종료 시 플레이어 교체, 턴 증가, 체크 초기화, 화면 회전', () => {
    let s = startGame(initialState(), 'full', 0);
    s = { ...s, used: { energy: true, supporter: true, retreat: false } };
    const n = endTurn(s);
    expect(n.current).toBe(1);
    expect(n.turn).toBe(2);
    expect(n.flipped).toBe(true);
    expect(n.used).toEqual({ energy: false, supporter: false, retreat: false });
    expect(endTurn(n).flipped).toBe(false);
  });

  it('회전 끄면 항상 정방향', () => {
    const base = initialState();
    const s = startGame({ ...base, settings: { ...base.settings, rotate: false } }, 'full', 1);
    expect(s.flipped).toBe(false);
    expect(endTurn(s).flipped).toBe(false);
  });

  it('후공 B가 선공이면 시작부터 뒤집힘', () => {
    expect(startGame(initialState(), 'full', 1).flipped).toBe(true);
  });
});

describe('turnContext', () => {
  it('1턴: 공격/서포트/진화 배너, 공격 불가', () => {
    const b = turnBanners({ turn: 1, firstPlayer: 0, current: 0 });
    expect(b.map((x) => x.id)).toEqual(['first-game', 'first-own']);
    expect(canAttack({ turn: 1, firstPlayer: 0, current: 0 })).toBe(false);
  });
  it('2턴: 진화 불가만', () => {
    expect(turnBanners({ turn: 2, firstPlayer: 0, current: 1 }).map((x) => x.id)).toEqual(['first-own']);
  });
  it('3턴 이후 배너 없음', () => {
    expect(turnBanners({ turn: 3, firstPlayer: 0, current: 0 })).toEqual([]);
  });
});
