
import React from 'react';
import { Phone } from '../types';

interface InventoryListProps {
  phones: Phone[];
}

const InventoryList: React.FC<InventoryListProps> = ({ phones }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {phones.map(phone => (
        <div key={phone.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest">{phone.brand}</span>
              <h4 className="text-xl font-bold text-gray-900 mt-1">{phone.model}</h4>
            </div>
            <div className="bg-indigo-50 text-indigo-600 font-bold p-3 rounded-2xl">
              ${phone.price}
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-400">Stock Availability</span>
              <span className={`font-bold ${phone.stock < 5 ? 'text-rose-500' : 'text-emerald-500'}`}>
                {phone.stock} Units
              </span>
            </div>
            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${
                  phone.stock < 5 ? 'bg-rose-500' : 'bg-emerald-500'
                }`} 
                style={{ width: `${Math.min((phone.stock / 20) * 100, 100)}%` }}
              />
            </div>
          </div>

          <div className="mt-6 flex gap-2">
            <button className="flex-1 text-sm font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 py-2.5 rounded-xl transition-colors">
              Edit Details
            </button>
            <button className="flex-1 text-sm font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-600 py-2.5 rounded-xl transition-colors">
              Add Stock
            </button>
          </div>
          
          {phone.stock === 0 && (
            <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] flex items-center justify-center z-10">
              <div className="bg-rose-500 text-white font-bold px-6 py-2 rounded-full shadow-lg">
                OUT OF STOCK
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default InventoryList;
