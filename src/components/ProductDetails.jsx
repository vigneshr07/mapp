import React, { useState } from 'react';
import { ArrowLeft, HelpCircle, Image as ImageIcon, Package, DollarSign, TrendingUp, TrendingDown, AlertCircle, CheckCircle, ShoppingCart, Truck } from 'lucide-react';
import Sidebar from './Sidebar';
import Header from './Header';

const ProductDetails = ({ navigateToPage, currentPage, isCollapsed, toggleCollapse, productId }) => {
  const [activeTab, setActiveTab] = useState('summary');

  // Sample product data - in real app, this would come from API based on productId
  const product = {
    id: productId || 1,
    name: 'Apple iPad Pro (11", 512GB, WiFi, 4th Gen)',
    createdDate: 'Jan 02, 2025 08:15 PM',
    oracleId: '78124312',
    upc: '99078124312',
    dcsCode: '03_12_1123',
    categoryId: '12_computers_laptops',
    productRanking: 20000,
    reason: 'N/A',
    onlineStatus: 'Approved',
    baseProductSku: 'IPADPRO11-512-WIFI-4TH',
    mfgPartNo: 'MPXT2LL/A',
    department: 'Computers & Electronics',
    class: 'iPad & Tablets',
    subclass: 'iPad',
    basePrice: 999.99,
    productCost: 750.00,
    compShopPrice: 979.99,
    compShopDate: 'Jan 01, 2025',
    productMarginPercent: 25.0,
    grossMargin: 249.99,
    porPercent: 15.5,
    dcsMarginGoalPercent: 20.0,
    vendorName: 'Apple Inc.',
    vendorSku: 'APPLE-IPADPRO-512',
    availableAmount: 45,
    reserveAmount: 5,
    oversellAmount: 0,
    availableToSell: 40,
    warrantySku: 'WARR-IPADPRO-1YR',
    warrantyName: 'AppleCare+ for iPad',
    warrantyPrice: 129.99,
    warrantyCost: 89.99,
    warrantyCompPrice: 119.99,
    shipType: 'Standard',
    shipSLA: '2-3 Business Days',
    estimatedShipCost: 15.00,
    shipPrice: 0.00,
    shipCost: 12.00,
    todayU: 5,
    todayD: 1200.00,
    t3U: 18,
    t3D: 4320.00,
    t30U: 125,
    t30D: 124999.75,
    t90U: 380,
    t90D: 379996.20,
  };

  // Calculate insights
  const stock = 10;
  const oversell = 5;
  const safetyStock = 0;
  const basePrice = 1200.00;
  const competitorPrice = 1100.00;
  const porPercent = 30.0;
  const porMaxThreshold = 35.0;
  const marginGoal = 27.0;
  const currentMargin = 29.0;
  const marginDiff = currentMargin - marginGoal;
  const porDiff = porMaxThreshold - porPercent;
  const priceIncreaseOpportunity = marginDiff >= 2 ? 5 : 0;

  const tabs = [
    { id: 'summary', label: 'Summary' },
    { id: 'overview', label: 'Overview' },
    { id: 'price-analysis', label: 'Price Analysis' },
    { id: 'sales-forecast', label: 'Sales Forecast' },
    { id: 'inventory-trend', label: 'Inventory Trend' },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        navigateToPage={navigateToPage} 
        currentPage={currentPage} 
        isCollapsed={isCollapsed}
        toggleCollapse={toggleCollapse}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-[1600px] mx-auto p-6">
            {/* Back Link */}
            <button
              onClick={() => navigateToPage('powerbot')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Go back to PowerBot</span>
            </button>

            {/* Help Icon */}
            <div className="flex justify-end mb-4">
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <HelpCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Product Header Block */}
            <div className="bg-gray-100 rounded-lg border border-gray-200 p-6 mb-6">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h1>
              <p className="text-sm text-gray-600 mb-4">Created on {product.createdDate}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs font-medium text-gray-600 mb-1">OracleID</p>
                  <p className="text-sm font-semibold text-gray-800">{product.oracleId}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-600 mb-1">UPC</p>
                  <p className="text-sm font-semibold text-gray-800">{product.upc}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-600 mb-1">DCS Code</p>
                  <p className="text-sm font-semibold text-gray-800">{product.dcsCode}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-600 mb-1">Category ID</p>
                  <p className="text-sm font-semibold text-gray-800">{product.categoryId}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-600 mb-1">Product Ranking</p>
                  <p className="text-sm font-semibold text-gray-800">{product.productRanking}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-600 mb-1">Reason</p>
                  <p className="text-sm font-semibold text-gray-800">{product.reason}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-600 mb-1">Online Status</p>
                  <span className="inline-block px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-semibold">
                    {product.onlineStatus}
                  </span>
                </div>
              </div>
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

            {/* Tab Content */}
            {activeTab === 'summary' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Inventory Card */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Package className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className="text-sm font-semibold text-gray-800">Inventory</h3>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Stock</span>
                      <span className="text-lg font-bold text-gray-900">{stock}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Oversell</span>
                      <span className="text-lg font-bold text-orange-600">{oversell}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Safety Stock</span>
                      <span className="text-lg font-bold text-gray-900">{safetyStock}</span>
                    </div>
                    <div className="pt-3 border-t border-gray-100">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-medium text-gray-700">Available to Sell</span>
                        <span className="text-xl font-bold text-green-600">{stock - oversell - safetyStock}</span>
                      </div>
                    </div>
                  </div>
                  {oversell > 0 && (
                    <div className="mt-3 flex items-start space-x-2 p-2 bg-orange-50 rounded-lg">
                      <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5" />
                      <p className="text-xs text-orange-700">Oversell detected. Consider restocking.</p>
                    </div>
                  )}
                </div>

                {/* Current Selling Price Card */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <DollarSign className="w-5 h-5 text-green-600" />
                      </div>
                      <h3 className="text-sm font-semibold text-gray-800">Current Price</h3>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Base Price</p>
                      <p className="text-3xl font-bold text-gray-900">${basePrice.toFixed(2)}</p>
                    </div>
                  </div>
                  {priceIncreaseOpportunity > 0 && (
                    <div className="mt-4 flex items-start space-x-2 p-3 bg-green-50 rounded-lg">
                      <TrendingUp className="w-4 h-4 text-green-600 mt-0.5" />
                      <div>
                        <p className="text-xs font-medium text-green-700">Price Opportunity</p>
                        <p className="text-xs text-green-600">Can increase price by {priceIncreaseOpportunity}% while maintaining margin goal</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* MSRP / Competitor Price Card */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <ShoppingCart className="w-5 h-5 text-purple-600" />
                      </div>
                      <h3 className="text-sm font-semibold text-gray-800">MSRP</h3>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Competitor Price</p>
                      <p className="text-3xl font-bold text-gray-900">${competitorPrice.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <span>Last updated 6 hrs ago</span>
                    </div>
                  </div>
                  <div className="mt-4">
                    {basePrice > competitorPrice ? (
                      <div className="flex items-start space-x-2 p-3 bg-red-50 rounded-lg">
                        <TrendingUp className="w-4 h-4 text-red-600 mt-0.5" />
                        <div>
                          <p className="text-xs font-medium text-red-700">Price Alert</p>
                          <p className="text-xs text-red-600">${(basePrice - competitorPrice).toFixed(2)} above competitor</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start space-x-2 p-3 bg-green-50 rounded-lg">
                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                        <p className="text-xs text-green-700">Competitive pricing advantage</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* POR% Card */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-indigo-100 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-indigo-600" />
                      </div>
                      <h3 className="text-sm font-semibold text-gray-800">POR %</h3>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-4xl font-bold text-gray-900">{porPercent.toFixed(1)}%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div 
                        className="bg-indigo-600 h-2.5 rounded-full transition-all" 
                        style={{ width: `${(porPercent / porMaxThreshold) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>Current</span>
                      <span>Max: {porMaxThreshold}%</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-start space-x-2 p-3 bg-yellow-50 rounded-lg">
                    <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-yellow-700">{porDiff.toFixed(1)}% below max threshold</p>
                      <p className="text-xs text-yellow-600">Room for optimization</p>
                    </div>
                  </div>
                </div>

                {/* Margin Goal Card */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-orange-100 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-orange-600" />
                      </div>
                      <h3 className="text-sm font-semibold text-gray-800">Margin Goal</h3>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Target</p>
                      <p className="text-4xl font-bold text-gray-900">{marginGoal.toFixed(1)}%</p>
                    </div>
                  </div>
                  <div className="mt-4 w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className="bg-orange-600 h-2.5 rounded-full transition-all" 
                      style={{ width: `${marginGoal}%` }}
                    ></div>
                  </div>
                </div>

                {/* Current Margin Card */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <h3 className="text-sm font-semibold text-gray-800">Current Margin</h3>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-4xl font-bold text-green-600">{currentMargin.toFixed(1)}%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div 
                        className="bg-green-600 h-2.5 rounded-full transition-all" 
                        style={{ width: `${currentMargin}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-start space-x-2 p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-green-700">{marginDiff.toFixed(1)}% above goal</p>
                      <p className="text-xs text-green-600">Margin is within target range</p>
                    </div>
                  </div>
                </div>

                {/* Warranty Price Card */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-cyan-100 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-cyan-600" />
                      </div>
                      <h3 className="text-sm font-semibold text-gray-800">Warranty</h3>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Price</p>
                      <p className="text-2xl font-bold text-gray-900">${product.warrantyPrice.toFixed(2)}</p>
                    </div>
                    <div className="pt-2 border-t border-gray-100">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-600">Cost</span>
                        <span className="font-semibold text-gray-900">${product.warrantyCost.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Shipping Price Card */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Truck className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className="text-sm font-semibold text-gray-800">Shipping</h3>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Price</p>
                      <p className="text-2xl font-bold text-gray-900">${product.shipPrice.toFixed(2)}</p>
                    </div>
                    <div className="pt-2 border-t border-gray-100">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-600">Cost</span>
                        <span className="font-semibold text-gray-900">${product.shipCost.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-xs mt-1">
                        <span className="text-gray-600">Type</span>
                        <span className="font-semibold text-gray-900">{product.shipType}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Product Cost Card */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-red-100 rounded-lg">
                        <DollarSign className="w-5 h-5 text-red-600" />
                      </div>
                      <h3 className="text-sm font-semibold text-gray-800">Product Cost</h3>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Cost per Unit</p>
                      <p className="text-3xl font-bold text-gray-900">${product.productCost.toFixed(2)}</p>
                    </div>
                    <div className="pt-2 border-t border-gray-100">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-600">Gross Margin</span>
                        <span className="font-semibold text-green-600">${(basePrice - product.productCost).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Additional Product Details */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">Additional Product Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">BaseProductsku</p>
                      <p className="text-sm text-gray-800">{product.baseProductSku}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">mfg_part_no</p>
                      <p className="text-sm text-gray-800">{product.mfgPartNo}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Images</p>
                      <div className="w-full h-48 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors mt-2">
                        <div className="text-center">
                          <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-500">Click to view image</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Taxonomy Details */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">Taxonomy Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Department</p>
                      <p className="text-sm text-gray-800">{product.department}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Class</p>
                      <p className="text-sm text-gray-800">{product.class}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Subclass</p>
                      <p className="text-sm text-gray-800">{product.subclass}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Category ID</p>
                      <p className="text-sm text-gray-800">{product.categoryId}</p>
                    </div>
                  </div>
                </div>

                {/* Pricing Details */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">Pricing Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Base Price</p>
                      <p className="text-sm text-gray-800 font-semibold">${product.basePrice.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Product Cost</p>
                      <p className="text-sm text-gray-800">${product.productCost.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Comp Shop Price</p>
                      <p className="text-sm text-gray-800">${product.compShopPrice.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Comp Shop Date</p>
                      <p className="text-sm text-gray-800">{product.compShopDate}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Product Margin %</p>
                      <p className="text-sm text-gray-800">{product.productMarginPercent.toFixed(1)}%</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Gross Margin</p>
                      <p className="text-sm text-gray-800">${product.grossMargin.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">POR%</p>
                      <p className="text-sm text-gray-800">{product.porPercent.toFixed(1)}%</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">DCS Margin Goal %</p>
                      <p className="text-sm text-gray-800">{product.dcsMarginGoalPercent.toFixed(1)}%</p>
                    </div>
                  </div>
                </div>

                {/* Vendor Details */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">Vendor or Supplier Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Vendor Name</p>
                      <p className="text-sm text-gray-800">{product.vendorName}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Vendor SKU</p>
                      <p className="text-sm text-gray-800">{product.vendorSku}</p>
                    </div>
                  </div>
                </div>

                {/* Inventory Details */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">Inventory Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Available Amount</p>
                      <p className="text-sm text-gray-800">{product.availableAmount}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Reserve Amount</p>
                      <p className="text-sm text-gray-800">{product.reserveAmount}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Oversell Amount</p>
                      <p className="text-sm text-gray-800">{product.oversellAmount}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Available To Sell</p>
                      <p className="text-sm text-gray-800 font-semibold">{product.availableToSell}</p>
                    </div>
                  </div>
                </div>

                {/* Warranty Details */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">Warranty Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Warranty SKU</p>
                      <p className="text-sm text-gray-800">{product.warrantySku}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Warranty Name</p>
                      <p className="text-sm text-gray-800">{product.warrantyName}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Warranty Price</p>
                      <p className="text-sm text-gray-800">${product.warrantyPrice.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Warranty Cost</p>
                      <p className="text-sm text-gray-800">${product.warrantyCost.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Warranty Comp Price</p>
                      <p className="text-sm text-gray-800">${product.warrantyCompPrice.toFixed(2)}</p>
                    </div>
                  </div>
                </div>

                {/* Shipping Details */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">Shipping Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Ship Type</p>
                      <p className="text-sm text-gray-800">{product.shipType}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Ship SLA</p>
                      <p className="text-sm text-gray-800">{product.shipSLA}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Estimated Ship Cost</p>
                      <p className="text-sm text-gray-800">${product.estimatedShipCost.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Ship Price</p>
                      <p className="text-sm text-gray-800">${product.shipPrice.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Ship Cost</p>
                      <p className="text-sm text-gray-800">${product.shipCost.toFixed(2)}</p>
                    </div>
                  </div>
                </div>

                {/* Sales Details */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">Sales Details</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Today_u</p>
                      <p className="text-sm text-gray-800">{product.todayU}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Today_d</p>
                      <p className="text-sm text-gray-800">${product.todayD.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">t3_u</p>
                      <p className="text-sm text-gray-800">{product.t3U}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">t3_d</p>
                      <p className="text-sm text-gray-800">${product.t3D.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">t30_u</p>
                      <p className="text-sm text-gray-800">{product.t30U}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">t30_d</p>
                      <p className="text-sm text-gray-800">${product.t30D.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">t90_u</p>
                      <p className="text-sm text-gray-800">{product.t90U}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">t90_d</p>
                      <p className="text-sm text-gray-800">${product.t90D.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'price-analysis' && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Price Analysis</h2>
                <p className="text-gray-600">Price analysis content will be displayed here.</p>
              </div>
            )}

            {activeTab === 'sales-forecast' && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Sales Forecast</h2>
                <p className="text-gray-600">Sales forecast content will be displayed here.</p>
              </div>
            )}

            {activeTab === 'inventory-trend' && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Inventory Trend</h2>
                <p className="text-gray-600">Inventory trend content will be displayed here.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProductDetails;

