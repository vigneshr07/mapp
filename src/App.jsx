import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import DCSGoals from './components/DCSGoals';
import POR from './components/POR';
import MasterTaxonomy from './components/MasterTaxonomy';
import MasterTaxonomyV2 from './components/MasterTaxonomyV2';
import MasterTaxonomyV3 from './components/MasterTaxonomyV3';
import ChatBot from './components/ChatBot';
import ProductDetails from './components/ProductDetails';
import AllProductsCORE from './components/AllProductsCORE';
import AllProductsMIRAKL from './components/AllProductsMIRAKL';
import CategoryInsights from './components/CategoryInsights';
import Help from './components/Help';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [navigationParams, setNavigationParams] = useState({});

  const navigateToPage = (page, params = {}) => {
    setCurrentPage(page);
    setNavigationParams(params);
  };

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const commonProps = {
    navigateToPage,
    currentPage,
    isCollapsed,
    toggleCollapse,
    ...navigationParams,
  };

  // Handle Master Taxonomy pages (including sub-pages v2 and v3)
  if (currentPage === 'master-taxonomy' || currentPage === 'master-taxonomy-v2' || currentPage === 'master-taxonomy-v3') {
    return <MasterTaxonomy {...commonProps} />;
  }

  if (currentPage === 'category-insights') {
    return <CategoryInsights {...commonProps} />;
  }

  if (currentPage === 'dcs-goals') {
    return <DCSGoals {...commonProps} />;
  }

  if (currentPage === 'por') {
    return <POR {...commonProps} />;
  }

  if (currentPage === 'all-products-core') {
    return <AllProductsCORE {...commonProps} />;
  }

  if (currentPage === 'all-products-mirakl') {
    return <AllProductsMIRAKL {...commonProps} />;
  }

  // PowerBot related pages
  if (currentPage === 'powerbot' || currentPage === 'powerbot-chat') {
    return <ChatBot {...commonProps} />;
  }

  if (currentPage === 'product-details') {
    return <ProductDetails {...commonProps} />;
  }

  if (currentPage === 'help') {
    return <Help {...commonProps} />;
  }

  return <Dashboard {...commonProps} />;
}

export default App;
