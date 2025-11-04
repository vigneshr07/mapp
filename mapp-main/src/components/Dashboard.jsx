import React from 'react';
import { Package, TrendingUp, ShoppingCart, DollarSign, BarChart3, Layers } from 'lucide-react';
import Sidebar from './Sidebar';
import Header from './Header';

const Dashboard = ({ navigateToPage, currentPage, isCollapsed, toggleCollapse }) => {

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
      <Sidebar 
        navigateToPage={navigateToPage} 
        currentPage={currentPage} 
        isCollapsed={isCollapsed}
        toggleCollapse={toggleCollapse}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header showSearch={true} />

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
