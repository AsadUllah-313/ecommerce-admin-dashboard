import React from 'react';

function StatsCards() {
  const stats = [
    {
      id: 1,
      title: 'Total Revenue',
      value: '$45,231',
      change: '+12.5%',
      changeType: 'increase',
      icon: 'fa-dollar-sign',
      bgColor: 'from-blue-500 to-blue-600',
    },
    {
      id: 2,
      title: 'Orders',
      value: '1,245',
      change: '+8.2%',
      changeType: 'increase',
      icon: 'fa-shopping-cart',
      bgColor: 'from-green-500 to-green-600',
    },
    {
      id: 3,
      title: 'Customers',
      value: '3,842',
      change: '+15.3%',
      changeType: 'increase',
      icon: 'fa-users',
      bgColor: 'from-purple-500 to-purple-600',
    },
    {
      id: 4,
      title: 'Products',
      value: '524',
      change: '-2.4%',
      changeType: 'decrease',
      icon: 'fa-box',
      bgColor: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 bg-gradient-to-br ${stat.bgColor} rounded-lg flex items-center justify-center text-white`}>
              <i className={`fas ${stat.icon} text-xl`}></i>
            </div>
            <span
              className={`text-sm font-semibold ${
                stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {stat.change}
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">{stat.title}</h3>
          <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;
