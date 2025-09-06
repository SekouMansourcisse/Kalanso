import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Users,
  School,
  DollarSign,
  TrendingUp,
  ArrowUp,
  ArrowDown,
  Download
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';
import Chart from '../../components/ui/Chart';

const AnalyticsPage = () => {
  const analyticsStats = [
    {
      title: 'MRR Actuel',
      value: '€125,000',
      change: '+12.5%',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'green' as const
    },
    {
      title: 'Utilisateurs Actifs',
      value: '45,892',
      change: '+1,203',
      trend: 'up' as const,
      icon: Users,
      color: 'blue' as const
    },
    {
      title: 'Écoles Actives',
      value: '1,247',
      change: '+89',
      trend: 'up' as const,
      icon: School,
      color: 'violet' as const
    },
    {
      title: 'Taux de Churn',
      value: '2.3%',
      change: '-0.5%',
      trend: 'down' as const,
      icon: BarChart3,
      color: 'orange' as const
    }
  ];

  // Placeholder data for charts
  const mrrChartData = [
    { name: 'Jan', value: 100000 },
    { name: 'Fev', value: 105000 },
    { name: 'Mar', value: 110000 },
    { name: 'Avr', value: 115000 },
    { name: 'Mai', value: 120000 },
    { name: 'Juin', value: 125000 },
  ];

  const userGrowthChartData = [
    { name: 'Jan', value: 30000 },
    { name: 'Fev', value: 32000 },
    { name: 'Mar', value: 35000 },
    { name: 'Avr', value: 38000 },
    { name: 'Mai', value: 42000 },
    { name: 'Juin', value: 45892 },
  ];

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
            Analyses de la Plateforme
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Statistiques et tendances clés de Kalanso
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Exporter Rapport</span>
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {analyticsStats.map((stat, index) => (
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
        {/* MRR Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Évolution du MRR
            </h3>
            <div className="flex items-center space-x-2 text-green-600">
              <ArrowUp className="w-4 h-4" />
              <span className="text-sm font-medium">+12.5%</span>
            </div>
          </div>
          <Chart type="area" data={mrrChartData} height={300} />
        </motion.div>

        {/* User Growth Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:shadow-violet-500/5 transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Croissance des Utilisateurs
            </h3>
            <div className="flex items-center space-x-2 text-blue-600">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">+1,203 ce mois</span>
            </div>
          </div>
          <Chart type="line" data={userGrowthChartData} height={300} />
        </motion.div>
      </div>

      {/* Placeholder for more detailed analytics or tables */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Détails des Analyses (Exemple)
        </h3>
        <p className="text-slate-600 dark:text-slate-400">
          Cette section pourrait contenir des tableaux détaillés, des filtres, ou d'autres graphiques spécifiques.
        </p>
      </motion.div>
    </div>
  );
};

export default AnalyticsPage;
