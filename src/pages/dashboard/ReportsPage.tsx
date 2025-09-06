import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  FileText,
  Download,
  Calendar,
  Users,
  DollarSign,
  PlusCircle
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard'; // Assuming a generic card for stats

const ReportsPage = () => {
  const reportStats = [
    {
      title: 'Rapports Générés (Mois)',
      value: '50',
      change: '+10',
      trend: 'up' as const,
      icon: FileText,
      color: 'blue' as const
    },
    {
      title: 'Rapports Académiques',
      value: '20',
      change: '+5',
      trend: 'up' as const,
      icon: BarChart3,
      color: 'green' as const
    },
    {
      title: 'Rapports Financiers',
      value: '15',
      change: '+2',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'violet' as const
    },
    {
      title: 'Rapports de Présence',
      value: '10',
      change: '+1',
      trend: 'up' as const,
      icon: Users,
      color: 'orange' as const
    }
  ];

  const recentReports = [
    { id: 1, name: 'Rapport de Notes - 3ème B (Trimestre 1)', type: 'Académique', date: '2024-03-10', format: 'PDF' },
    { id: 2, name: 'Rapport de Paiements - Février 2024', type: 'Financier', date: '2024-03-05', format: 'CSV' },
    { id: 3, name: 'Rapport de Présence - Mars (Semaine 1)', type: 'Présence', date: '2024-03-08', format: 'PDF' },
    { id: 4, name: 'Rapport d\'Activité Utilisateurs - Février', type: 'Utilisateurs', date: '2024-03-01', format: 'CSV' },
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
            Gestion des Rapports
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Génération et consultation des rapports de létablissement
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
            <PlusCircle className="w-4 h-4" />
            <span>Générer Nouveau Rapport</span>
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {reportStats.map((stat, index) => (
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

      {/* Report Generation Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Générer un Rapport Spécifique
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label htmlFor="reportType" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Type de Rapport</label>
            <select
              id="reportType"
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
            >
              <option>Académique</option>
              <option>Financier</option>
              <option>Présence</option>
              <option>Utilisateurs</option>
            </select>
          </div>
          <div>
            <label htmlFor="reportPeriod" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Période</label>
            <select
              id="reportPeriod"
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
            >
              <option>Mois en cours</option>
              <option>Trimestre en cours</option>
              <option>Année scolaire</option>
            </select>
          </div>
          <div>
            <label htmlFor="reportFormat" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Format</label>
            <select
              id="reportFormat"
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
            >
              <option>PDF</option>
              <option>CSV</option>
            </select>
          </div>
        </div>
        <button className="mt-6 w-full py-2 px-4 rounded-xl bg-gradient-to-r from-green-500 to-teal-600 text-white font-medium hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300">
          Générer Rapport
        </button>
      </motion.div>

      {/* Recent Reports Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Rapports Récents
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Nom du Rapport</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Type</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Date</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Format</th>
                <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {recentReports.map((report, index) => (
                <motion.tr
                  key={report.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4 font-medium text-slate-900 dark:text-white">
                    {report.name}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {report.type}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {report.date}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {report.format}
                  </td>
                  <td className="py-4 text-right">
                    <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                      <Download className="w-5 h-5 text-blue-500 dark:text-blue-400" />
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

export default ReportsPage;
