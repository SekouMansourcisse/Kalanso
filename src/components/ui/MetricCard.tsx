import React from 'react';
import { motion } from 'framer-motion';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  suffix?: string;
  color: 'blue' | 'violet' | 'cyan' | 'orange';
}

const MetricCard = ({ title, value, suffix = '', color }: MetricCardProps) => {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600 border-blue-500/20 text-blue-600',
    violet: 'from-violet-500 to-violet-600 border-violet-500/20 text-violet-600',
    cyan: 'from-cyan-500 to-cyan-600 border-cyan-500/20 text-cyan-600',
    orange: 'from-orange-500 to-orange-600 border-orange-500/20 text-orange-600'
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className={`relative p-6 rounded-2xl bg-gradient-to-br ${colorClasses[color]} bg-opacity-10 backdrop-blur-lg border border-white/20 group cursor-pointer`}
    >
      <div className="text-center">
        <div className={`text-3xl md:text-4xl font-black mb-2 bg-gradient-to-r ${colorClasses[color].split(' ')[0]} ${colorClasses[color].split(' ')[1]} bg-clip-text text-transparent`}>
          {value}{suffix}
        </div>
        <div className="text-sm font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
          {title}
        </div>
      </div>
      
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${colorClasses[color].split(' ')[0]} ${colorClasses[color].split(' ')[1]} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
    </motion.div>
  );
};

export default MetricCard;