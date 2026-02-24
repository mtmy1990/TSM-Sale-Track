
import React, { useMemo } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Package, 
  Smartphone,
  ArrowUpRight,
  ArrowDownRight,
  ShoppingCart
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Sale, Phone } from '../types';

interface DashboardProps {
  sales: Sale[];
  phones: Phone[];
}

const Dashboard: React.FC<DashboardProps> = ({ sales, phones }) => {
  const stats = useMemo(() => {
    const totalRevenue = sales.reduce((acc, s) => acc + s.amount, 0);
    const totalUnits = sales.length;
    const lowStockCount = phones.filter(p => p.stock < 5).length;
    
    // Group sales by day for chart (last 7 days)
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toLocaleDateString('en-US', { weekday: 'short' });
    }).reverse();

    const chartData = last7Days.map(day => ({
      name: day,
      sales: sales.filter(s => new Date(s.timestamp).toLocaleDateString('en-US', { weekday: 'short' }) === day).length,
      revenue: sales.filter(s => new Date(s.timestamp).toLocaleDateString('en-US', { weekday: 'short' }) === day)
                    .reduce((acc, s) => acc + s.amount, 0)
    }));

    return { totalRevenue, totalUnits, lowStockCount, chartData };
  }, [sales, phones]);

  return (
    <div className="space-y-8">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue" 
          value={`$${stats.totalRevenue.toLocaleString()}`} 
          icon={<DollarSign className="text-emerald-600" size={24} />} 
          trend="+12.5%" 
          positive 
        />
        <StatCard 
          title="Phones Sold" 
          value={stats.totalUnits.toString()} 
          icon={<Smartphone className="text-indigo-600" size={24} />} 
          trend="+5.2%" 
          positive 
        />
        <StatCard 
          title="In Stock" 
          value={phones.reduce((acc, p) => acc + p.stock, 0).toString()} 
          icon={<Package className="text-blue-600" size={24} />} 
          trend="85% capacity" 
        />
        <StatCard 
          title="Low Stock Alerts" 
          value={stats.lowStockCount.toString()} 
          icon={<TrendingUp className="text-rose-600" size={24} />} 
          trend={stats.lowStockCount > 0 ? "Action needed" : "Healthy"} 
          positive={stats.lowStockCount === 0}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-800">Sales Trend</h3>
            <select className="text-sm border-none bg-gray-50 rounded-lg p-1 outline-none font-medium">
              <option>Last 7 Days</option>
              <option>Monthly</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f3f4f6'}} 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                />
                <Bar dataKey="revenue" fill="#4f46e5" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity Mini List */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-6">Live Feed</h3>
          <div className="space-y-6">
            {sales.slice(0, 5).map(sale => (
              <div key={sale.id} className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
                  <ShoppingCart size={18} className="text-gray-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    {sale.phoneName}
                  </p>
                  <p className="text-xs text-gray-400">
                    Sold to {sale.customerName} • {new Date(sale.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <div className="ml-auto text-sm font-bold text-emerald-600">
                  +${sale.amount}
                </div>
              </div>
            ))}
            {sales.length === 0 && (
              <div className="text-center py-10 text-gray-400 text-sm">No recent activity</div>
            )}
          </div>
          <button className="w-full mt-6 text-sm text-indigo-600 font-semibold hover:underline">View All Sales</button>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ 
  title: string; 
  value: string; 
  icon: React.ReactNode; 
  trend: string;
  positive?: boolean;
}> = ({ title, value, icon, trend, positive }) => (
  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm transition-transform hover:scale-[1.02]">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-gray-50 rounded-2xl">{icon}</div>
      <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
        positive ? 'text-emerald-600 bg-emerald-50' : 'text-gray-500 bg-gray-100'
      }`}>
        {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
        {trend}
      </div>
    </div>
    <p className="text-gray-500 text-sm font-medium">{title}</p>
    <h4 className="text-2xl font-bold text-gray-900 mt-1">{value}</h4>
  </div>
);

export default Dashboard;
