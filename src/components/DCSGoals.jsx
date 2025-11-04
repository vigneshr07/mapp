import React, { useState } from 'react';
import { Search, ChevronDown, ChevronRight, Download, Info } from 'lucide-react';
import Sidebar from './Sidebar';
import Header from './Header';

const DCSGoals = ({ navigateToPage, currentPage, isCollapsed, toggleCollapse }) => {
  const [expandedCategories, setExpandedCategories] = useState({
    'computers-electronics': true,
    'smart-home': true,
    'home-security': true,
  });

  const [filters, setFilters] = useState({
    department: '',
    class: '',
    subClass: '',
    dcsCode: '',
    categoryId: '',
  });

  const [searchQuery, setSearchQuery] = useState('');

  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  const handleExport = () => {
    // Export functionality would go here
    console.log('Exporting data...');
  };

  const handleUpdate = (categoryId) => {
    // Update functionality would go here
    console.log('Updating category:', categoryId);
  };

  // Sample hierarchical data structure matching the design
  const categories = [
    {
      id: 'computers-electronics',
      name: 'Computers & Electronics',
      isCategory: true,
      children: [
        { name: 'Computers', categoryId: '15.fp.computers', dcsGoal: '30%', department: 'Computers' },
        { name: 'Phones', categoryId: '15.fp.phones', dcsGoal: '30%', department: 'Phones' },
        { name: 'Car Electronics', categoryId: '15.fp.car_electronics', dcsGoal: '30%', department: 'Car Electronics' },
        { name: 'iPad and Tablets', categoryId: '15.fp.tablets', dcsGoal: '30%', department: 'Tablets' },
        { name: 'Wearable Technology', categoryId: '15.fp.wearables', dcsGoal: '30%', department: 'Wearables' },
        { name: 'Cameras & Camcorders', categoryId: '15.fp.cameras', dcsGoal: '30%', department: 'Cameras' },
      ]
    },
    {
      id: 'smart-home',
      name: 'Smart Home',
      isCategory: true,
      children: [
        {
          id: 'home-security',
          name: 'Home Security Systems',
          isCategory: true,
          children: [
            { name: 'Security Systems', categoryId: '15.fp.handbags_totes', dcsGoal: '30%', department: 'Security' },
            { name: 'Security System Accessories', categoryId: '15.hfp.furniture.bdlm_sets', dcsGoal: '30%', department: 'Security' },
          ]
        },
        { name: 'IP Cameras', categoryId: '15.fp.ip_cameras', dcsGoal: '30%', department: 'Cameras' },
        { name: 'Smart Speakers', categoryId: '15.fp.smart_speakers', dcsGoal: '30%', department: 'Audio' },
        { name: 'Outlet & Light Control', categoryId: '15.fp.light_control', dcsGoal: '30%', department: 'Lighting' },
      ]
    }
  ];

  const renderRow = (item, level = 0) => {
    const itemId = item.id || item.name.toLowerCase().replace(/\s+/g, '-');
    const isExpanded = expandedCategories[itemId] !== false;
    const isCategory = item.isCategory || item.children;

    if (isCategory) {
      return (
        <React.Fragment key={itemId}>
          <tr className="bg-gray-50 hover:bg-gray-100 transition-colors">
            <td className="px-6 py-3" style={{ paddingLeft: `${20 + level * 24}px` }}>
              <button
                onClick={() => toggleCategory(itemId)}
                className="flex items-center space-x-2 hover:text-blue-600 transition-colors"
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-gray-600" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                )}
                <span className="font-semibold text-gray-800">{item.name}</span>
              </button>
            </td>
            <td className="px-6 py-3 text-gray-600"></td>
            <td className="px-6 py-3 text-gray-600"></td>
            <td className="px-6 py-3 text-gray-600"></td>
            <td className="px-6 py-3 text-gray-600"></td>
            <td className="px-6 py-3 text-gray-600"></td>
            <td className="px-6 py-3 text-gray-600"></td>
          </tr>
          {isExpanded && item.children && item.children.map((child) => renderRow(child, level + 1))}
        </React.Fragment>
      );
    }

    // Regular department/item row
    return (
      <tr key={item.categoryId || item.name} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
        <td className="px-6 py-3 text-gray-700" style={{ paddingLeft: `${20 + level * 24}px` }}>
          {item.name}
        </td>
        <td className="px-6 py-3 text-gray-600">{item.department || '-'}</td>
        <td className="px-6 py-3 text-gray-600">{item.class || '-'}</td>
        <td className="px-6 py-3 text-gray-600">{item.subClass || '-'}</td>
        <td className="px-6 py-3 text-gray-700 font-mono text-sm">{item.categoryId || '-'}</td>
        <td className="px-6 py-3 text-gray-700 font-semibold">{item.dcsGoal || '-'}</td>
        <td className="px-6 py-3">
          <button
            onClick={() => handleUpdate(item.categoryId)}
            className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
          >
            Update
          </button>
        </td>
      </tr>
    );
  };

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
        <Header />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-7xl mx-auto p-6">
            {/* Page Title */}
            <div className="mb-6 flex items-center space-x-2">
              <h2 className="text-2xl font-semibold text-gray-800">DCS Goals</h2>
              <button className="text-gray-400 hover:text-gray-600">
                <Info className="w-4 h-4" />
              </button>
            </div>

            {/* Search and Export Bar */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
              <div className="flex items-center space-x-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search for a Category ID or DCS"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button
                  onClick={handleExport}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span className="text-sm font-medium">Export</span>
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
              <div className="grid grid-cols-5 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Department</label>
                  <select
                    value={filters.department}
                    onChange={(e) => setFilters({ ...filters, department: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All</option>
                    <option value="computers">Computers</option>
                    <option value="phones">Phones</option>
                    <option value="security">Security</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Class</label>
                  <select
                    value={filters.class}
                    onChange={(e) => setFilters({ ...filters, class: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Sub Class</label>
                  <select
                    value={filters.subClass}
                    onChange={(e) => setFilters({ ...filters, subClass: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">DCS Code</label>
                  <select
                    value={filters.dcsCode}
                    onChange={(e) => setFilters({ ...filters, dcsCode: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Category ID</label>
                  <select
                    value={filters.categoryId}
                    onChange={(e) => setFilters({ ...filters, categoryId: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Records Count */}
            <div className="mb-2">
              <p className="text-sm text-gray-600">Displaying 120 records</p>
            </div>

            {/* Data Table */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Super Categories
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Department
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Class
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Sub Class
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Category ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        DCS Goal (%)
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {categories.map((category) => renderRow(category))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DCSGoals;

