import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import DCSGoals from './components/DCSGoals';
import POR from './components/POR';
import MasterTaxonomy from './components/MasterTaxonomy';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navigateToPage = (page) => {
    setCurrentPage(page);
  };

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const commonProps = {
    navigateToPage,
    currentPage,
    isCollapsed,
    toggleCollapse,
  };

  if (currentPage === 'master-taxonomy') {
    return <MasterTaxonomy {...commonProps} />;
  }

  if (currentPage === 'dcs-goals') {
    return <DCSGoals {...commonProps} />;
  }

  if (currentPage === 'por') {
    return <POR {...commonProps} />;
  }

  return <Dashboard {...commonProps} />;
}

export default App;
