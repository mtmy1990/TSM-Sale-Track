
import React, { useState, useEffect } from 'react';
import { Sparkles, Loader2, BrainCircuit, RefreshCcw } from 'lucide-react';
import { Sale } from '../types';
import { getSalesInsights } from '../services/geminiService';

interface AnalysisProps {
  sales: Sale[];
}

const Analysis: React.FC<AnalysisProps> = ({ sales }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchInsights = async () => {
    if (sales.length === 0) {
      setInsight("Start registering sales to get AI-powered insights.");
      return;
    }
    setLoading(true);
    const result = await getSalesInsights(sales);
    setInsight(result || "No insights generated.");
    setLoading(false);
  };

  useEffect(() => {
    fetchInsights();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 rounded-3xl text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/20 p-2 rounded-xl">
              <Sparkles size={24} />
            </div>
            <h3 className="text-2xl font-bold">MobiAI Business Intelligence</h3>
          </div>
          <p className="text-indigo-100 max-w-lg mb-6 leading-relaxed">
            Harnessing Gemini AI to analyze your sales patterns and provide strategic recommendations for your mobile shop.
          </p>
          <button 
            onClick={fetchInsights}
            disabled={loading}
            className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-50 transition-all disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <RefreshCcw size={20} />}
            Regenerate Insights
          </button>
        </div>
        <BrainCircuit className="absolute -bottom-10 -right-10 text-white/10" size={300} />
      </div>

      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm min-h-[200px] flex flex-col justify-center">
        {loading ? (
          <div className="flex flex-col items-center gap-4 py-8">
            <Loader2 className="animate-spin text-indigo-600" size={40} />
            <p className="text-gray-400 font-medium animate-pulse">Analyzing sales data...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <h4 className="font-bold text-gray-800 text-lg flex items-center gap-2">
              <Sparkles className="text-indigo-500" size={20} />
              Key Insights
            </h4>
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <p className="text-gray-700 leading-relaxed text-lg italic">
                "{insight}"
              </p>
            </div>
            <p className="text-xs text-gray-400 text-center mt-6">
              Insights are generated based on your current transaction history and stock levels.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analysis;
