import React, { useState } from 'react';
import { Search, Bell, Settings, Package, TrendingUp, ShoppingCart, DollarSign, ChevronDown, ChevronRight, BarChart3, Tag, Grid, Target, Plus, MessageSquare, Archive, MoreHorizontal, Layers } from 'lucide-react';

const Dashboard = () => {
  const [expandedCore, setExpandedCore] = useState(true);
  const [expandedMirakl, setExpandedMirakl] = useState(true);

  const stats = [
    { 
      title: 'Products', 
      value: '80,213', 
      change: '+180 new products',
      icon: Package,
      color: 'bg-blue-500'
    },
    { 
      title: 'Variants', 
      value: '3,002', 
      change: '+45 new variants',
      icon: Layers,
      color: 'bg-green-500'
    },
    { 
      title: 'Total Sales', 
      value: '$45,231.89', 
      change: '+19% from last month',
      icon: ShoppingCart,
      color: 'bg-purple-500'
    },
    { 
      title: 'Total Revenue', 
      value: '$125,450.32', 
      change: '+20.1% from last month',
      icon: DollarSign,
      color: 'bg-orange-500'
    },
    { 
      title: 'Demand', 
      value: '+12,234', 
      change: '+8.2% from last week',
      icon: TrendingUp,
      color: 'bg-indigo-500'
    },
    { 
      title: 'Growth', 
      value: '+573', 
      change: '+201 since last hour',
      icon: BarChart3,
      color: 'bg-pink-500'
    }
  ];

  const activities = [
    {
      title: 'New product added',
      description: 'Product SKU: PRD-2847 was added to inventory',
      time: '2 hours ago',
      active: true
    },
    {
      title: 'Price updated',
      description: 'Pricing updated for 15 products',
      time: '4 hours ago',
      active: true
    },
    {
      title: 'Sales forecast generated',
      description: 'Q1 2025 forecast is now available',
      time: '1 day ago',
      active: true
    }
  ];

  const quickActions = [
    { title: 'Add Product', icon: Package },
    { title: 'View Reports', icon: BarChart3 },
    { title: 'Manage Pricing', icon: DollarSign },
    { title: 'Sales Forecast', icon: ShoppingCart }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar - Claude-style */}
      <div className="w-64 bg-zinc-900 text-gray-200 flex flex-col">
        {/* Logo Section */}
        <div className="p-4 border-b border-zinc-800">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Grid className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-base text-white">MAPP</span>
          </div>
          <div className="mt-3 text-sm text-gray-400">Dashboard</div>
        </div>

        {/* Action Buttons */}
        <div className="p-3 border-b border-zinc-800 space-y-2">
          <button className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors">
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">New Chat</span>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-2 py-4">
          {/* CORE Section */}
          <div className="mb-4">
            <button
              onClick={() => setExpandedCore(!expandedCore)}
              className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-gray-400 uppercase hover:bg-zinc-800 rounded-lg transition-colors"
            >
              <div className="flex items-center space-x-2">
                <ShoppingCart className="w-4 h-4" />
                <span>CORE</span>
              </div>
              {expandedCore ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
            {expandedCore && (
              <div className="mt-1 space-y-0.5">
                <a href="#" className="block px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">Master Taxonomy</a>
                <a href="#" className="block px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">All Products</a>
                <a href="#" className="block px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">DCS Goals</a>
                <a href="#" className="block px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">Pricing & POR%</a>
                <a href="#" className="block px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">Inventory</a>
              </div>
            )}
          </div>

          {/* MIRAKL Section */}
          <div className="mb-4">
            <button
              onClick={() => setExpandedMirakl(!expandedMirakl)}
              className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-gray-400 uppercase hover:bg-zinc-800 rounded-lg transition-colors"
            >
              <div className="flex items-center space-x-2">
                <Grid className="w-4 h-4" />
                <span>MIRAKL</span>
              </div>
              {expandedMirakl ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
            {expandedMirakl && (
              <div className="mt-1 space-y-0.5">
                <a href="#" className="block px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">All Products</a>
                <a href="#" className="block px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">POR %</a>
                <a href="#" className="block px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">Product Offers</a>
                <a href="#" className="block px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">ODE UI</a>
              </div>
            )}
          </div>

          {/* Other Menu Items */}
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
        </nav>

        {/* Bottom Section */}
        <div className="p-3 border-t border-zinc-800">
          <a href="#" className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-300 hover:bg-zinc-800 rounded-lg transition-colors">
            <span className="w-4 h-4 flex items-center justify-center text-base">?</span>
            <span>Help</span>
          </a>
          <div className="mt-2 flex items-center space-x-3 px-3 py-2 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium text-xs">
              VR
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Vignesh</p>
              <p className="text-xs text-gray-400 truncate">Ravichandran</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products, orders, analytics..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* Welcome Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Welcome back, Vignesh</h2>
              <p className="text-gray-600">Here's what's happening with your store today.</p>
            </div>

            {/* Stats Grid - 2x3 Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 max-w-5xl">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-gray-600">{stat.title}</span>
                      <div className={`${stat.color} p-2 rounded-lg`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="mb-2">
                      <h3 className="text-3xl font-bold text-gray-800">{stat.value}</h3>
                    </div>
                    <p className="text-xs text-gray-600">{stat.change}</p>
                  </div>
                );
              })}
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-6">Recent Activity</h3>
                <div className="space-y-6">
                  {activities.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className={`w-2 h-2 rounded-full mt-2 ${activity.active ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-gray-800 mb-1">{activity.title}</h4>
                        <p className="text-sm text-gray-600 mb-1">{activity.description}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-6">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-4">
                  {quickActions.map((action, index) => {
                    const Icon = action.icon;
                    return (
                      <button
                        key={index}
                        className="flex flex-col items-center justify-center p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
                      >
                        <Icon className="w-8 h-8 text-gray-600 group-hover:text-blue-600 mb-3" />
                        <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">{action.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
