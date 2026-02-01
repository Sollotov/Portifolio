import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Store from './pages/Store';
import Setup from './pages/Setup';
import Designs from './pages/Designs';
import { PortfolioProvider } from './context/PortfolioContext';

function App() {
  return (
    <PortfolioProvider>
      <Router>
        <div className="min-h-screen bg-black text-white">
          <Layout>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projetos" element={<Projects />} />
                <Route path="/loja" element={<Store />} />
                <Route path="/setup" element={<Setup />} />
                <Route path="/designs" element={<Designs />} />
              </Routes>
            </AnimatePresence>
          </Layout>
        </div>
      </Router>
    </PortfolioProvider>
  );
}

export default App;