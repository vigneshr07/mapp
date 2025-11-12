import React, { useState } from 'react';
import { Package, TrendingUp, TrendingDown, Layers, Grid, AlertCircle, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import Sidebar from './Sidebar';
import PageLayout from './PageLayout';

const CategoryInsights = ({ navigateToPage, currentPage, isCollapsed, toggleCollapse }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [priceChangePeriod, setPriceChangePeriod] = useState('24h');
  const [outOfStockPeriod, setOutOfStockPeriod] = useState('24h');

  // Taxonomy summary data
  const taxonomySummary = {
    departments: 2,
    classes: 15,
    subClasses: 89,
    totalProducts: 2450
  };

  // Department distribution data
  const departmentData = [
    { name: 'Computers & Electronics', count: 1420, percentage: 58 },
    { name: 'Appliances', count: 1030, percentage: 42 }
  ];

  // Price changes data with different time periods
  const priceChangesData = {
    '24h': [
      { category: 'Laptops', increased: 12, decreased: 5 },
      { category: 'iPads', increased: 8, decreased: 3 },
      { category: 'Monitors', increased: 15, decreased: 7 },
      { category: 'Phones', increased: 20, decreased: 10 },
      { category: 'Appliances', increased: 18, decreased: 12 }
    ],
    '3d': [
      { category: 'Laptops', increased: 45, decreased: 22 },
      { category: 'iPads', increased: 32, decreased: 18 },
      { category: 'Monitors', increased: 38, decreased: 25 },
      { category: 'Phones', increased: 56, decreased: 34 },
      { category: 'Appliances', increased: 48, decreased: 38 }
    ],
    '7d': [
      { category: 'Laptops', increased: 98, decreased: 54 },
      { category: 'iPads', increased: 78, decreased: 42 },
      { category: 'Monitors', increased: 85, decreased: 58 },
      { category: 'Phones', increased: 125, decreased: 76 },
      { category: 'Appliances', increased: 110, decreased: 82 }
    ]
  };

  // Out of stock products with different time periods
  const outOfStockData = {
    '24h': [
      { category: 'Laptops', count: 8, productNames: ['Dell XPS 15', 'MacBook Pro 14"', 'HP Spectre x360'] },
      { category: 'iPads', count: 5, productNames: ['iPad Pro 12.9"', 'iPad Air'] },
      { category: 'Monitors', count: 12, productNames: ['Samsung 27" 4K', 'LG UltraWide'] },
      { category: 'Phones', count: 15, productNames: ['iPhone 15 Pro', 'Samsung Galaxy S24'] },
      { category: 'Smart Home', count: 6, productNames: ['Nest Thermostat', 'Ring Doorbell'] }
    ],
    '3d': [
      { category: 'Laptops', count: 24, productNames: ['Dell XPS 15', 'MacBook Pro 14"', 'HP Spectre x360'] },
      { category: 'iPads', count: 18, productNames: ['iPad Pro 12.9"', 'iPad Air'] },
      { category: 'Monitors', count: 32, productNames: ['Samsung 27" 4K', 'LG UltraWide'] },
      { category: 'Phones', count: 45, productNames: ['iPhone 15 Pro', 'Samsung Galaxy S24'] },
      { category: 'Smart Home', count: 22, productNames: ['Nest Thermostat', 'Ring Doorbell'] }
    ],
    '7d': [
      { category: 'Laptops', count: 58, productNames: ['Dell XPS 15', 'MacBook Pro 14"', 'HP Spectre x360'] },
      { category: 'iPads', count: 42, productNames: ['iPad Pro 12.9"', 'iPad Air'] },
      { category: 'Monitors', count: 68, productNames: ['Samsung 27" 4K', 'LG UltraWide'] },
      { category: 'Phones', count: 98, productNames: ['iPhone 15 Pro', 'Samsung Galaxy S24'] },
      { category: 'Smart Home', count: 48, productNames: ['Nest Thermostat', 'Ring Doorbell'] }
    ]
  };

  // Class distribution (top 10)
  const classDistribution = [
    { name: 'Computers', value: 450 },
    { name: 'iPad & Tablets', value: 280 },
    { name: 'Smart Home', value: 195 },
    { name: 'Video Games', value: 175 },
    { name: 'Phones', value: 320 },
    { name: 'Major Kitchen', value: 380 },
    { name: 'Vacuums', value: 245 },
    { name: 'Laundry', value: 215 },
    { name: 'Small Appliances', value: 190 }
  ];

  const COLORS = ['#93c5fd', '#c4b5fd', '#f9a8d4', '#fcd34d', '#86efac', '#a5b4fc', '#5eead4', '#fdba74', '#67e8f9'];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'pricing', label: 'Pricing Analysis' },
    { id: 'stock', label: 'Stock Analysis' }
  ];

  const periodLabels = {
    '24h': 'Last 24 Hours',
    '3d': 'Last 3 Days',
    '7d': 'Last 7 Days'
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        navigateToPage={navigateToPage} 
        currentPage={currentPage} 
        isCollapsed={isCollapsed}
        toggleCollapse={toggleCollapse}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <PageLayout maxWidth="[1600px]" customPadding="pt-6 px-8 pb-8">
          {/* Header */}
          <div className="mb-4">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Category Insights</h1>
            <p className="text-gray-600">Analytics and insights across all product categories</p>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <div className="flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div>
              {/* Taxonomy Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <Layers className="w-6 h-6 text-blue-500" />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Departments</p>
                  <p className="text-4xl font-bold text-gray-900">{taxonomySummary.departments}</p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <Grid className="w-6 h-6 text-purple-500" />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Classes</p>
                  <p className="text-4xl font-bold text-gray-900">{taxonomySummary.classes}</p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-3 bg-pink-50 rounded-lg">
                      <Grid className="w-6 h-6 text-pink-500" />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Sub Classes</p>
                  <p className="text-4xl font-bold text-gray-900">{taxonomySummary.subClasses}</p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-3 bg-green-50 rounded-lg">
                      <Package className="w-6 h-6 text-green-500" />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Products</p>
                  <p className="text-4xl font-bold text-gray-900">{taxonomySummary.totalProducts}</p>
                </div>
              </div>

              {/* Department Distribution */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Department Distribution</h2>
                  <div className="space-y-4">
                    {departmentData.map((dept, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-gray-700">{dept.name}</span>
                          <span className="text-sm font-semibold text-gray-900">{dept.count} products ({dept.percentage}%)</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-3">
                          <div 
                            className={`h-3 rounded-full ${index === 0 ? 'bg-blue-300' : 'bg-purple-300'}`}
                            style={{ width: `${dept.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Top Classes by Product Count</h2>
                  <div className="h-[280px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={classDistribution}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {classDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Pricing Analysis Tab */}
          {activeTab === 'pricing' && (
            <div>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800 mb-1">Price Changes Summary</h2>
                    <p className="text-sm text-gray-600">Track price increases and decreases across categories</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <select
                      value={priceChangePeriod}
                      onChange={(e) => setPriceChangePeriod(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="24h">Last 24 Hours</option>
                      <option value="3d">Last 3 Days</option>
                      <option value="7d">Last 7 Days</option>
                    </select>
                  </div>
                </div>

                <div className="h-[350px] mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={priceChangesData[priceChangePeriod]} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis 
                        dataKey="category" 
                        stroke="#9ca3af"
                        style={{ fontSize: '12px' }}
                        tick={{ fill: '#6b7280' }}
                      />
                      <YAxis 
                        stroke="#9ca3af"
                        style={{ fontSize: '12px' }}
                        tick={{ fill: '#6b7280' }}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: '#fff',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          padding: '12px',
                          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}
                      />
                      <Legend />
                      <Bar dataKey="increased" fill="#86efac" name="Price Increased" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="decreased" fill="#fca5a5" name="Price Decreased" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Summary stats */}
                <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg border border-green-100">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total Increases</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {priceChangesData[priceChangePeriod].reduce((sum, item) => sum + item.increased, 0)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-red-50 rounded-lg border border-red-100">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <TrendingDown className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total Decreases</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {priceChangesData[priceChangePeriod].reduce((sum, item) => sum + item.decreased, 0)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Stock Analysis Tab */}
          {activeTab === 'stock' && (
            <div>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800 mb-1">Out of Stock Products</h2>
                    <p className="text-sm text-gray-600">Products that became unavailable</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <select
                      value={outOfStockPeriod}
                      onChange={(e) => setOutOfStockPeriod(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="24h">Last 24 Hours</option>
                      <option value="3d">Last 3 Days</option>
                      <option value="7d">Last 7 Days</option>
                    </select>
                  </div>
                </div>

                <div className="h-[350px] mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={outOfStockData[outOfStockPeriod]} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis 
                        dataKey="category" 
                        stroke="#9ca3af"
                        style={{ fontSize: '12px' }}
                        tick={{ fill: '#6b7280' }}
                      />
                      <YAxis 
                        stroke="#9ca3af"
                        style={{ fontSize: '12px' }}
                        tick={{ fill: '#6b7280' }}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: '#fff',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          padding: '12px',
                          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}
                      />
                      <Bar dataKey="count" fill="#fcd34d" name="Out of Stock Count" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Total summary */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Total Out of Stock ({periodLabels[outOfStockPeriod]})</span>
                      <span className="text-2xl font-bold text-gray-900">
                        {outOfStockData[outOfStockPeriod].reduce((sum, item) => sum + item.count, 0)} products
                      </span>
                    </div>
                  </div>
                </div>

                {/* Out of stock details */}
                <div className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {outOfStockData[outOfStockPeriod].map((item, index) => (
                      <div key={index} className="p-4 bg-orange-50 border border-orange-100 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 bg-orange-100 rounded-lg flex-shrink-0">
                            <AlertCircle className="w-5 h-5 text-orange-500" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-1">{item.category}</h3>
                            <p className="text-2xl font-bold text-orange-500 mb-2">{item.count} products</p>
                            <div className="text-xs text-gray-600">
                              <p className="font-medium mb-1">Examples:</p>
                              <ul className="list-disc list-inside space-y-0.5">
                                {item.productNames.slice(0, 2).map((name, idx) => (
                                  <li key={idx}>{name}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </PageLayout>
      </div>
    </div>
  );
};

export default CategoryInsights;

