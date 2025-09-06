import React from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquare,
  Ticket,
  CheckCircle,
  Clock,
  Download,
  PlusCircle,
  Eye
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';

const SupportPage = () => {
  const supportStats = [
    {
      title: 'Total Tickets',
      value: '247',
      change: '+15',
      trend: 'up' as const,
      icon: MessageSquare,
      color: 'blue' as const
    },
    {
      title: 'Tickets Ouverts',
      value: '45',
      change: '-5',
      trend: 'down' as const,
      icon: Ticket,
      color: 'orange' as const
    },
    {
      title: 'Tickets Fermés (Mois)',
      value: '200',
      change: '+10',
      trend: 'up' as const,
      icon: CheckCircle,
      color: 'green' as const
    },
    {
      title: 'Temps Résolution Moyen',
      value: '4h',
      change: '-1h',
      trend: 'down' as const,
      icon: Clock,
      color: 'violet' as const
    }
  ];

  const ticketsData = [
    { id: 1, subject: 'Problème de connexion élève', sender: 'École Excellence Abidjan', status: 'open', priority: 'High', lastUpdate: '10 min ago' },
    { id: 2, subject: 'Demande de fonctionnalité', sender: 'Lycée International Dakar', status: 'open', priority: 'Medium', lastUpdate: '1h ago' },
    { id: 3, subject: 'Erreur de calcul de notes', sender: 'Prof. Ibrahim Koné', status: 'closed', priority: 'High', lastUpdate: '2h ago' },
    { id: 4, subject: 'Question sur la facturation', sender: 'Collège Moderne Bamako', status: 'open', priority: 'Low', lastUpdate: '5h ago' },
    { id: 5, subject: 'Accès parent bloqué', sender: 'Famille Dupont', status: 'closed', priority: 'Medium', lastUpdate: '1d ago' },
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
            Gestion du Support
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Suivi et administration des tickets de support
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Exporter Tickets</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
            <PlusCircle className="w-4 h-4" />
            <span>Nouveau Ticket</span>
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {supportStats.map((stat, index) => (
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

      {/* Tickets Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Tickets Récents
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Sujet</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Expéditeur</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Priorité</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Dernière Mise à Jour</th>
                <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {ticketsData.map((ticket, index) => (
                <motion.tr
                  key={ticket.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4 font-medium text-slate-900 dark:text-white">
                    {ticket.subject}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {ticket.sender}
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      ticket.status === 'open'
                        ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                        : 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                    }`}>
                      {ticket.status === 'open' ? 'Ouvert' : 'Fermé'}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      ticket.priority === 'High'
                        ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                        : ticket.priority === 'Medium'
                        ? 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300'
                        : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                    }`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {ticket.lastUpdate}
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

export default SupportPage;
