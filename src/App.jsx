import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import NoiseOverlay from './components/NoiseOverlay';
import CustomCursor from './components/CustomCursor';
import ParallaxContainer from './components/ParallaxContainer';

import Onboarding from './pages/Onboarding';
import Discover from './pages/Discover';
import Matches from './pages/Matches';

import { useTasteProfile } from './store/useTasteProfile';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const pageTransition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
};

function AnimatedRoutes() {
  const location = useLocation();
  const { onboardingComplete } = useTasteProfile();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            onboardingComplete ? (
              <Navigate to="/discover" replace />
            ) : (
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={pageTransition}
              >
                <Onboarding />
              </motion.div>
            )
          }
        />
        <Route
          path="/discover"
          element={
            <motion.div
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={pageTransition}
            >
              <Discover />
            </motion.div>
          }
        />
        <Route
          path="/matches"
          element={
            <motion.div
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={pageTransition}
            >
              <Matches />
            </motion.div>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ParallaxContainer>
        <NoiseOverlay />
        <CustomCursor />
        <AnimatedRoutes />
      </ParallaxContainer>
    </BrowserRouter>
  );
}

export default App;
