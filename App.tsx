
import React, { useState, useEffect, useCallback } from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Smartphone, 
  BarChart3, 
  Bell, 
  Plus,
  TrendingUp,
  DollarSign,
  Package,
  X
} from 'lucide-react';
import { INITIAL_PHONES, INITIAL_SALES } from './constants';
import { Phone, Sale, Notification, ViewType } from './types';
import Dashboard from './components/Dashboard';
import SalesList from './components/SalesList';
import InventoryList from './components/InventoryList';
import SaleForm from './components/SaleForm';
import Analysis from './components/Analysis';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('dashboard');
  const [phones, setPhones] = useState<Phone[]>(INITIAL_PHONES);
  const [sales, setSales] = useState<Sale[]>(INITIAL_SALES);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isSaleModalOpen, setIsSaleModalOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Persistence
  useEffect(() => {
    const savedPhones = localStorage.getItem('phones');
    const savedSales = localStorage.getItem('sales');
    if (savedPhones) setPhones(JSON.parse(savedPhones));
    if (savedSales) setSales(JSON.parse(savedSales));
  }, []);

  useEffect(() => {
    localStorage.setItem('phones', JSON.stringify(phones));
    localStorage.setItem('sales', JSON.stringify(sales));
  }, [phones, sales]);

  const addSale = useCallback((newSale: Sale) => {
    setSales(prev => [newSale, ...prev]);
    
    // Update stock
    setPhones(prev => prev.map(p => 
      p.id === newSale.phoneId ? { ...p, stock: p.stock - 1 } : p
    ));

    // Create Notification Alert
    const notification: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      message: `ALERT: New Sale! ${newSale.phoneName} sold to ${newSale.customerName} for $${newSale.amount}.`,
      timestamp: Date.now(),
      isRead: false
    };
    setNotifications(prev => [notification, ...prev]);
    
    // Auto-open notification center or show toast logic could go here
    setIsSaleModalOpen(false);
  }, []);

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar - Navigation */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-200 p-6 flex flex-col gap-8">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <Smartphone size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">MobiTrack Pro</h1>
        </div>

        <nav className="flex flex-col gap-2">
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={view === 'dashboard'} 
            onClick={() => setView('dashboard')} 
          />
          <NavItem 
            icon={<ShoppingCart size={20} />} 
            label="Sales History" 
            active={view === 'sales'} 
            onClick={() => setView('sales')} 
          />
          <NavItem 
            icon={<Package size={20} />} 
            label="Inventory" 
            active={view === 'inventory'} 
            onClick={() => setView('inventory')} 
          />
          <NavItem 
            icon={<BarChart3 size={20} />} 
            label="AI Analysis" 
            active={view === 'analysis'} 
            onClick={() => setView('analysis')} 
          />
        </nav>

        <div className="mt-auto">
          <button 
            onClick={() => setIsSaleModalOpen(true)}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-lg shadow-indigo-100"
          >
            <Plus size={20} />
            Register Sale
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-20">
          <h2 className="text-lg font-semibold capitalize text-gray-700">{view.replace('-', ' ')}</h2>
          <div className="flex items-center gap-4">
            <div className="relative">
              <button 
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  if (!showNotifications) markNotificationsAsRead();
                }}
                className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors relative"
              >
                <Bell size={22} />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">
                    {unreadCount}
                  </span>
                )}
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 max-h-[400px] overflow-y-auto">
                  <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                    <span className="font-semibold">Recent Alerts</span>
                    <button onClick={() => setShowNotifications(false)}><X size={16} /></button>
                  </div>
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-gray-400 text-sm">No new alerts.</div>
                  ) : (
                    notifications.map(n => (
                      <div key={n.id} className="p-4 border-b border-gray-50 hover:bg-indigo-50 transition-colors">
                        <p className="text-sm text-gray-800 font-medium">{n.message}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          {new Date(n.timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                A
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold">Alex Manager</p>
                <p className="text-xs text-gray-400">Online</p>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          {view === 'dashboard' && <Dashboard sales={sales} phones={phones} />}
          {view === 'sales' && <SalesList sales={sales} />}
          {view === 'inventory' && <InventoryList phones={phones} />}
          {view === 'analysis' && <Analysis sales={sales} />}
        </div>
      </main>

      {/* Sale Modal */}
      {isSaleModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Register Sale</h3>
              <button onClick={() => setIsSaleModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            <SaleForm phones={phones} onSubmit={addSale} onCancel={() => setIsSaleModalOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

const NavItem: React.FC<{ 
  icon: React.ReactNode; 
  label: string; 
  active?: boolean; 
  onClick: () => void 
}> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
      active 
        ? 'bg-indigo-50 text-indigo-600' 
        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
    }`}
  >
    {icon}
    {label}
  </button>
);

export default App;
