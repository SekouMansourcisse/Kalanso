import React from 'react';
import { motion } from 'framer-motion';
import {
  CreditCard,
  DollarSign,
  CheckCircle,
  Clock,
  Download,
  PlusCircle,
  Eye
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';

const PaymentsPage = () => {
  const paymentStats = [
    {
      title: 'Paiements Reçus (Mois)',
      value: '€2.8M',
      change: '+15%',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'green' as const
    },
    {
      title: 'Paiements en Attente',
      value: '€500K',
      change: '0',
      trend: 'up' as const,
      icon: Clock,
      color: 'orange' as const
    },
    {
      title: 'Paiements en Retard',
      value: '€120K',
      change: '+20K',
      trend: 'up' as const,
      icon: CreditCard,
      color: 'red' as const
    },
    {
      title: 'Taux de Recouvrement',
      value: '95%',
      change: '+1%',
      trend: 'up' as const,
      icon: CheckCircle,
      color: 'blue' as const
    }
  ];

  const paymentsData = [
    { id: 1, student: 'Koffi Aya', class: '6ème A', amount: '€1,500', date: '2024-03-05', status: 'Payé', method: 'Orange Money' },
    { id: 2, student: 'Kouassi Marc', class: '3ème B', amount: '€1,200', date: '2024-03-10', status: 'En attente', method: 'Virement Bancaire' },
    { id: 3, student: 'Diallo Fatoumata', class: '5ème C', amount: '€1,800', date: '2024-02-28', status: 'Payé', method: 'MTN Mobile Money' },
    { id: 4, student: 'Traoré Moussa', class: '4ème A', amount: '€1,000', date: '2024-03-01', status: 'En retard', method: 'Carte Bancaire' },
    { id: 5, student: 'Koné Mariam', class: '6ème B', amount: '€1,500', date: '2024-03-12', status: 'Payé', method: 'Stripe' },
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
            Gestion des Paiements
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Suivi et administration des frais de scolarité et autres paiements
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Exporter Paiements</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
            <PlusCircle className="w-4 h-4" />
            <span>Enregistrer Paiement</span>
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {paymentStats.map((stat, index) => (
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

      {/* Payments Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Historique des Paiements
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Élève/Parent</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Classe</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Montant</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Date</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Méthode</th>
                <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {paymentsData.map((payment, index) => (
                <motion.tr
                  key={payment.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4 font-medium text-slate-900 dark:text-white">
                    {payment.student}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {payment.class}
                  </td>
                  <td className="py-4 font-bold text-blue-600 dark:text-blue-400">
                    {payment.amount}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {payment.date}
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      payment.status === 'Payé'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : payment.status === 'En attente'
                        ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                        : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                    }`}>
                      {payment.status}
                    </span>
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {payment.method}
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

export default PaymentsPage;
