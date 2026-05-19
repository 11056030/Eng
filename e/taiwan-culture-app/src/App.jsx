import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import { useStore } from './store/useStore';

// Lazy load pages for better performance
const Home = React.lazy(() => import('./pages/Home'));
const Onboarding = React.lazy(() => import('./pages/Onboarding'));
const MapPage = React.lazy(() => import('./pages/Map'));
const Learning = React.lazy(() => import('./pages/Learning'));
const Favorites = React.lazy(() => import('./pages/Favorites'));
const FoodDetail = React.lazy(() => import('./pages/FoodDetail'));

function LoadingFallback() {
  return (
    <div className="flex justify-center items-center h-full w-full" style={{ minHeight: '100vh' }}>
      <div className="text-secondary">Loading...</div>
    </div>
  );
}

function App() {
  const hasSeenOnboarding = useStore(state => state.hasSeenOnboarding);

  return (
    <React.Suspense fallback={<LoadingFallback />}>
      <Routes>
        {!hasSeenOnboarding && (
          <Route path="/" element={<Onboarding />} />
        )}
        <Route element={<Layout />}>
          <Route path="/" element={hasSeenOnboarding ? <Home /> : <Navigate to="/" replace />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/favorites" element={<Favorites />} />
        </Route>
        {/* Detail page without bottom nav */}
        <Route path="/food/:id" element={<FoodDetail />} />
      </Routes>
    </React.Suspense>
  );
}

export default App;
