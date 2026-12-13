import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
import './LoveLetter.css'
import './BookCanvas.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Layout from './layout/Layout'
import Home from './pages/Home'
import LoveLetter from './pages/LoveLetter'
import Scrapbook from './pages/Scrapbook'
import Test from './pages/Test'
import OpeningAnimation from './components/OpeningAnimation'
import { startBackgroundMusic } from './utils/audio'

// 点开场按钮之后的时间轴：先滑出封面，再挂载内容。
const START_TIMINGS = {
  showContentAtMs: 260,
  hideLoaderAtMs: 1000,
}

const router = createBrowserRouter(createRoutesFromElements(
  <Route path='/' element={<Layout />}>
    <Route index element={<Home />} />
    <Route path='love-letter' element={<LoveLetter />} />
    <Route path='scrapbook' element={<Scrapbook />} />
    <Route path='test' element={<Test />} />
    <Route path='*' element={<Home />} />
  </Route>
))

const App = () => {
  const [loading, setLoading] = useState(true)
  const [showContent, setShowContent] = useState(false)
  const [animateOut, setAnimateOut] = useState(false)
  const startedRef = useRef(false)
  const timersRef = useRef([])

  useEffect(() => () => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer))
  }, [])

  /**
   * 开场按钮的唯一入口。
   * 音乐必须在这里同步播放（iOS / 微信只认手势内的 play()），
   * 然后再切场景，两件事互不等待。
   */
  const handleStart = useCallback(() => {
    if (startedRef.current) return
    startedRef.current = true

    startBackgroundMusic()

    setAnimateOut(true)
    timersRef.current = [
      window.setTimeout(() => setShowContent(true), START_TIMINGS.showContentAtMs),
      window.setTimeout(() => setLoading(false), START_TIMINGS.hideLoaderAtMs),
    ]
  }, [])

  return (
    <>
      {loading && <OpeningAnimation animateOut={animateOut} onStart={handleStart} />}
      {showContent && <RouterProvider router={router} />}
    </>
  )
}

export default App
