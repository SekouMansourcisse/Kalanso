import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  UserPlus,
  School,
  Download,
  Upload,
  Eye
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';

const StudentsPage = () => {
  const studentStats = [
    {
      title: 'Total Élèves',
      value: '450',
      change: '+12',
      trend: 'up' as const,
      icon: Users,
      color: 'blue' as const
    },
    {
      title: 'Nouveaux Élèves (Mois)',
      value: '15',
      change: '+3',
      trend: 'up' as const,
      icon: UserPlus,
      color: 'green' as const
    },
    {
      title: 'Élèves Actifs',
      value: '430',
      change: '+10',
      trend: 'up' as const,
      icon: Users,
      color: 'violet' as const
    },
    {
      title: 'Classes',
      value: '15',
      change: '0',
      trend: 'up' as const,
      icon: School,
      color: 'orange' as const
    }
  ];

  const studentsData = [
    { id: 1, name: 'Koffi Aya', class: '6ème A', parent: 'Famille Koffi', status: 'active', email: 'aya.k@student.ci' },
    { id: 2, name: 'Kouassi Marc', class: '3ème B', parent: 'Famille Kouassi', status: 'active', email: 'marc.k@student.ci' },
    { id: 3, name: 'Diallo Fatoumata', class: '5ème C', parent: 'Famille Diallo', status: 'active', email: 'fatou.d@student.ci' },
    { id: 4, name: 'Traoré Moussa', class: '4ème A', parent: 'Famille Traoré', status: 'inactive', email: 'moussa.t@student.ci' },
    { id: 5, name: 'Koné Mariam', class: '6ème B', parent: 'Famille Koné', status: 'active', email: 'mariam.k@student.ci' },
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
            Gestion des Élèves
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Administration et suivi des élèves de l'établissement
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Exporter CSV</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Upload className="w-4 h-4" />
            <span className="text-sm font-medium">Importer CSV</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
            <UserPlus className="w-4 h-4" />
            <span>Ajouter Élève</span>
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {studentStats.map((stat, index) => (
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

      {/* Students Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Liste des Élèves
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Nom</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Classe</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Parent</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Email</th>
                <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {studentsData.map((student, index) => (
                <motion.tr
                  key={student.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4 font-medium text-slate-900 dark:text-white">
                    {student.name}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {student.class}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {student.parent}
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      student.status === 'active'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }`}>
                      {student.status === 'active' ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {student.email}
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

export default StudentsPage;
