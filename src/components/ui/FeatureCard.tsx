import React from 'react';
import { motion } from 'framer-motion';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: 'blue' | 'violet' | 'cyan' | 'orange';
}

const FeatureCard = ({ icon: Icon, title, description, color }: FeatureCardProps) => {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600 text-blue-600',
    violet: 'from-violet-500 to-violet-600 text-violet-600',
    cyan: 'from-cyan-500 to-cyan-600 text-cyan-600',
    orange: 'from-orange-500 to-orange-600 text-orange-600'
  };

  return (
    <motion.div
      whileHover={{ y: -10, rotateX: 5 }}
      className="group p-8 rounded-3xl bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/20 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10"
    >
      <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${colorClasses[color]} mb-6 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      
      <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
        {title}
      </h3>
      
      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export default FeatureCard;