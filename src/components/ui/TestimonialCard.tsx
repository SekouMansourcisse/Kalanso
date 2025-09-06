import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  avatar: string;
}

const TestimonialCard = ({ name, role, content, avatar }: TestimonialCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      className="group p-8 rounded-3xl bg-gradient-to-br from-white/60 to-white/30 dark:from-white/10 dark:to-white/5 backdrop-blur-xl border border-white/20 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-violet-500/10"
    >
      <div className="flex items-center mb-6">
        <img 
          src={avatar} 
          alt={name}
          className="w-16 h-16 rounded-2xl object-cover mr-4 ring-4 ring-white/20 group-hover:ring-violet-500/30 transition-all duration-300"
        />
        <div>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white">
            {name}
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {role}
          </p>
        </div>
      </div>
      
      <div className="relative">
        <Quote className="absolute -top-2 -left-2 w-8 h-8 text-violet-500/20" />
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed pl-6">
          "{content}"
        </p>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;