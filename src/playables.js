const yt = typeof window !== 'undefined' ? window.ytgame : undefined;
export const inPlayables = Boolean(yt?.game && yt?.system);
let cloudSaveLoaded = !inPlayables;

export function loadBestScore() {
  if (!inPlayables || typeof yt.game.loadData !== 'function') return Promise.resolve(0);
  return yt.game.loadData().then(raw => {
    cloudSaveLoaded = true;
    if (!raw) return 0;
    const data = JSON.parse(raw);
    const score = Number(data?.bestScore);
    return Number.isFinite(score) && score > 0 ? Math.floor(score) : 0;
  }).catch(error => {
    cloudSaveLoaded = false;
    console.warn('YouTube cloud save could not be loaded; starting a clean score session.', error);
    return 0;
  });
}

export function saveBestScore(bestScore) {
  if (!inPlayables || !cloudSaveLoaded || typeof yt.game.saveData !== 'function') return Promise.resolve();
  return yt.game.saveData(JSON.stringify({ version: 1, bestScore: Math.max(0, Math.floor(bestScore)) }))
    .catch(error => console.warn('YouTube cloud save could not be saved.', error));
}

export function registerPlayablesLifecycle({ pause, resume, audioChanged }) {
  if (!inPlayables) return;
  yt.system.onPause?.(pause);
  yt.system.onResume?.(resume);
  if (typeof yt.system.isAudioEnabled === 'function') audioChanged(yt.system.isAudioEnabled());
  yt.system.onAudioEnabledChange?.(audioChanged);
}

export function signalFirstFrameReady() {
  try { yt?.game?.firstFrameReady?.(); } catch (error) { console.warn('Playables first frame signal failed.', error); }
}

export function signalGameReady() {
  try { yt?.game?.gameReady?.(); } catch (error) { console.warn('Playables ready signal failed.', error); }
}
