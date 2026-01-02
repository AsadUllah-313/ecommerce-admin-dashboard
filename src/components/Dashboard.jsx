import React from 'react';
import StatsCards from './StatsCards';
import RevenueChart from './RevenueChart';
import RecentOrders from './RecentOrders';
import TopProducts from './TopProducts';

function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome, Admin!</h1>
        <p className="text-blue-100">Here's what's happening with your store today</p>
      </div>

      {/* Stats Cards */}
      <StatsCards />

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div>
          <TopProducts />
        </div>
      </div>

      {/* Recent Orders */}
      <RecentOrders />
    </div>
  );
}

export default Dashboard;
