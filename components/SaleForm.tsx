
import React, { useState } from 'react';
import { Phone, Sale } from '../types';

interface SaleFormProps {
  phones: Phone[];
  onSubmit: (sale: Sale) => void;
  onCancel: () => void;
}

const SaleForm: React.FC<SaleFormProps> = ({ phones, onSubmit, onCancel }) => {
  const [phoneId, setPhoneId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [salesperson, setSalesperson] = useState('Alex');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedPhone = phones.find(p => p.id === phoneId);
    if (!selectedPhone) return;

    const newSale: Sale = {
      id: Math.random().toString(36).substr(2, 9),
      phoneId: selectedPhone.id,
      phoneName: `${selectedPhone.brand} ${selectedPhone.model}`,
      amount: selectedPhone.price,
      customerName,
      timestamp: Date.now(),
      salesperson,
    };

    onSubmit(newSale);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Select Device</label>
        <select 
          required
          value={phoneId}
          onChange={(e) => setPhoneId(e.target.value)}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
        >
          <option value="">Choose a phone...</option>
          {phones.map(p => (
            <option key={p.id} value={p.id} disabled={p.stock <= 0}>
              {p.brand} {p.model} - ${p.price} ({p.stock} in stock)
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Customer Name</label>
        <input 
          required
          type="text" 
          placeholder="e.g. Michael Scott"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Salesperson</label>
        <input 
          disabled
          type="text" 
          value={salesperson}
          className="w-full bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 text-gray-500 cursor-not-allowed"
        />
      </div>

      <div className="flex gap-4 pt-4">
        <button 
          type="button" 
          onClick={onCancel}
          className="flex-1 bg-white border border-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-xl hover:bg-gray-50 transition-all"
        >
          Cancel
        </button>
        <button 
          type="submit" 
          className="flex-1 bg-indigo-600 text-white font-semibold py-3 px-4 rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all"
        >
          Confirm Sale
        </button>
      </div>
    </form>
  );
};

export default SaleForm;
