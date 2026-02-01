import React, { createContext, useContext, useState, ReactNode } from 'react';

interface PortfolioContextType {
  selectedProject: any;
  setSelectedProject: (project: any) => void;
  projectFilter: string;
  setProjectFilter: (filter: string) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};

export const PortfolioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectFilter, setProjectFilter] = useState('all');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <PortfolioContext.Provider
      value={{
        selectedProject,
        setSelectedProject,
        projectFilter,
        setProjectFilter,
        isMenuOpen,
        setIsMenuOpen,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};