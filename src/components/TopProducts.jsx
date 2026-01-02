import React from 'react';

function TopProducts() {
  const products = [
    { id: 1, name: 'Wireless Headphones', sales: 1234, revenue: '$24,680', trend: 'up' },
    { id: 2, name: 'Smart Watch Pro', sales: 987, revenue: '$19,740', trend: 'up' },
    { id: 3, name: 'Laptop Stand', sales: 856, revenue: '$8,560', trend: 'down' },
    { id: 4, name: 'USB-C Cable', sales: 745, revenue: '$3,725', trend: 'up' },
    { id: 5, name: 'Phone Case', sales: 698, revenue: '$6,980', trend: 'up' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Top Products</h2>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {products.map((product, index) => (
          <div
            key={product.id}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-blue-600">#{index + 1}</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">{product.name}</p>
                <p className="text-xs text-gray-500">{product.sales} sales</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-gray-800">{product.revenue}</p>
              <span
                className={`text-xs ${
                  product.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                <i className={`fas fa-arrow-${product.trend} mr-1`}></i>
                {product.trend === 'up' ? '+5%' : '-2%'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TopProducts;
