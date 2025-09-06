import React from 'react';

interface ChartProps {
  type: 'area' | 'bar' | 'line';
  data: any[];
  height: number;
}

const Chart = ({ type, data, height }: ChartProps) => {
  // Placeholder for chart implementation
  // In a real app, you would use recharts, d3, or another charting library
  
  return (
    <div 
      className="w-full bg-gradient-to-br from-blue-50 to-violet-50 dark:from-blue-900/20 dark:to-violet-900/20 rounded-2xl flex items-center justify-center border-2 border-dashed border-blue-200 dark:border-blue-700"
      style={{ height }}
    >
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <p className="text-slate-600 dark:text-slate-400 font-medium">
          Graphique {type} - Données en temps réel
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-500 mt-2">
          Intégration avec recharts à venir
        </p>
      </div>
    </div>
  );
};

export default Chart;