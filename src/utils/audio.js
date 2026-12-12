/**
 * 背景音乐控制。
 *
 * 关键点：iOS Safari 和微信内置浏览器只允许在「用户手势」的同一个调用栈里
 * 调 play()。所以这里全部同步执行，不包 await、不包 setTimeout，
 * 由“开场按钮”的 onTouchStart / onClick 直接调用。
 *
 * 音乐文件：public/music/bgm.mp3
 */

const AUDIO_ID = 'bgm';
const MUSIC_SRC = '/music/bgm.mp3';

let audioEl = null;
let started = false;

const getAudioEl = () => {
  if (audioEl) return audioEl;

  const existing = typeof document === 'undefined'
    ? null
    : document.getElementById(AUDIO_ID);

  if (existing) {
    audioEl = existing;
  } else if (typeof Audio !== 'undefined') {
    audioEl = new Audio(MUSIC_SRC);
    audioEl.id = AUDIO_ID;
    audioEl.setAttribute('playsinline', 'true');
    audioEl.setAttribute('webkit-playsinline', 'true');
    if (typeof document !== 'undefined' && document.body) {
      document.body.appendChild(audioEl);
    }
  }

  if (audioEl) {
    audioEl.loop = true;
    audioEl.preload = 'auto';
    audioEl.volume = 0.65;
  }

  return audioEl;
};

/** 播放。可以在同一次点击里重复调用，只有第一次真正生效。 */
export const startBackgroundMusic = () => {
  const audio = getAudioEl();
  if (!audio) return;

  if (started && !audio.paused) return;
  started = true;

  const promise = audio.play();

  // 微信偶尔会拒掉第一次 play()：补一次 load + play，仍然同步在手势内。
  if (promise && typeof promise.then === 'function') {
    promise.catch(() => {
      try {
        audio.load();
        const retry = audio.play();
        if (retry && typeof retry.catch === 'function') retry.catch(() => {});
      } catch {
        /* 浏览器明确拒绝时不做任何事，页面照常可用 */
      }
    });
  }
};

export const pauseBackgroundMusic = () => {
  if (audioEl && !audioEl.paused) audioEl.pause();
};

export const isBackgroundMusicPlaying = () => Boolean(audioEl && !audioEl.paused);
