import React, { useState, useEffect } from 'react';
import { Search, Bell, Settings, ChevronDown, ChevronRight, Download, Info, ChevronLeft, Grid, ShoppingCart, Target, BarChart3, Tag, Layers, LayoutDashboard, Bot, Sparkles } from 'lucide-react';

const Sidebar = ({ navigateToPage, currentPage, isCollapsed, toggleCollapse }) => {
  const [expandedCore, setExpandedCore] = useState(true);
  const [expandedMirakl, setExpandedMirakl] = useState(true);

  // Keep relevant sections expanded when navigating to their pages
  useEffect(() => {
    if (currentPage === 'master-taxonomy' || currentPage === 'master-taxonomy-v2' || currentPage === 'master-taxonomy-v3' || currentPage === 'dcs-goals') {
      setExpandedCore(true);
    }
    if (currentPage === 'por') {
      setExpandedMirakl(true);
    }
    if (currentPage === 'powerbot' || currentPage === 'powerbot-chat' || currentPage === 'product-details') {
      // PowerBot related pages
    }
  }, [currentPage]);

  return (
    <div className={`bg-zinc-900 text-gray-200 flex flex-col transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'}`}>
      {/* Logo Section */}
      <div className="p-4 border-b border-zinc-800">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Grid className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-base text-white">MAPP</span>
            </div>
          )}
          {isCollapsed && (
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mx-auto">
              <Grid className="w-5 h-5 text-white" />
            </div>
          )}
          <button
            onClick={toggleCollapse}
            className={`p-1 text-gray-400 hover:text-white hover:bg-zinc-800 rounded transition-colors ${isCollapsed ? 'mx-auto' : ''}`}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-4">
        {/* PowerBot - Primary Action */}
        {!isCollapsed && (
          <button
            onClick={() => navigateToPage('powerbot')}
            className={`flex items-center justify-between w-full px-4 py-3.5 mb-6 rounded-xl transition-all ${
              currentPage === 'powerbot' || currentPage === 'powerbot-chat' || currentPage === 'product-details'
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-[1.02]' 
                : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:shadow-lg hover:scale-[1.02]'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Bot className="w-6 h-6" />
              <div className="text-left">
                <div className="font-semibold text-base">PowerBot</div>
                <div className="text-xs text-blue-100">Ask me anything</div>
              </div>
            </div>
            <Sparkles className="w-4 h-4" />
          </button>
        )}
        {isCollapsed && (
          <button
            onClick={() => navigateToPage('powerbot')}
            className={`flex items-center justify-center w-full px-3 py-3 rounded-xl mb-6 transition-all ${
              currentPage === 'powerbot' || currentPage === 'powerbot-chat' || currentPage === 'product-details'
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg' 
                : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:shadow-lg'
            }`}
          >
            <Bot className="w-6 h-6" />
          </button>
        )}

        {/* Dashboard Link */}
        {!isCollapsed && (
          <button
            onClick={() => navigateToPage('dashboard')}
            className={`flex items-center space-x-2 w-full px-3 py-2 text-sm rounded-lg transition-colors mb-4 ${
              currentPage === 'dashboard' 
                ? 'bg-blue-600 text-white' 
                : 'text-gray-300 hover:bg-zinc-800'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
          </button>
        )}
        {isCollapsed && (
          <button
            onClick={() => navigateToPage('dashboard')}
            className={`flex items-center justify-center w-full px-3 py-2 rounded-lg transition-colors mb-4 ${
              currentPage === 'dashboard' 
                ? 'bg-blue-600 text-white' 
                : 'text-gray-300 hover:bg-zinc-800'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
          </button>
        )}

        {/* CORE Section */}
        <div className="mb-4">
          <button
            onClick={() => setExpandedCore(!expandedCore)}
            className={`flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-gray-400 uppercase hover:bg-zinc-800 rounded-lg transition-colors ${isCollapsed ? 'justify-center' : ''}`}
          >
            {!isCollapsed && (
              <div className="flex items-center space-x-2">
                <ShoppingCart className="w-4 h-4" />
                <span>CORE</span>
              </div>
            )}
            {isCollapsed && <ShoppingCart className="w-4 h-4" />}
            {!isCollapsed && (expandedCore ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />)}
          </button>
          {expandedCore && !isCollapsed && (
            <div className="mt-1 space-y-0.5">
              <button 
                onClick={() => navigateToPage('master-taxonomy')}
                className={`block w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${
                  currentPage === 'master-taxonomy' || currentPage === 'master-taxonomy-v2' || currentPage === 'master-taxonomy-v3'
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-zinc-800'
                }`}
              >
                Master Taxonomy
              </button>
              <button 
                onClick={() => navigateToPage('all-products-core')}
                className={`block w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${
                  currentPage === 'all-products-core' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-zinc-800'
                }`}
              >
                All Products
              </button>
              <button 
                onClick={() => navigateToPage('dcs-goals')}
                className={`block w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${
                  currentPage === 'dcs-goals' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-zinc-800'
                }`}
              >
                DCS Goals
              </button>
              <a href="#" className="block px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">Pricing & POR%</a>
              <a href="#" className="block px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">Inventory</a>
            </div>
          )}
        </div>

        {/* MIRAKL Section */}
        <div className="mb-4">
          <button
            onClick={() => setExpandedMirakl(!expandedMirakl)}
            className={`flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-gray-400 uppercase hover:bg-zinc-800 rounded-lg transition-colors ${isCollapsed ? 'justify-center' : ''}`}
          >
            {!isCollapsed && (
              <div className="flex items-center space-x-2">
                <Grid className="w-4 h-4" />
                <span>MIRAKL</span>
              </div>
            )}
            {isCollapsed && <Grid className="w-4 h-4" />}
            {!isCollapsed && (expandedMirakl ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />)}
          </button>
          {expandedMirakl && !isCollapsed && (
            <div className="mt-1 space-y-0.5">
              <button 
                onClick={() => navigateToPage('all-products-mirakl')}
                className={`block w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${
                  currentPage === 'all-products-mirakl' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-zinc-800'
                }`}
              >
                All Products
              </button>
              <button 
                onClick={() => navigateToPage('por')}
                className={`block w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${
                  currentPage === 'por' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-zinc-800'
                }`}
              >
                POR %
              </button>
              <a href="#" className="block px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">Product Offers</a>
              <a href="#" className="block px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">ODE UI</a>
            </div>
          )}
        </div>

        {/* Other Menu Items */}
        {!isCollapsed && (
          <div className="space-y-0.5">
            <a href="#" className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">
              <Target className="w-4 h-4" />
              <span>Sales Forecast</span>
            </a>
            <a href="#" className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">
              <BarChart3 className="w-4 h-4" />
              <span>Price Analysis</span>
            </a>
            <a href="#" className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">
              <Tag className="w-4 h-4" />
              <span>Promotions</span>
            </a>
          </div>
        )}
      </nav>

      {/* Bottom Section */}
      <div className="p-3 border-t border-zinc-800">
        {!isCollapsed && (
          <>
            <button 
              onClick={() => navigateToPage('help')}
              className={`flex items-center space-x-2 w-full px-3 py-2 text-sm rounded-lg transition-colors ${
                currentPage === 'help' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-300 hover:bg-zinc-800'
              }`}
            >
              <span className="w-4 h-4 flex items-center justify-center text-base">?</span>
              <span>Help</span>
            </button>
            <div className="mt-2 flex items-center space-x-3 px-3 py-2 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium text-xs">
                VR
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">Vignesh</p>
                <p className="text-xs text-gray-400 truncate">Ravichandran</p>
              </div>
            </div>
          </>
        )}
        {isCollapsed && (
          <>
            <button 
              onClick={() => navigateToPage('help')}
              className={`flex items-center justify-center w-full px-3 py-2 rounded-lg mb-2 transition-colors ${
                currentPage === 'help' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-300 hover:bg-zinc-800'
              }`}
            >
              <span className="text-base">?</span>
            </button>
            <div className="flex justify-center">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium text-xs">
                VR
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Sidebar;

