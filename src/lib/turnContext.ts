export interface TurnInfo {
  turn: number; // 게임 전체 턴 번호 (1부터)
  firstPlayer: 0 | 1;
  current: 0 | 1;
}

export interface Banner {
  id: string;
  text: string;
}

/** 현재 턴에 적용되는 선공/첫 턴 제한 배너를 계산한다. */
export function turnBanners(t: TurnInfo): Banner[] {
  const out: Banner[] = [];
  if (t.turn === 1) {
    out.push({ id: 'first-game', text: '선공 첫 턴: 공격·서포트 불가' });
  }
  // 각 플레이어의 자기 첫 턴 = 게임 턴 1, 2
  if (t.turn <= 2) {
    out.push({ id: 'first-own', text: '내 첫 턴: 진화 불가' });
  }
  return out;
}

/** 이번 턴에 공격이 가능한지 */
export function canAttack(t: TurnInfo): boolean {
  return t.turn !== 1;
}

export function otherPlayer(p: 0 | 1): 0 | 1 {
  return p === 0 ? 1 : 0;
}
