import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Shell } from './components/Shell'
import { PostView, StoryView } from './pages/AssetView'
import { Brief } from './pages/Brief'
import { Profile } from './pages/Profile'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Shell>
          <Routes>
            <Route path="/" element={<Profile />} />
            <Route path="/post/:id" element={<PostView />} />
            <Route path="/story/:id" element={<StoryView />} />
            <Route path="/brief" element={<Brief />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Shell>
      </MotionConfig>
    </LazyMotion>
  )
}
