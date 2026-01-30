import { Navigate, Route, Routes } from 'react-router-dom'
import { Suspense, lazy } from 'react'

const FramesIndexPage = lazy(() => import('./pages/FramesIndexPage'))
const Landing01AgencyPage = lazy(() => import('./pages/Landing01AgencyPage'))
const GroundTruthFramePage = lazy(() => import('./pages/GroundTruthFramePage'))

export default function App() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Routes>
        <Route path="/" element={<FramesIndexPage />} />
        <Route path="/landing/01-agency" element={<Landing01AgencyPage />} />
        <Route
          path="/landing/:slug"
          element={<GroundTruthFramePage group="landing" />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}
