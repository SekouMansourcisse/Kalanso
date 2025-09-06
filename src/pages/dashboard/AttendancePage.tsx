import React from 'react';
import { motion } from 'framer-motion';
import {
  UserCheck,
  UserX,
  Calendar,
  Download,
  PlusCircle,
  Eye
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';

const AttendancePage = () => {
  const attendanceStats = [
    {
      title: 'Présents Aujourd\'hui',
      value: '420',
      change: '+10',
      trend: 'up' as const,
      icon: UserCheck,
      color: 'green' as const
    },
    {
      title: 'Absents Aujourd\'hui',
      value: '30',
      change: '-5',
      trend: 'down' as const,
      icon: UserX,
      color: 'red' as const
    },
    {
      title: 'Taux de Présence (Mois)',
      value: '95%',
      change: '+0.5%',
      trend: 'up' as const,
      icon: Calendar,
      color: 'blue' as const
    },
    {
      title: 'Absences Justifiées',
      value: '15',
      change: '0',
      trend: 'up' as const,
      icon: Eye, // Or a more specific icon for justified absences
      color: 'orange' as const
    }
  ];

  const attendanceData = [
    { id: 1, student: 'Koffi Aya', class: '6ème A', date: '2024-03-12', status: 'Présent', reason: 'N/A' },
    { id: 2, student: 'Kouassi Marc', class: '3ème B', date: '2024-03-12', status: 'Absent', reason: 'Maladie' },
    { id: 3, student: 'Diallo Fatoumata', class: '5ème C', date: '2024-03-12', status: 'Présent', reason: 'N/A' },
    { id: 4, student: 'Traoré Moussa', class: '4ème A', date: '2024-03-12', status: 'Retard', reason: 'Embouteillage' },
    { id: 5, student: 'Koné Mariam', class: '6ème B', date: '2024-03-12', status: 'Présent', reason: 'N/A' },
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
            Gestion des Présences
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Enregistrement et suivi des présences des élèves
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Exporter Présences</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
            <PlusCircle className="w-4 h-4" />
            <span>Marquer Présence</span>
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {attendanceStats.map((stat, index) => (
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

      {/* Attendance Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Présences du Jour
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Élève</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Classe</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Date</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Raison</th>
                <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {attendanceData.map((record, index) => (
                <motion.tr
                  key={record.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4 font-medium text-slate-900 dark:text-white">
                    {record.student}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {record.class}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {record.date}
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${ 
                      record.status === 'Présent'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : record.status === 'Absent'
                        ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }`}> 
                      {record.status}
                    </span>
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {record.reason}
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

export default AttendancePage;
