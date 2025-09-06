import React from 'react';
import { motion } from 'framer-motion';
import {
  School,
  Users,
  User,
  Download,
  PlusCircle,
  Eye
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';

const ClassesPage = () => {
  const classStats = [
    {
      title: 'Total Classes',
      value: '15',
      change: '+1',
      trend: 'up' as const,
      icon: School,
      color: 'blue' as const
    },
    {
      title: 'Élèves par Classe (Moyenne)',
      value: '30',
      change: '0',
      trend: 'up' as const,
      icon: Users,
      color: 'green' as const
    },
    {
      title: 'Classes Actives',
      value: '14',
      change: '+1',
      trend: 'up' as const,
      icon: School,
      color: 'violet' as const
    },
    {
      title: 'Professeurs Principaux',
      value: '15',
      change: '0',
      trend: 'up' as const,
      icon: User,
      color: 'orange' as const
    }
  ];

  const classesData = [
    { id: 1, name: '6ème A', level: 'Collège', students: 28, mainTeacher: 'Prof. Ibrahim Koné' },
    { id: 2, name: '6ème B', level: 'Collège', students: 30, mainTeacher: 'Mme. Diallo Amina' },
    { id: 3, name: '5ème C', level: 'Collège', students: 32, mainTeacher: 'M. Traoré Moussa' },
    { id: 4, name: '4ème A', level: 'Collège', students: 29, mainTeacher: 'Mlle. Coulibaly Fatou' },
    { id: 5, name: '3ème B', level: 'Collège', students: 31, mainTeacher: 'Prof. Ibrahim Koné' },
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
            Gestion des Classes
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Administration et suivi des classes de l'établissement
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Exporter CSV</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
            <PlusCircle className="w-4 h-4" />
            <span>Ajouter Classe</span>
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {classStats.map((stat, index) => (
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

      {/* Classes Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Liste des Classes
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Nom de la Classe</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Niveau</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Élèves</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Professeur Principal</th>
                <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {classesData.map((classItem, index) => (
                <motion.tr
                  key={classItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4 font-medium text-slate-900 dark:text-white">
                    {classItem.name}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {classItem.level}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {classItem.students}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {classItem.mainTeacher}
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

export default ClassesPage;
