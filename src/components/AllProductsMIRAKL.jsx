import React, { useState, useEffect } from 'react';
import { Search, Grid as GridIcon } from 'lucide-react';
import Sidebar from './Sidebar';
import Header from './Header';
import ProductTable from './ProductTable';

const AllProductsMIRAKL = ({ navigateToPage, currentPage, isCollapsed, toggleCollapse }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    department: '',
    class: '',
    inStock: '',
  });

  // Sample MIRAKL products data (marketplace products)
  const [products] = useState([
    {
      id: 101,
      name: 'Sony WH-1000XM5 Wireless Headphones',
      oracleId: '78124401',
      department: 'Electronics',
      class: 'Audio Equipment',
      price: 399.99,
      inStock: true,
      stock: 156,
      vendor: 'Sony Corporation',
    },
    {
      id: 102,
      name: 'LG 65" OLED C3 Series TV',
      oracleId: '78124402',
      department: 'Electronics',
      class: 'Televisions',
      price: 1799.99,
      inStock: true,
      stock: 34,
      vendor: 'LG Electronics',
    },
    {
      id: 103,
      name: 'Bose SoundLink Revolve+ II',
      oracleId: '78124403',
      department: 'Electronics',
      class: 'Audio Equipment',
      price: 329.99,
      inStock: true,
      stock: 78,
      vendor: 'Bose Corporation',
    },
    {
      id: 104,
      name: 'Canon EOS R6 Mark II Camera',
      oracleId: '78124404',
      department: 'Electronics',
      class: 'Cameras',
      price: 2499.99,
      inStock: false,
      stock: 0,
      vendor: 'Canon Inc.',
    },
    {
      id: 105,
      name: 'Samsung 55" QLED Q80C TV',
      oracleId: '78124405',
      department: 'Electronics',
      class: 'Televisions',
      price: 1299.99,
      inStock: true,
      stock: 45,
      vendor: 'Samsung Electronics',
    },
    {
      id: 106,
      name: 'JBL Flip 6 Portable Speaker',
      oracleId: '78124406',
      department: 'Electronics',
      class: 'Audio Equipment',
      price: 129.99,
      inStock: true,
      stock: 234,
      vendor: 'JBL',
    },
    {
      id: 107,
      name: 'Nikon Z9 Mirrorless Camera',
      oracleId: '78124407',
      department: 'Electronics',
      class: 'Cameras',
      price: 5499.99,
      inStock: true,
      stock: 8,
      vendor: 'Nikon Corporation',
    },
    {
      id: 108,
      name: 'TCL 75" Class 4-Series 4K TV',
      oracleId: '78124408',
      department: 'Electronics',
      class: 'Televisions',
      price: 699.99,
      inStock: true,
      stock: 67,
      vendor: 'TCL Technology',
    },
    {
      id: 109,
      name: 'Sennheiser Momentum 4 Wireless',
      oracleId: '78124409',
      department: 'Electronics',
      class: 'Audio Equipment',
      price: 379.99,
      inStock: false,
      stock: 0,
      vendor: 'Sennheiser',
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
                <GridIcon className="w-8 h-8 text-blue-600" />
                <h1 className="text-2xl font-semibold text-gray-800">MIRAKL - All Products</h1>
              </div>
              <p className="text-gray-600">Manage and view all products in the MIRAKL marketplace</p>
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
                    <option value="Audio Equipment">Audio Equipment</option>
                    <option value="Televisions">Televisions</option>
                    <option value="Cameras">Cameras</option>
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

export default AllProductsMIRAKL;

