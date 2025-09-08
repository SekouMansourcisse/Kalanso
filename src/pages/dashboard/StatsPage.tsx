import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart2, Users, TrendingUp, CheckCircle, Percent } from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';
import Chart from '../../components/ui/Chart';

// Données statiques pour la démo
const classStatsData = {
  'Mathématiques - 5ème A': {
    stats: [
      { title: 'Moyenne de la Classe', value: '14.8', change: '+0.5', trend: 'up', icon: BarChart2, color: 'blue' },
      { title: 'Taux de Réussite', value: '88%', change: '+5%', trend: 'up', icon: Percent, color: 'green' },
      { title: 'Devoirs Rendus', value: '95%', change: '', trend: 'up', icon: CheckCircle, color: 'violet' },
      { title: 'Élèves en Difficulté', value: '4', change: '-1', trend: 'down', icon: Users, color: 'orange' },
    ],
    gradeDistribution: [
      { name: '0-5', value: 1 },
      { name: '5-10', value: 3 },
      { name: '10-15', value: 18 },
      { name: '15-20', value: 10 },
    ],
    averageEvolution: [
        { name: 'Devoir 1', value: 13.5 },
        { name: 'Interro. 1', value: 14.2 },
        { name: 'Devoir 2', value: 15.1 },
        { name: 'Composition', value: 14.8 },
    ]
  },
  'Histoire-Géo - 4ème C': {
    stats: [
        { title: 'Moyenne de la Classe', value: '16.2', change: '+1.2', trend: 'up', icon: BarChart2, color: 'blue' },
        { title: 'Taux de Réussite', value: '96%', change: '+2%', trend: 'up', icon: Percent, color: 'green' },
        { title: 'Devoirs Rendus', value: '98%', change: '', trend: 'up', icon: CheckCircle, color: 'violet' },
        { title: 'Élèves en Difficulté', value: '2', change: '', trend: 'up', icon: Users, color: 'orange' },
    ],
    gradeDistribution: [
        { name: '0-10', value: 2 },
        { name: '10-15', value: 10 },
        { name: '15-20', value: 23 },
    ],
    averageEvolution: [
        { name: 'Devoir 1', value: 15.0 },
        { name: 'Exposé', value: 16.5 },
        { name: 'Composition', value: 16.2 },
    ]
  }
};

const StatsPage = () => {
  const [selectedClass, setSelectedClass] = useState(Object.keys(classStatsData)[0]);
  const currentClassData = classStatsData[selectedClass];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Statistiques de Performance
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Visualisez les performances de vos classes et élèves.
          </p>
        </div>
        <div>
            <select
              id="classFilter"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="rounded-xl border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
            >
              {Object.keys(classStatsData).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {currentClassData.stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <DashboardCard {...stat} />
          </motion.div>
        ))}
      </motion.div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Distribution des Notes
          </h3>
          <Chart type="bar" data={currentClassData.gradeDistribution} height={300} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:shadow-violet-500/5 transition-all duration-300"
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Évolution de la Moyenne
          </h3>
          <Chart type="line" data={currentClassData.averageEvolution} height={300} />
        </motion.div>
      </div>
    </div>
  );
};

export default StatsPage;
