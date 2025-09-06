import React from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

interface PricingCardProps {
  title: string;
  price: string;
  period: string;
  features: string[];
  color: 'slate' | 'blue' | 'violet';
  popular?: boolean;
}

const PricingCard = ({ title, price, period, features, color, popular = false }: PricingCardProps) => {
  const colorClasses = {
    slate: 'from-slate-500 to-slate-600 border-slate-500/20',
    blue: 'from-blue-500 to-blue-600 border-blue-500/20',
    violet: 'from-violet-500 to-violet-600 border-violet-500/20'
  };

  return (
    <motion.div
      whileHover={{ y: -10, scale: popular ? 1.02 : 1.05 }}
      className={`relative p-8 rounded-3xl backdrop-blur-xl border transition-all duration-500 hover:shadow-2xl ${
        popular 
          ? 'bg-gradient-to-br from-blue-500/20 to-violet-500/20 border-blue-500/30 shadow-xl shadow-blue-500/10' 
          : 'bg-white/50 dark:bg-white/5 border-white/20 hover:border-white/40'
      }`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-600 text-white text-sm font-bold">
            <Sparkles className="w-4 h-4" />
            <span>Populaire</span>
          </div>
        </div>
      )}

      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">
          {title}
        </h3>
        <div className="flex items-baseline justify-center">
          <span className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
            {price === '0' ? 'Gratuit' : `${parseInt(price).toLocaleString()}`}
          </span>
          {price !== '0' && (
            <>
              <span className="text-xl font-medium text-slate-600 dark:text-slate-400 ml-1">
                FCFA
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-500 ml-1">
                {period}
              </span>
            </>
          )}
        </div>
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center">
            <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
            <span className="text-slate-600 dark:text-slate-300">{feature}</span>
          </li>
        ))}
      </ul>

      <button className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${
        popular
          ? 'bg-gradient-to-r from-blue-500 to-violet-600 text-white hover:shadow-lg hover:shadow-blue-500/25 transform hover:-translate-y-1'
          : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
      }`}>
        Choisir ce plan
      </button>
    </motion.div>
  );
};

export default PricingCard;