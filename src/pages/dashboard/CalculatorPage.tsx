import React, { useState } from 'react';
import { motion } from 'framer-motion';

const CalculatorPage = () => {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState([]);

  const handleButtonClick = (value) => {
    if (typeof value === 'number') {
      if (display === '0') {
        setDisplay(String(value));
      } else {
        setDisplay(display + String(value));
      }
    } else if (value === '.') {
      if (!display.includes('.')) {
        setDisplay(display + '.');
      }
    } else if (['+', '-', '*', '/'].includes(value)) {
      setExpression([...expression, parseFloat(display), value]);
      setDisplay('0');
    } else if (value === '=') {
      const finalExpression = [...expression, parseFloat(display)];
      try {
        // Note: eval() is used for simplicity in this demo. 
        // For a production app, a safer math expression parser would be better.
        const result = eval(finalExpression.join(' '));
        setDisplay(String(result));
        setExpression([]);
      } catch (error) {
        setDisplay('Error');
        setExpression([]);
      }
    } else if (value === 'C') {
      setDisplay('0');
      setExpression([]);
    }
  };

  const buttons = [
    'C', '/', '*', '-',
    7, 8, 9, '+',
    4, 5, 6, 
    1, 2, 3, '=',
    0, '.'
  ];

  const getButtonClass = (btn) => {
    if (typeof btn === 'string' && !['.', '='].includes(btn)) {
        if (btn === 'C') return 'bg-red-500/20 text-red-500 hover:bg-red-500/30';
        return 'bg-blue-500/20 text-blue-500 hover:bg-blue-500/30';
    }
    if (btn === '=') return 'bg-green-500/20 text-green-500 hover:bg-green-500/30';
    return 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600';
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Calculatrice</h1>
        <p className="text-slate-600 dark:text-slate-400">Un outil simple pour vos calculs.</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-sm mx-auto bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-2xl">
        {/* Display */}
        <div className="bg-slate-100 dark:bg-slate-900 rounded-2xl p-4 mb-6 text-right">
            <p className="text-4xl font-mono text-slate-900 dark:text-white truncate">{display}</p>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-4">
            {buttons.map((btn, i) => {
                const isEquals = btn === '=';
                const isZero = btn === 0;
                return (
                    <motion.button 
                        key={i} 
                        onClick={() => handleButtonClick(btn)}
                        whileTap={{ scale: 0.9 }}
                        className={`text-2xl font-bold p-4 rounded-2xl transition-colors ${getButtonClass(btn)} ${isEquals ? 'row-span-2' : ''} ${isZero ? 'col-span-2' : ''}`}>
                        {btn}
                    </motion.button>
                )
            })}
        </div>
      </motion.div>
    </div>
  );
};

export default CalculatorPage;
