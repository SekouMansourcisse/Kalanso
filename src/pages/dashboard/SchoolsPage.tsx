import React from 'react';
import { motion } from 'framer-motion';
import {
  School,
  Users,
  CreditCard,
  Download,
  PlusCircle,
  Eye
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';

const SchoolsPage = () => {
  const schoolStats = [
    {
      title: 'Total Écoles',
      value: '1,247',
      change: '+89',
      trend: 'up' as const,
      icon: School,
      color: 'blue' as const
    },
    {
      title: 'Écoles Actives',
      value: '1,100',
      change: '+75',
      trend: 'up' as const,
      icon: School,
      color: 'green' as const
    },
    {
      title: 'Nouvelles Écoles (Mois)',
      value: '45',
      change: '+10',
      trend: 'up' as const,
      icon: PlusCircle,
      color: 'violet' as const
    },
    {
      title: 'Plans Premium',
      value: '620',
      change: '+30',
      trend: 'up' as const,
      icon: CreditCard,
      color: 'orange' as const
    }
  ];

  const schoolsData = [
    { id: 1, name: 'École Excellence Abidjan', students: 450, plan: 'Premium', status: 'active', country: '🇨🇮', contact: 'directeur@ecole-abidjan.ci' },
    { id: 2, name: 'Collège Moderne Bamako', students: 320, plan: 'Basique', status: 'active', country: '🇲🇱', contact: 'contact@coll-bamako.ml' },
    { id: 3, name: 'Lycée International Dakar', students: 680, plan: 'Premium', status: 'active', country: '🇸🇳', contact: 'info@lycee-dakar.sn' },
    { id: 4, name: 'École Primaire Lomé', students: 180, plan: 'Freemium', status: 'trial', country: '🇹🇬', contact: 'admin@ecole-lome.tg' },
    { id: 5, name: 'Institut Technologique Ouaga', students: 520, plan: 'Premium', status: 'active', country: '🇧🇫', contact: 'tech@inst-ouaga.bf' },
    { id: 6, name: 'Complexe Scolaire Cotonou', students: 290, plan: 'Basique', status: 'active', country: '🇧🇯', contact: 'cs.cotonou@mail.bj' },
    { id: 7, name: 'École Internationale Niamey', students: 380, plan: 'Premium', status: 'active', country: '🇳🇪', contact: 'ei.niamey@email.ne' },
    { id: 8, name: 'Lycée Technique Conakry', students: 420, plan: 'Basique', status: 'trial', country: '🇬🇳', contact: 'lt.conakry@domain.gn' }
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
            Gestion des Écoles
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Vue d'overview et administration des établissements clients
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Exporter CSV</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
            <PlusCircle className="w-4 h-4" />
            <span>Ajouter École</span>
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {schoolStats.map((stat, index) => (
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

      {/* Schools Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Liste des Écoles
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Nom de l'École</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Élèves</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Plan</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Contact</th>
                <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {schoolsData.map((school, index) => (
                <motion.tr
                  key={school.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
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
                    {school.students}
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
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {school.contact}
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

export default SchoolsPage;
