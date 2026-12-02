import { useEffect, useState } from 'preact/hooks';
import { useGame } from './store/gameState';
import { GameScreen } from './components/GameScreen';
import { StartScreen } from './components/StartScreen';
import { DetailSheet } from './components/DetailSheet';
import { Settings } from './components/Settings';
import { StartGuide } from './components/StartGuide';
import { DeckGuide } from './components/DeckGuide';
import type { DeckMode } from './store/gameState';
import { setWakeLock } from './lib/device';

export function App() {
  const s = useGame();
  const [guide, setGuide] = useState<string | null>(null);
  const [settings, setSettings] = useState(false);
  const [startGuide, setStartGuide] = useState(false);
  const [deck, setDeck] = useState<DeckMode | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = s.settings.theme;
    document.documentElement.dataset.font = s.settings.fontSize;
  }, [s.settings.theme, s.settings.fontSize]);

  useEffect(() => {
    if (!s.settings.wakeLock) return void setWakeLock(false);
    setWakeLock(true);
    const onVis = () => document.visibilityState === 'visible' && setWakeLock(true);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [s.settings.wakeLock]);

  return (
    <div class={`app ${s.flipped ? 'flipped' : ''}`}>
      {s.started ? (
        <GameScreen s={s} onGuide={setGuide} onSettings={() => setSettings(true)} />
      ) : (
        <StartScreen s={s} onGuide={setGuide} onDeck={setDeck} onStartGuide={() => setStartGuide(true)} onSettings={() => setSettings(true)} />
      )}
      {guide && <DetailSheet id={guide} deckMode={s.deckMode} onClose={() => setGuide(null)} />}
      {startGuide && <StartGuide checked={s.startChecks ?? []} onClose={() => setStartGuide(false)} />}
      {deck && <DeckGuide mode={deck} onClose={() => setDeck(null)} />}
      {settings && <Settings s={s} onClose={() => setSettings(false)} />}
    </div>
  );
}
