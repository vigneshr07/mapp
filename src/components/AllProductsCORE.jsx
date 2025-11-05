import React, { useState, useEffect } from 'react';
import { Search, Package } from 'lucide-react';
import Sidebar from './Sidebar';
import Header from './Header';
import ProductTable from './ProductTable';

const AllProductsCORE = ({ navigateToPage, currentPage, isCollapsed, toggleCollapse }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    department: '',
    class: '',
    inStock: '',
  });

  // Sample CORE products data
  const [products] = useState([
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
  ]);

  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    let filtered = products;

    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.oracleId.includes(searchQuery) ||
        p.vendor.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filters.department) {
      filtered = filtered.filter(p => p.department === filters.department);
    }

    if (filters.class) {
      filtered = filtered.filter(p => p.class === filters.class);
    }

    if (filters.inStock) {
      filtered = filtered.filter(p => filters.inStock === 'yes' ? p.inStock : !p.inStock);
    }

    setFilteredProducts(filtered);
  }, [searchQuery, filters, products]);

  const handleViewProduct = (productId) => {
    navigateToPage('product-details', { productId });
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
        <Header showSearch={false} />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-6">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center space-x-3 mb-2">
                <Package className="w-8 h-8 text-blue-600" />
                <h1 className="text-2xl font-semibold text-gray-800">CORE - All Products</h1>
              </div>
              <p className="text-gray-600">Manage and view all products in the CORE system</p>
            </div>

            {/* Search and Filters */}
            <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by name, Oracle ID, or vendor..."
                      className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Class</label>
                  <select
                    value={filters.class}
                    onChange={(e) => setFilters({ ...filters, class: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All</option>
                    <option value="Computers">Computers</option>
                    <option value="iPad & Tablets">iPad & Tablets</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Stock Status</label>
                  <select
                    value={filters.inStock}
                    onChange={(e) => setFilters({ ...filters, inStock: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All</option>
                    <option value="yes">In Stock</option>
                    <option value="no">Out of Stock</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Results Count */}
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                Found {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              </p>
            </div>

            {/* Product Table */}
            <ProductTable 
              products={filteredProducts}
              onViewProduct={handleViewProduct}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AllProductsCORE;

