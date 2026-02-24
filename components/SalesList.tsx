
import React from 'react';
import { Sale } from '../types';

interface SalesListProps {
  sales: Sale[];
}

const SalesList: React.FC<SalesListProps> = ({ sales }) => {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-50 flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-800">Transaction History</h3>
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Search sales..." 
            className="text-sm bg-gray-50 border border-gray-100 rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-400 uppercase text-[10px] font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4">Phone Model</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Date & Time</th>
              <th className="px-6 py-4">Salesperson</th>
              <th className="px-6 py-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {sales.map(sale => (
              <tr key={sale.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-5 font-semibold text-gray-800">{sale.phoneName}</td>
                <td className="px-6 py-5 text-gray-600">{sale.customerName}</td>
                <td className="px-6 py-5 text-gray-500">
                  {new Date(sale.timestamp).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                </td>
                <td className="px-6 py-5">
                  <span className="bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-full text-xs font-bold">
                    {sale.salesperson}
                  </span>
                </td>
                <td className="px-6 py-5 text-right font-bold text-gray-900">${sale.amount}</td>
              </tr>
            ))}
            {sales.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                  No sales recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalesList;
