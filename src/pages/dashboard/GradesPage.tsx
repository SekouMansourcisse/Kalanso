import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  FileText,
  Download,
  PlusCircle,
  Eye
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard'; // Assuming a generic card for stats

const GradesPage = () => {
  const gradeStats = [
    {
      title: 'Notes Saisies (Mois)',
      value: '1,200',
      change: '+150',
      trend: 'up' as const,
      icon: BookOpen,
      color: 'blue' as const
    },
    {
      title: 'Bulletins Générés',
      value: '450',
      change: '+50',
      trend: 'up' as const,
      icon: FileText,
      color: 'green' as const
    },
    {
      title: 'Moyenne Générale École',
      value: '13.8/20',
      change: '+0.2',
      trend: 'up' as const,
      icon: BookOpen,
      color: 'violet' as const
    },
    {
      title: 'Élèves en Difficulté',
      value: '25',
      change: '-5',
      trend: 'down' as const,
      icon: Eye, // Or a more specific icon for "difficulty"
      color: 'orange' as const
    }
  ];

  const gradesData = [
    { id: 1, student: 'Koffi Aya', class: '6ème A', subject: 'Mathématiques', grade: '16/20', date: '2024-03-10', teacher: 'Prof. Koné' },
    { id: 2, student: 'Kouassi Marc', class: '3ème B', subject: 'Français', grade: '14/20', date: '2024-03-08', teacher: 'Mme. Diallo' },
    { id: 3, student: 'Diallo Fatoumata', class: '5ème C', subject: 'Histoire-Géo', grade: '15/20', date: '2024-03-05', teacher: 'M. Traoré' },
    { id: 4, student: 'Traoré Moussa', class: '4ème A', subject: 'Sciences', grade: '10/20', date: '2024-03-01', teacher: 'Mlle. Coulibaly' },
    { id: 5, student: 'Koffi Aya', class: '6ème A', subject: 'Anglais', grade: '18/20', date: '2024-02-28', teacher: 'Mme. Diallo' },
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
            Gestion des Notes et Bulletins
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Saisie, consultation et génération des documents scolaires
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Exporter Notes</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
            <PlusCircle className="w-4 h-4" />
            <span>Saisir Notes</span>
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {gradeStats.map((stat, index) => (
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

      {/* Grades Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Notes Récentes
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Élève</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Classe</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Matière</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Note</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Date</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Professeur</th>
                <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {gradesData.map((grade, index) => (
                <motion.tr
                  key={grade.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4 font-medium text-slate-900 dark:text-white">
                    {grade.student}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {grade.class}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {grade.subject}
                  </td>
                  <td className="py-4 font-bold text-blue-600 dark:text-blue-400">
                    {grade.grade}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {grade.date}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {grade.teacher}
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

      {/* Report Generation Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Générer Bulletins
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="reportClass" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Classe</label>
            <select
              id="reportClass"
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
            >
              <option>6ème A</option>
              <option>3ème B</option>
              <option>5ème C</option>
            </select>
          </div>
          <div>
            <label htmlFor="reportPeriod" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Période</label>
            <select
              id="reportPeriod"
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
            >
              <option>Trimestre 1</option>
              <option>Trimestre 2</option>
              <option>Trimestre 3</option>
            </select>
          </div>
        </div>
        <button className="mt-6 w-full py-2 px-4 rounded-xl bg-gradient-to-r from-green-500 to-teal-600 text-white font-medium hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300">
          Générer Bulletins PDF
        </button>
      </motion.div>
    </div>
  );
};

export default GradesPage;
