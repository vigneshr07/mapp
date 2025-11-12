import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Sparkles, SlidersHorizontal } from 'lucide-react';
import Sidebar from './Sidebar';
import ProductTable from './ProductTable';
import PageLayout from './PageLayout';

const ChatBot = ({ navigateToPage, currentPage, isCollapsed, toggleCollapse }) => {
  const [view, setView] = useState('initial'); // 'initial' | 'results'
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    class: '',
    inStock: '',
  });
  const [showFilters, setShowFilters] = useState(false);
  const messagesEndRef = useRef(null);

  // Sample product data
  const allProducts = [
    {
      id: 1,
      name: 'Apple iPad Pro (11", 512GB, WiFi, 4th Gen)',
      oracleId: '78124312',
      department: 'Computers & Electronics',
      class: 'iPad & Tablets',
      price: 999.99,
      inStock: true,
      stock: 45,
      vendor: 'Apple Inc.',
    },
    {
      id: 2,
      name: 'MacBook Pro 16" M3 Max',
      oracleId: '78124313',
      department: 'Computers & Electronics',
      class: 'Computers',
      price: 2499.99,
      inStock: true,
      stock: 23,
      vendor: 'Apple Inc.',
    },
    {
      id: 3,
      name: 'Dell XPS 15 Laptop',
      oracleId: '78124314',
      department: 'Computers & Electronics',
      class: 'Computers',
      price: 1299.99,
      inStock: true,
      stock: 67,
      vendor: 'Dell Technologies',
    },
    {
      id: 4,
      name: 'Samsung Galaxy Tab S9',
      oracleId: '78124315',
      department: 'Computers & Electronics',
      class: 'iPad & Tablets',
      price: 799.99,
      inStock: false,
      stock: 0,
      vendor: 'Samsung Electronics',
    },
    {
      id: 5,
      name: 'HP Pavilion 15 Laptop',
      oracleId: '78124316',
      department: 'Computers & Electronics',
      class: 'Computers',
      price: 699.99,
      inStock: true,
      stock: 89,
      vendor: 'HP Inc.',
    },
    {
      id: 6,
      name: 'Lenovo ThinkPad X1 Carbon',
      oracleId: '78124317',
      department: 'Computers & Electronics',
      class: 'Computers',
      price: 1599.99,
      inStock: true,
      stock: 34,
      vendor: 'Lenovo',
    },
    {
      id: 7,
      name: 'Microsoft Surface Pro 9',
      oracleId: '78124318',
      department: 'Computers & Electronics',
      class: 'iPad & Tablets',
      price: 1299.99,
      inStock: true,
      stock: 56,
      vendor: 'Microsoft Corporation',
    },
    {
      id: 8,
      name: 'ASUS ROG Zephyrus G14',
      oracleId: '78124319',
      department: 'Computers & Electronics',
      class: 'Computers',
      price: 1899.99,
      inStock: true,
      stock: 12,
      vendor: 'ASUS',
    },
  ];

  const [filteredProducts, setFilteredProducts] = useState(allProducts);

  const suggestions = [
    "List of products that had a base price change in the last 24 hours",
    "Products unapproved due to pricing reasons - Margin difference high",
    "Products went Out of Stock last 6 hours",
    "Products which have POR% less than 35% but have reached the Margin Goal for the Category",
    "Show products with multiple orders in the last week",
    "Products which have low inventory (less than 10)",
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    let filtered = allProducts;

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.vendor.toLowerCase().includes(query) ||
        p.class.toLowerCase().includes(query)
      );
    }

    // Filter by class
    if (filters.class) {
      filtered = filtered.filter(p => p.class === filters.class);
    }

    // Filter by stock status
    if (filters.inStock) {
      filtered = filtered.filter(p => 
        filters.inStock === 'yes' ? p.inStock : !p.inStock
      );
    }

    setFilteredProducts(filtered);
  }, [searchQuery, filters]);

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion);
    handleSearch(suggestion);
  };

  const handleSearch = (query = input) => {
    if (!query.trim()) return;

    const userMessage = {
      role: 'user',
      content: query.trim()
    };

    const assistantMessage = {
      role: 'assistant',
      content: `I found ${allProducts.length} products matching your search. Here are the results:`
    };

    setMessages([userMessage, assistantMessage]);
    // Don't set searchQuery to avoid filtering out all products
    // setSearchQuery(query.trim());
    setSearchQuery(''); // Keep empty to show all products
    setView('results');
    setInput('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSearch();
    }
  };

  const handleProductClick = (productId) => {
    navigateToPage('product-details', { productId });
  };

  const handleBackToChat = () => {
    setView('initial');
    setMessages([]);
    setSearchQuery('');
    setFilters({ class: '', inStock: '' });
    setShowFilters(false);
  };

  // Initial Welcome View
  if (view === 'initial') {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar 
          navigateToPage={navigateToPage} 
          currentPage={currentPage} 
          isCollapsed={isCollapsed}
          toggleCollapse={toggleCollapse}
        />

        <div className="flex-1 flex flex-col overflow-hidden">
          <main className="flex-1 flex flex-col items-center justify-center px-6 pb-32 pt-[100px] bg-gray-50">
            <div className="max-w-6xl w-full space-y-8">
              {/* Welcome Section */}
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 mb-4 shadow-lg">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-5xl font-bold text-gray-800">How can I help you today?</h2>
                <p className="text-lg text-gray-600">
                  Search for products, check inventory, or get product details
                </p>
              </div>

              {/* Suggestion Chips */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="p-8 text-left border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
                  >
                    <p className="text-lg text-gray-700 group-hover:text-blue-700 font-semibold leading-relaxed">{suggestion}</p>
                  </button>
                ))}
              </div>
            </div>
          </main>

          {/* Input Area */}
          <div className="border-t bg-white px-6 py-6 shadow-lg">
            <div className="max-w-3xl mx-auto">
              <div className="flex gap-3 items-center">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Search for products..."
                    className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
                <button 
                  onClick={() => handleSearch()}
                  disabled={!input.trim()}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center space-x-2 font-medium"
                >
                  <Send className="w-5 h-5" />
                  <span>Send</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Results View with Chat
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        navigateToPage={navigateToPage} 
        currentPage={currentPage} 
        isCollapsed={isCollapsed}
        toggleCollapse={toggleCollapse}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Chat Messages & Results */}
        <div className="flex-1 overflow-y-auto px-6 pb-8 pt-[100px] bg-gray-50">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Chat Messages */}
            {messages.map((message, index) => (
              <div key={index}>
                {message.role === 'user' ? (
                  <div className="flex justify-end mb-4">
                    <div className="bg-blue-600 text-white rounded-2xl px-6 py-3 max-w-2xl">
                      <p>{message.content}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-4 mb-6">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 flex items-center justify-center shadow-lg">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 space-y-4">
                      <div className="bg-white rounded-2xl px-6 py-4 shadow-sm border border-gray-200">
                        <p className="text-gray-800">{message.content}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Filters Section */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-gray-500" />
                  <span className="font-semibold text-gray-800">Filters</span>
                </div>
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  {showFilters ? 'Hide' : 'Show'}
                </button>
              </div>

              {showFilters && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Category</label>
                    <select
                      value={filters.class}
                      onChange={(e) => setFilters({ ...filters, class: e.target.value })}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">All Categories</option>
                      <option value="Computers">Computers</option>
                      <option value="iPad & Tablets">iPad & Tablets</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Stock Status</label>
                    <select
                      value={filters.inStock}
                      onChange={(e) => setFilters({ ...filters, inStock: e.target.value })}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">All Status</option>
                      <option value="yes">In Stock</option>
                      <option value="no">Out of Stock</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <button 
                      onClick={() => setFilters({ class: '', inStock: '' })}
                      className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                    >
                      Clear Filters
                    </button>
                  </div>
                </div>
              )}

              {/* Active Filters */}
              {(filters.class || filters.inStock) && (
                <div className="flex gap-2 flex-wrap pt-2 border-t border-gray-200">
                  {filters.class && (
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      Category: {filters.class}
                    </span>
                  )}
                  {filters.inStock && (
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      Status: {filters.inStock === 'yes' ? 'In Stock' : 'Out of Stock'}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Found {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              </p>
              <button
                onClick={handleBackToChat}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                ← New Search
              </button>
            </div>

            {/* Results Table */}
            <ProductTable 
              products={filteredProducts}
              onViewProduct={handleProductClick}
            />

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t bg-white px-6 py-4 shadow-lg">
          <div className="max-w-6xl mx-auto">
            <div className="flex gap-3 items-center">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Ask a follow-up question or search for more products..."
                  className="w-full px-6 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button 
                onClick={() => handleSearch()}
                disabled={!input.trim()}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
