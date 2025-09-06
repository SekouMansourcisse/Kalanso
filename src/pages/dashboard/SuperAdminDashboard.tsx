import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  School, 
  TrendingUp, 
  DollarSign, 
  Activity,
  ArrowUp,
  ArrowDown,
  Eye,
  Download
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';
import Chart from '../../components/ui/Chart';

const SuperAdminDashboard = () => {
  const stats = [
    {
      title: 'MRR',
      value: '€125,000',
      change: '+12.5%',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'green' as const
    },
    {
      title: 'Écoles Actives',
      value: '1,247',
      change: '+89',
      trend: 'up' as const,
      icon: School,
      color: 'blue' as const
    },
    {
      title: 'Élèves Total',
      value: '45,892',
      change: '+1,203',
      trend: 'up' as const,
      icon: Users,
      color: 'violet' as const
    },
    {
      title: 'Taux de Churn',
      value: '2.3%',
      change: '-0.5%',
      trend: 'down' as const,
      icon: Activity,
      color: 'orange' as const
    }
  ];

  const recentSchools = [
    { name: 'École Excellence Abidjan', students: 450, plan: 'Premium', status: 'active', country: '🇨🇮' },
    { name: 'Collège Moderne Bamako', students: 320, plan: 'Basique', status: 'active', country: '🇲🇱' },
    { name: 'Lycée International Dakar', students: 680, plan: 'Premium', status: 'active', country: '🇸🇳' },
    { name: 'École Primaire Lomé', students: 180, plan: 'Freemium', status: 'trial', country: '🇹🇬' },
    { name: 'Institut Technologique Ouaga', students: 520, plan: 'Premium', status: 'active', country: '🇧🇫' },
    { name: 'Complexe Scolaire Cotonou', students: 290, plan: 'Basique', status: 'active', country: '🇧🇯' },
    { name: 'École Internationale Niamey', students: 380, plan: 'Premium', status: 'active', country: '🇳🇪' },
    { name: 'Lycée Technique Conakry', students: 420, plan: 'Basique', status: 'trial', country: '🇬🇳' }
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
            Tableau de Bord Super Admin
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Vue d'ensemble de la plateforme Kalanso
          </p>
        </div>
        
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Exporter</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
            <Eye className="w-4 h-4" />
            <span>Voir Rapport</span>
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => (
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
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Revenus Mensuels
            </h3>
            <div className="flex items-center space-x-2 text-green-600">
              <ArrowUp className="w-4 h-4" />
              <span className="text-sm font-medium">+18.2%</span>
            </div>
          </div>
          <Chart type="area" data={[]} height={300} />
        </motion.div>

        {/* Schools Growth */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:shadow-violet-500/5 transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Croissance des Écoles
            </h3>
            <div className="flex items-center space-x-2 text-blue-600">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">+24 cette semaine</span>
            </div>
          </div>
          <Chart type="bar" data={[]} height={300} />
        </motion.div>
      </div>

      {/* Recent Schools */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            Écoles Récemment Inscrites
          </h3>
          <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm transition-colors">
            Voir tout
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">École</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Élèves</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Plan</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
              </tr>
            </thead>
            <tbody className="space-y-2">
              {recentSchools.map((school, index) => (
                <motion.tr
                  key={school.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl transition-colors"
                >
                  <td className="py-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{school.country}</span>
                      <div className="font-medium text-slate-900 dark:text-white">
                        {school.name}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {school.students} élèves
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      school.plan === 'Premium' 
                        ? 'bg-violet-100 text-violet-700 dark:bg-violet-900 dark:text-violet-300'
                        : school.plan === 'Basique'
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                    }`}>
                      {school.plan}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      school.status === 'active'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }`}>
                      {school.status === 'active' ? 'Actif' : 'Essai'}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default SuperAdminDashboard;