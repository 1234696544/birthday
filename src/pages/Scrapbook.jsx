import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { memories, reasons, scrapbook, stickerWall, timeline } from '../data/siteData'
import '../Scrapbook.css'

/* --------------------------------------------------------------------------
 * Fixed artwork + copy. Personal content lives in src/data/siteData.js.
 * ------------------------------------------------------------------------ */

const TAPE = [
  '/stickers/tape-1.webp',
  '/stickers/tape-2.webp',
  '/stickers/tape-3.webp',
  '/stickers/tape-4.webp',
  '/stickers/tape-5.webp',
  '/stickers/tape-6.webp',
  '/stickers/tape-7.webp',
]

const MEMORY_STICKERS = [
  '/stickers/bear-wave.png',
  '/stickers/bear-bunny.png',
  '/stickers/bear-shy.png',
  '/stickers/bear-hungry.png',
  '/stickers/bear-hug.png',
  '/stickers/bear-sleep.png',
]

const TIMELINE_STICKERS = [
  '/stickers/bear-wave.png',
  '/stickers/bear-hungry.png',
  '/stickers/bear-hug.png',
  '/stickers/bear-bunny.png',
  '/stickers/bear-birthday.png',
]

const MEMORY_ROTATIONS = [-3, 2.4, -1.6, 3, -2.2, 1.8]
const STICKER_ROTATIONS = [-6, 4, -3, 6, -5, 3, -2, 5]

const NAV_ITEMS = [
  { id: 'memories', label: '小熊日常' },
  { id: 'timeline', label: '生日这天' },
  { id: 'reasons', label: '六个祝福' },
  { id: 'sticker-wall', label: '贴纸墙' },
]

const SECTIONS = {
  memories: {
    kicker: '01 — 小熊日常',
    title: '这些贴纸，都是今天的你',
    subtitle: '贴得歪一点才像真的手账，太整齐反而没意思。',
  },
  timeline: {
    kicker: '02 — 生日这天',
    title: '不用赶时间的一天',
    subtitle: '从睡到自然醒开始，到许完愿结束，中间只有好吃的。',
  },
  reasons: {
    kicker: '03 — 六个祝福',
    title: '点一下，翻面还有一句',
    subtitle: '每一张都只写了一件小事，但都是真心的。',
  },
  stickers: {
    kicker: '04 — 贴纸墙',
    title: '顺手多贴了几张',
    subtitle: '吃饱的、睡着的、发呆的，都在这儿了。',
  },
}

const HEART_PATH = 'M12 21s-7.2-4.6-9.4-9C.9 8.2 3 4 7 4c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 4 0 6.1 4.2 4.4 8-2.2 4.4-9.4 9-9.4 9z'

const ReasonIcon = ({ name }) => {
  const icons = {
    bowl: (
      <>
        <path d="M3 11h18a9 9 0 0 1-18 0z" fill="currentColor" opacity="0.85" />
        <path d="M8 7c0-1.4 1-2.2 1-3.4M12 6.6c0-1.5 1-2.3 1-3.6M16 7c0-1.4 1-2.2 1-3.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
    moon: (
      <>
        <path d="M15.6 3.4a9 9 0 1 0 5 13.2A7.4 7.4 0 0 1 15.6 3.4z" fill="currentColor" opacity="0.9" />
      </>
    ),
    coin: (
      <>
        <circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M12 7.4v9.2M9.4 10.2h4a1.8 1.8 0 0 1 0 3.6h-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
    star: <path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.05 1.1-6.5-4.7-4.6 6.5-.95z" fill="currentColor" />,
    heart: <path d={HEART_PATH} fill="currentColor" />,
    cloud: (
      <>
        <path d="M7 18a4.2 4.2 0 0 1-.4-8.4 5.4 5.4 0 0 1 10.3-1.2A3.9 3.9 0 0 1 17.4 18z" fill="currentColor" opacity="0.9" />
      </>
    ),
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {icons[name] ?? icons.heart}
    </svg>
  )
}

const REASON_ICONS = ['bowl', 'moon', 'coin', 'star', 'cloud', 'heart']

const SectionHeading = ({ id, kicker, title, subtitle }) => (
  <header className="scrapbook-heading" data-reveal>
    <p className="scrapbook-kicker">{kicker}</p>
    <h2 id={id}>{title}</h2>
    <p className="scrapbook-subtitle">{subtitle}</p>
  </header>
)

const Scrapbook = () => {
  const [flippedCards, setFlippedCards] = useState(() => new Set())

  useEffect(() => {
    const revealNodes = Array.from(document.querySelectorAll('.scrapbook [data-reveal]'))

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' })

    revealNodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const toggleReason = (index) => {
    setFlippedCards((previous) => {
      const next = new Set(previous)
      if (next.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      return next
    })
  }

  return (
    <main className="scrapbook">
      <div className="scrapbook-grain" aria-hidden="true"></div>

      <div className="scrapbook-bar">
        <Link className="scrapbook-back" to="/">
          <span aria-hidden="true">←</span> {scrapbook.backHome}
        </Link>
        <span className="scrapbook-bar__note">{scrapbook.barNote}</span>
      </div>

      <header className="scrapbook-hero">
        <div className="scrapbook-hero__copy">
          <p className="scrapbook-eyebrow">{scrapbook.eyebrow}</p>
          <h1 className="scrapbook-title">
            <span>{scrapbook.titleMain}</span>
            <em>{scrapbook.titleAccent}</em>
            <svg className="scrapbook-title__underline" viewBox="0 0 420 26" preserveAspectRatio="none" aria-hidden="true">
              <path d="M4 17C88 5 176 25 416 10" pathLength="1" />
            </svg>
          </h1>
          <p className="scrapbook-intro">{scrapbook.intro}</p>

          <nav className="scrapbook-nav" aria-label={scrapbook.navLabel}>
            {NAV_ITEMS.map((item) => (
              <a key={item.id} className="scrapbook-nav__link" href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="scrapbook-hero__collage" aria-hidden="true">
          <svg className="hero-heart" viewBox="0 0 320 280">
            <path
              d="M160 252C96 204 24 146 24 86 24 46 55 18 92 18c28 0 51 15 68 42 17-27 40-42 68-42 37 0 68 28 68 68 0 60-72 118-136 166z"
              pathLength="1"
            />
          </svg>
          <div className="hero-photo">
            <img src="/stickers/bear-birthday.png" alt="" />
          </div>
          <img className="hero-tape" src={TAPE[0]} alt="" />
          <img className="hero-sticker hero-sticker--rose" src="/stickers/bear-wave.png" alt="" />
          <img className="hero-sticker hero-sticker--cat" src="/stickers/bear-bunny.png" alt="" />
          <img className="hero-sticker hero-sticker--butterfly" src="/stickers/bear-shy.png" alt="" />
          <span className="hero-scribble">生日快乐 🐻</span>
        </div>
      </header>

      <section className="scrapbook-section" aria-labelledby="memories-title">
        <span id="memories" className="scrapbook-anchor" aria-hidden="true"></span>
        <SectionHeading id="memories-title" {...SECTIONS.memories} />

        <div className="memory-grid">
          {memories.map((memory, index) => (
            <div
              className="memory-cell"
              key={`${memory.title}-${index}`}
              data-reveal
              style={{ '--delay': `${index * 70}ms` }}
            >
              <figure
                className="memory-card"
                style={{ '--rotate': `${MEMORY_ROTATIONS[index % MEMORY_ROTATIONS.length]}deg` }}
              >
                <img className="memory-tape" src={TAPE[index % TAPE.length]} alt="" aria-hidden="true" />
                <img
                  className="memory-sticker"
                  src={MEMORY_STICKERS[index % MEMORY_STICKERS.length]}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                />
                <div className="memory-photo">
                  <img
                    src={memory.image}
                    alt={memory.imageAlt}
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span className="memory-date">{memory.date}</span>
                  <h3>{memory.title}</h3>
                  <p>{memory.caption}</p>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </section>

      <section className="scrapbook-section scrapbook-section--timeline" aria-labelledby="timeline-title">
        <span id="timeline" className="scrapbook-anchor" aria-hidden="true"></span>
        <SectionHeading id="timeline-title" {...SECTIONS.timeline} />

        <div className="timeline" data-reveal>
          <svg className="timeline-spine" viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true">
            <path className="timeline-spine__path" d="M20 0C8 170 32 330 20 500s12 330 0 500" pathLength="1" />
          </svg>

          <ol className="timeline-list">
            {timeline.map((item, index) => (
              <li
                className={`timeline-item${item.highlight ? ' is-highlight' : ''}`}
                key={`${item.title}-${index}`}
                style={{ '--delay': `${index * 90}ms` }}
                data-reveal
              >
                <span className="timeline-node" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d={HEART_PATH} />
                  </svg>
                </span>
                <div className="timeline-card">
                  <span className="timeline-date">{item.date}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <img
                  className="timeline-sticker"
                  src={TIMELINE_STICKERS[index % TIMELINE_STICKERS.length]}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="scrapbook-section" aria-labelledby="reasons-title">
        <span id="reasons" className="scrapbook-anchor" aria-hidden="true"></span>
        <SectionHeading id="reasons-title" {...SECTIONS.reasons} />

        <div className="reason-grid">
          {reasons.map((reason, index) => {
            const isFlipped = flippedCards.has(index)

            return (
              <div
                className={`reason-card${isFlipped ? ' is-flipped' : ''}`}
                key={reason.front}
                data-reveal
                style={{ '--delay': `${index * 60}ms` }}
              >
                <button
                  type="button"
                  className="reason-card__button"
                  onClick={() => toggleReason(index)}
                  aria-pressed={isFlipped}
                  aria-label={`${reason.front}。${isFlipped ? reason.back : '点一下翻开背面'}`}
                >
                  <span className="reason-card__inner">
                    <span className="reason-card__face reason-card__front">
                      <span className="reason-card__icon">
                        <ReasonIcon name={REASON_ICONS[index % REASON_ICONS.length]} />
                      </span>
                      <span className="reason-card__title">{reason.front}</span>
                      <span className="reason-card__hint">点一下翻开</span>
                    </span>
                    <span className="reason-card__face reason-card__back">
                      <span className="reason-card__quote" aria-hidden="true">“</span>
                      <span className="reason-card__text">{reason.back}</span>
                      <span className="reason-card__hint">点一下收起</span>
                    </span>
                  </span>
                </button>
              </div>
            )
          })}
        </div>
      </section>

      <section className="scrapbook-section" aria-labelledby="sticker-wall-title">
        <span id="sticker-wall" className="scrapbook-anchor" aria-hidden="true"></span>
        <SectionHeading id="sticker-wall-title" {...SECTIONS.stickers} />

        <div className="sticker-wall" data-reveal>
          {stickerWall.map((sticker, index) => (
            <figure
              className="sticker-tile"
              key={sticker.src}
              style={{ '--rotate': `${STICKER_ROTATIONS[index % STICKER_ROTATIONS.length]}deg` }}
            >
              <img src={sticker.src} alt="" loading="lazy" />
              <figcaption>{sticker.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <footer className="scrapbook-footer">
        <p>{scrapbook.footer}</p>
        <Link to="/" className="scrapbook-footer__link">{scrapbook.backHome} <span aria-hidden="true">→</span></Link>
      </footer>
    </main>
  )
}

export default Scrapbook
