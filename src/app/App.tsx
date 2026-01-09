import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Nav } from '../components/layout/Nav';
import { Footer } from '../components/layout/Footer';
import { Home } from './routes/Home';
import { Feedback } from './routes/Feedback';
import { Links } from './routes/Links';
import { Join } from './routes/Join';
import { Projects } from './routes/Projects';

export function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3 }}
          className="flex-1"
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/links" element={<Links />} />
            <Route path="/join" element={<Join />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

