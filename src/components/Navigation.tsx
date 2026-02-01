import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Home, Briefcase, ShoppingBag, Monitor, Palette } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const Navigation: React.FC = () => {
  const location = useLocation();
  const { isMenuOpen, setIsMenuOpen } = usePortfolio();

  const navItems = [
    { path: '/', label: 'Início', icon: Home },
    { path: '/projetos', label: 'Projetos', icon: Briefcase },
    { path: '/loja', label: 'Loja', icon: ShoppingBag },
    { path: '/setup', label: 'Setup', icon: Monitor },
    { path: '/designs', label: 'Designs', icon: Palette },
  ];
   const logoSrc = [
    { src: 'https://avatars.githubusercontent.com/u/200000866?v=4' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
          <img
            src={logoSrc[0].src}
            alt="Logo Wesley"
            className="h-10 w-10 rounded-full"
          />
            
            <span className="text-xl font-bold  text-purple-500 ">
              Wesley.xs
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-primary/20 text-primary'
                      : 'text-gray-300 hover:text-white hover:bg-card'
                  }`}
                >
                  <Icon size={18} className={isActive ? 'text-primary' : 'text-secondary'} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-card transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-lg border-t border-gray-800"
          >
            <div className="px-4 py-2 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-primary/20 text-primary'
                        : 'text-gray-300 hover:text-white hover:bg-card'
                    }`}
                  >
                    <Icon size={20} className={isActive ? 'text-primary' : 'text-secondary'} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;