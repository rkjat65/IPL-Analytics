import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ProtectedRoute from './components/auth/ProtectedRoute'
import ErrorBoundary from './components/ErrorBoundary'

// Every page is its own chunk, downloaded when first visited.
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Login = lazy(() => import('./pages/Login'))
const Matches = lazy(() => import('./pages/Matches'))
const MatchDetail = lazy(() => import('./pages/MatchDetail'))
const BattingRecords = lazy(() => import('./pages/BattingRecords'))
const BowlingRecords = lazy(() => import('./pages/BowlingRecords'))
const PlayerProfile = lazy(() => import('./pages/PlayerProfile'))
const Teams = lazy(() => import('./pages/Teams'))
const TeamProfile = lazy(() => import('./pages/TeamProfile'))
const Venues = lazy(() => import('./pages/Venues'))
const VenueProfile = lazy(() => import('./pages/VenueProfile'))
const Seasons = lazy(() => import('./pages/Seasons'))
const HeadToHead = lazy(() => import('./pages/HeadToHead'))
const BattingCompare = lazy(() => import('./pages/BattingCompare'))
const BowlingCompare = lazy(() => import('./pages/BowlingCompare'))
const SocialCompose = lazy(() => import('./pages/SocialCompose'))
const CricketPulse = lazy(() => import('./pages/CricketPulse'))
const PlayerImpact = lazy(() => import('./pages/PlayerImpact'))
const Charts = lazy(() => import('./pages/Charts'))
const FAQ = lazy(() => import('./pages/FAQ'))
const Records = lazy(() => import('./pages/Records'))
const Players = lazy(() => import('./pages/Players'))
const ImageCredits = lazy(() => import('./pages/ImageCredits'))
const ContentStudio = lazy(() => import('./pages/ContentStudio'))
const Matchups = lazy(() => import('./pages/Matchups'))
const Phases = lazy(() => import('./pages/Phases'))
const Fantasy = lazy(() => import('./pages/Fantasy'))
const Quiz = lazy(() => import('./pages/Quiz'))
const Admin = lazy(() => import('./pages/Admin'))
const NotFound = lazy(() => import('./pages/NotFound'))

// The legal pages live on the shared site. Loading the address from the server returns its redirect there.
function ServerRedirect() {
  useEffect(() => {
    if (import.meta.env.PROD) window.location.replace(window.location.href)
  }, [])
  return import.meta.env.PROD ? null : <p className="p-6 text-text-muted">This tool now lives on the main site.</p>
}

// Warm the chunks visitors open most, once the first page is idle.
if (typeof window !== 'undefined') {
  const warm = () => {
    import('./pages/BattingRecords'); import('./pages/Matches'); import('./pages/PlayerProfile')
  }
  ;(window.requestIdleCallback || ((cb) => setTimeout(cb, 2000)))(warm)
}

export default function App() {
  return (
    <ErrorBoundary resetKey={typeof window !== 'undefined' ? window.location.pathname : ''}>
    <Suspense fallback={<div className="min-h-screen bg-bg-primary" />}>
    <Routes>
      {/* Default: land straight on the dashboard */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      {/* Admin-only sign-in. There are no public accounts; /login stays for password-reset links. */}
      <Route path="/admin/login" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/privacy" element={<ServerRedirect />} />
      <Route path="/terms" element={<ServerRedirect />} />
      <Route path="/account-deletion" element={<ServerRedirect />} />

      {/* App routes (with sidebar/header layout) */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/matches" element={<Matches />} />
        <Route path="/matches/:matchId" element={<MatchDetail />} />
        <Route path="/batting" element={<BattingRecords />} />
        <Route path="/batting/compare" element={<BattingCompare />} />
        <Route path="/batting/:playerName" element={<PlayerProfile />} />
        <Route path="/bowling" element={<BowlingRecords />} />
        <Route path="/bowling/compare" element={<BowlingCompare />} />
        <Route path="/fantasy" element={<Fantasy />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/bowling/:playerName" element={<PlayerProfile />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/teams/:teamName" element={<TeamProfile />} />
        <Route path="/venues" element={<Venues />} />
        <Route path="/venues/:venueName" element={<VenueProfile />} />
        <Route path="/seasons" element={<Seasons />} />
        <Route path="/seasons/:year" element={<Seasons />} />
        {/* Split seasons ("2007/08") reach the router decoded as two segments; without this they fell to NotFound (Search Console: soft 404). */}
        <Route path="/seasons/:year/:half" element={<Seasons />} />
        <Route path="/players" element={<Players />} />
        <Route path="/players/:playerName" element={<PlayerProfile />} />
        <Route path="/records" element={<Records />} />
        <Route path="/matchups" element={<Matchups />} />
        <Route path="/phases" element={<Phases />} />
        <Route path="/h2h" element={<HeadToHead />} />
        <Route path="/content-studio" element={<ContentStudio />} />
        <Route path="/ask" element={<Navigate to="/dashboard" replace />} />
        <Route path="/social" element={<Navigate to="/admin/social" replace />} />
        <Route path="/charts" element={<Charts />} />
        <Route path="/pulse" element={<CricketPulse />} />
        <Route path="/player-impact" element={<PlayerImpact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/image-credits" element={<ImageCredits />} />
        <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
        <Route path="/admin/social" element={<ProtectedRoute><SocialCompose /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </Suspense>
    </ErrorBoundary>
  )
}
