import { useState } from 'react'
import { Link } from 'react-router'
import flag from '../assets/1.png'
import balloonOne from '../assets/balloon1.png'
import balloonTwo from '../assets/balloon2.png'
import bottomDecoration from '../assets/decorate.png'
import flowerDecoration from '../assets/decorate_flower.png'
import partyHat from '../assets/hat.png'
import smileyIcon from '../assets/smiley_icon.png'
import BookCanvas from '../components/BookCanvas'
import SmallLetter from '../components/SmallLetter'
import ScrapbookTab from '../components/ScrapbookTab'
import FortuneSlip from '../components/FortuneSlip'
import FloatingParticles from '../components/FloatingParticles'
import { home } from '../data/siteData'

const HOME_SPEED = 0.55
const TITLE_TIMING = {
  topStartSeconds: 4 * HOME_SPEED,
  bottomStartSeconds: 5 * HOME_SPEED,
  stepSeconds: 0.2 * HOME_SPEED,
}
const DECORATION_START_SECONDS = 15 * HOME_SPEED

const TITLE_TOP_LETTERS = Array.from(home.titleTop)
const TITLE_BOTTOM_LETTERS = Array.from(home.titleBottom)

const MailHeartIcon = () => (
  <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true">
    <path fill="#8B5A2B" d="M63.841 18.646c-.246-3.85-1.072-6.977-3.752-10.198c-5.369-6.439-17.71-7.511-23.23-1.312c-.963.912-1.872 2.01-2.785 3.322l-2.066 2.969l-2.067-2.969c-.916-1.312-1.827-2.411-2.79-3.322C21.627.937 9.287 2.008 3.921 8.448C1.237 11.669.412 14.796.166 18.646C-.184 30.092 8.122 39.257 9.147 40.6c5.637 6.613 11.786 12.866 18.03 18.627c1.13.989 2.106 1.812 3.082 2.628c.587.479 1.166.964 1.749 1.44c.582-.477 1.159-.961 1.743-1.44c.98-.816 1.956-1.639 3.082-2.628c6.247-5.761 12.397-12.01 18.04-18.627c1.025-1.343 9.332-10.508 8.979-21.954" />
    <path fill="#FFE082" d="M60.39 16.604a10.1 10.1 0 0 0-.457-2.909a9 9 0 0 0-1.169-2.42c-2.973-4.369-9.451-5.943-14.863-4.837c-2.111.508-4.225 1.302-5.197 3.318c-.331.865.365 1.281 1.44 1.228c3.894-.435 8.202-.043 11.645 1.63c.858.42 1.661.918 2.395 1.503c2.47 1.913 3.537 4.887 4.02 7.837c1.201-.242 1.854-1.683 2.01-2.965a10.5 10.5 0 0 0 .177-2.385" />
  </svg>
)

const EnvelopeIcon = () => (
  <svg className="w-7 h-7" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" aria-hidden="true">
    <path fill="#FFFDF6" d="M65.086 55.5H6.878A2.877 2.877 0 0 1 4 52.623V17.248A2.25 2.25 0 0 1 6.248 15h59.446A2.306 2.306 0 0 1 68 17.306v35.28a2.914 2.914 0 0 1-2.914 2.914" />
    <path fill="#E8A33D" d="M47.064 33.552A5.885 5.885 0 0 0 36 30.755a5.885 5.885 0 0 0-11.064 2.797c0 1.398.49 2.68 1.304 3.69l-.002.002L36 49.342l9.762-12.098l-.003-.002a5.86 5.86 0 0 0 1.305-3.69" />
    <g fill="none" stroke="#8B5A2B" strokeMiterlimit="10" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M65.086 55.5H6.878A2.877 2.877 0 0 1 4 52.623V17.248A2.25 2.25 0 0 1 6.248 15h59.446A2.306 2.306 0 0 1 68 17.306v35.28a2.914 2.914 0 0 1-2.914 2.914" />
      <path strokeLinecap="round" d="m5 16l15 16m47-16L52 32" />
      <path strokeLinejoin="round" d="M47.064 33.552A5.885 5.885 0 0 0 36 30.755a5.885 5.885 0 0 0-11.064 2.797c0 1.398.49 2.68 1.304 3.69l-.002.002L36 49.342l9.762-12.098l-.003-.002a5.86 5.86 0 0 0 1.305-3.69z" />
    </g>
  </svg>
)

const Home = () => {
  const [letterOpen, setLetterOpen] = useState(true)

  const renderTitle = (letters, startSeconds) => letters.map((letter, index) => (
    <span key={`${letter}-${index}`} style={{ '--t': `${startSeconds + index * TITLE_TIMING.stepSeconds}s` }}>
      {letter}
    </span>
  ))

  return (
    <>
      <div id="wrapper" style={{ '--home-speed': HOME_SPEED }}>
        <FloatingParticles />

        <div className="flag__birthday" aria-hidden="true">
          <img src={flag} alt="" width="350" className="flag__left" />
          <img src={flag} alt="" width="350" className="flag__right" />
        </div>

        <div className="content">
          <div className="left">
            <div className="title">
              <h1 className="happy">
                {renderTitle(TITLE_TOP_LETTERS, TITLE_TIMING.topStartSeconds)}
              </h1>
              <h1 className="birthday">
                {renderTitle(TITLE_BOTTOM_LETTERS, TITLE_TIMING.bottomStartSeconds)}
              </h1>
              <div className="hat" aria-hidden="true">
                <img src={partyHat} alt="" width="130" />
              </div>
            </div>

            <div className="btn flex flex-row gap-2 justify-center md:justify-start">
              <button
                onClick={() => setLetterOpen(!letterOpen)}
                id="btn__letter"
                type="button"
                aria-label={home.letterButton}
                className="!px-4"
              >
                <div className="mail flex items-center justify-center gap-2 md:text-[1rem] text-sm">
                  <MailHeartIcon />
                  <span>{home.letterButton}</span>
                </div>
              </button>
              <div id="FromRexon" className="!px-4">
                <Link to="/love-letter" aria-label={home.notesButton} className="flex items-center gap-2 md:text-[1rem] text-sm">
                  <EnvelopeIcon />
                  <span>{home.notesButton}</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="right">
            <div className="box__account">
              <FortuneSlip />

              <div className="balloon_one" aria-hidden="true">
                <img width="100px" src={balloonOne} alt="" />
              </div>
              <div className="balloon_two" aria-hidden="true">
                <img width="100px" src={balloonTwo} alt="" />
              </div>
            </div>

            <div className="cricle" aria-hidden="true">
              <div className="text__cricle">
                {home.circleText.map((char, index) => (
                  <span key={`${char}-${index}`} style={{ '--i': index + 1 }}>
                    {char}
                  </span>
                ))}
              </div>
              <span className="cricle-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <path
                    fill="#B07A3F"
                    d="M12 21s-7.5-4.7-9.6-9A5.6 5.6 0 0 1 12 6.4 5.6 5.6 0 0 1 21.6 12c-2.1 4.3-9.6 9-9.6 9z"
                  />
                </svg>
              </span>
            </div>
          </div>
        </div>

        {[1, 2, 3, 4, 5].map((n, index) => (
          <div
            key={n}
            className={`decorate_star star${n}`}
            style={{ '--t': `${DECORATION_START_SECONDS + index * 0.2 * HOME_SPEED}s` }}
          ></div>
        ))}

        <div className="decorate_flower--one" style={{ '--t': `${DECORATION_START_SECONDS}s` }} aria-hidden="true">
          <img width="20" src={flowerDecoration} alt="" />
        </div>
        <div className="decorate_flower--two" style={{ '--t': `${DECORATION_START_SECONDS + 0.3 * HOME_SPEED}s` }} aria-hidden="true">
          <img width="20" src={flowerDecoration} alt="" />
        </div>
        <div className="decorate_flower--three" style={{ '--t': `${DECORATION_START_SECONDS + 0.6 * HOME_SPEED}s` }} aria-hidden="true">
          <img width="20" src={flowerDecoration} alt="" />
        </div>

        <div className="decorate_bottom" aria-hidden="true">
          <img src={bottomDecoration} alt="" width="100" />
        </div>

        <div className="smiley__icon" aria-hidden="true">
          <img src={smileyIcon} alt="" width="100" />
        </div>

        <BookCanvas active={letterOpen} setActive={setLetterOpen} />

        <section className="smallLetter absolute bottom-0 md:bottom-2 md:left-[45%] left-[50%] -translate-x-1/2">
          <SmallLetter />
        </section>
      </div>

      <ScrapbookTab />
    </>
  )
}

export default Home
