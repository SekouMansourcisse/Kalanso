import React from 'react';
import { motion } from 'framer-motion';
import {
  CreditCard,
  DollarSign,
  Calendar,
  Download,
  PlusCircle,
  Eye,
  Award
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';

const SubscriptionsPage = () => {
  const subscriptionStats = [
    {
      title: 'Total Abonnements',
      value: '1,247',
      change: '+89',
      trend: 'up' as const,
      icon: CreditCard,
      color: 'blue' as const
    },
    {
      title: 'Abonnements Actifs',
      value: '1,100',
      change: '+75',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'green' as const
    },
    {
      title: 'Nouveaux Abonnements (Mois)',
      value: '45',
      change: '+10',
      trend: 'up' as const,
      icon: PlusCircle,
      color: 'violet' as const
    },
    {
      title: 'Abonnements Premium',
      value: '620',
      change: '+30',
      trend: 'up' as const,
      icon: Award,
      color: 'orange' as const
    }
  ];

  const subscriptionsData = [
    { id: 1, school: 'École Excellence Abidjan', plan: 'Premium', startDate: '2023-01-01', endDate: '2024-01-01', status: 'active', lastPayment: '2024-02-01' },
    { id: 2, school: 'Collège Moderne Bamako', plan: 'Basique', startDate: '2023-03-15', endDate: '2024-03-15', status: 'active', lastPayment: '2024-03-15' },
    { id: 3, school: 'Lycée International Dakar', plan: 'Premium', startDate: '2023-02-01', endDate: '2024-02-01', status: 'active', lastPayment: '2024-02-01' },
    { id: 4, school: 'École Primaire Lomé', plan: 'Freemium', startDate: '2023-06-01', endDate: 'N/A', status: 'active', lastPayment: 'N/A' },
    { id: 5, school: 'Institut Technologique Ouaga', plan: 'Premium', startDate: '2023-04-20', endDate: '2024-04-20', status: 'active', lastPayment: '2024-04-20' },
    { id: 6, school: 'Complexe Scolaire Cotonou', plan: 'Basique', startDate: '2023-07-01', endDate: '2024-07-01', status: 'pending', lastPayment: '2024-06-01' },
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
            Gestion des Abonnements
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Vue d'overview et administration des abonnements des écoles
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Exporter CSV</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
            <PlusCircle className="w-4 h-4" />
            <span>Nouvel Abonnement</span>
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {subscriptionStats.map((stat, index) => (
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

      {/* Subscriptions Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Liste des Abonnements
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">École</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Plan</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Début</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Fin</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Dernier Paiement</th>
                <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {subscriptionsData.map((sub, index) => (
                <motion.tr
                  key={sub.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4 font-medium text-slate-900 dark:text-white">
                    {sub.school}
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      sub.plan === 'Premium' 
                        ? 'bg-violet-100 text-violet-700 dark:bg-violet-900 dark:text-violet-300'
                        : sub.plan === 'Basique'
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                    }`}>
                      {sub.plan}
                    </span>
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {sub.startDate}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {sub.endDate}
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      sub.status === 'active'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }`}>
                      {sub.status === 'active' ? 'Actif' : 'En attente'}
                    </span>
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {sub.lastPayment}
                  </td>
                  <td className="py-4 text-right">
                    <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                      <Eye className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                    </button>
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

export default SubscriptionsPage;
