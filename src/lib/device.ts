let lock: WakeLockSentinel | null = null;

export async function setWakeLock(on: boolean): Promise<void> {
  try {
    if (on && 'wakeLock' in navigator) {
      if (!lock) lock = await navigator.wakeLock.request('screen');
      lock.addEventListener('release', () => (lock = null));
    } else if (lock) {
      await lock.release();
      lock = null;
    }
  } catch {
    /* 지원하지 않거나 거부됨 */
  }
}

export function buzz(on: boolean, ms = 30): void {
  if (on && 'vibrate' in navigator) navigator.vibrate(ms);
}
