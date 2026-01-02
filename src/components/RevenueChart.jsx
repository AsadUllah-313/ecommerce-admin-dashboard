import React, { useState } from 'react';

function RevenueChart() {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const chartData = [
    { day: 'Mon', value: 65 },
    { day: 'Tue', value: 78 },
    { day: 'Wed', value: 55 },
    { day: 'Thu', value: 90 },
    { day: 'Fri', value: 82 },
    { day: 'Sat', value: 95 },
    { day: 'Sun', value: 70 },
  ];

  const maxValue = Math.max(...chartData.map((d) => d.value));

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Revenue Overview</h2>
          <p className="text-sm text-gray-500 mt-1">Total sales this week</p>
        </div>
        <div className="flex space-x-2">
          {['week', 'month', 'year'].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize ${
                selectedPeriod === period
                  ? 'bg-blue-100 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Simple Bar Chart */}
      <div className="space-y-4">
        {chartData.map((item, index) => (
          <div key={index} className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-600 w-12">{item.day}</span>
            <div className="flex-1 bg-gray-100 rounded-full h-8 relative overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full flex items-center justify-end pr-4 transition-all duration-500"
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              >
                <span className="text-white text-sm font-semibold">${item.value}k</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-500 mb-1">Total</p>
            <p className="text-xl font-bold text-gray-800">$535k</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Average</p>
            <p className="text-xl font-bold text-gray-800">$76k</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Growth</p>
            <p className="text-xl font-bold text-green-600">+12.5%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RevenueChart;
