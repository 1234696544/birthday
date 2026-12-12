import { useCallback, useEffect, useRef, useState } from 'react';
import { fortune, fortuneSlips } from '../data/siteData';
import '../FortuneSlip.css';

/* 翻牌动画的时间轴：中途换签，结束再解锁按钮 */
const SWAP_AT_MS = 260;
const FLIP_END_MS = 700;

const FortuneSlip = () => {
  const [slipIndex, setSlipIndex] = useState(-1);
  const [drawCount, setDrawCount] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const swapTimer = useRef(0);
  const endTimer = useRef(0);

  useEffect(() => () => {
    window.clearTimeout(swapTimer.current);
    window.clearTimeout(endTimer.current);
  }, []);

  const drawSlip = useCallback(() => {
    if (isFlipping || fortuneSlips.length === 0) return;

    let nextIndex = Math.floor(Math.random() * fortuneSlips.length);

    // 连续抽签不重复：与上一支相同时，往后错开随机支数。
    if (fortuneSlips.length > 1 && nextIndex === slipIndex) {
      const offset = 1 + Math.floor(Math.random() * (fortuneSlips.length - 1));
      nextIndex = (nextIndex + offset) % fortuneSlips.length;
    }

    setIsFlipping(true);
    window.clearTimeout(swapTimer.current);
    window.clearTimeout(endTimer.current);

    swapTimer.current = window.setTimeout(() => {
      setSlipIndex(nextIndex);
      setDrawCount((count) => count + 1);
    }, SWAP_AT_MS);

    endTimer.current = window.setTimeout(() => setIsFlipping(false), FLIP_END_MS);
  }, [isFlipping, slipIndex]);

  const hasSlip = slipIndex >= 0;
  const slip = hasSlip ? fortuneSlips[slipIndex] : null;

  return (
    <section className="fortune" aria-labelledby="fortune-heading">
      <div className="fortune-stage">
        <span className="fortune-tape" aria-hidden="true">
          <img src={fortune.tape} alt="" />
        </span>

        <p className="fortune-kicker">🍯 小熊签筒</p>
        <h2 id="fortune-heading" className="fortune-heading">{fortune.heading}</h2>
        <p className="fortune-subtitle">{fortune.subtitle}</p>

        <div className={`fortune-card${isFlipping ? ' is-flipping' : ''}${hasSlip ? ' has-slip' : ''}`}>
          {hasSlip ? (
            <article className="fortune-slip" key={drawCount} aria-live="polite">
              <span className="fortune-slip__emoji" aria-hidden="true">{slip.emoji}</span>{' '}
              <span className="fortune-slip__title">{slip.title}：</span>
              <span className="fortune-slip__text">{slip.text}</span>
            </article>
          ) : (
            <button
              type="button"
              className="fortune-cover"
              onClick={drawSlip}
              aria-label={fortune.coverHint}
            >
              <img className="fortune-mascot" src={fortune.mascot} alt={fortune.mascotAlt} />
              <span className="fortune-cover__title">{fortune.coverTitle}</span>
              <span className="fortune-cover__hint">{fortune.coverHint}</span>
            </button>
          )}

          <img className="fortune-sticker" src="/stickers/bear-hug.png" alt="" aria-hidden="true" />
        </div>

        <div className="fortune-actions">
          <button
            type="button"
            className="fortune-button"
            onClick={drawSlip}
            disabled={isFlipping}
          >
            <span>{hasSlip ? fortune.redrawButton : fortune.drawButton}</span>
            <span aria-hidden="true">🐾</span>
          </button>
          <p className="fortune-count">{fortuneSlips.length} {fortune.countSuffix}</p>
        </div>
      </div>
    </section>
  );
};

export default FortuneSlip;
