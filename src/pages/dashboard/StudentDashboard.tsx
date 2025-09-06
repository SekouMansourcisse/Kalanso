import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  FileText,
  Bell,
  Award,
  Home,
  TrendingUp,
  Library,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';
import Chart from '../../components/ui/Chart';

const StudentDashboard = () => {
  const studentStats = [
    {
      title: 'Moyenne Générale',
      value: '14.8/20',
      change: '+0.5',
      trend: 'up' as const,
      icon: Award,
      color: 'green' as const
    },
    {
      title: 'Devoirs à Venir',
      value: '4',
      change: '+1',
      trend: 'up' as const,
      icon: FileText,
      color: 'orange' as const
    },
    {
      title: 'Cours Aujourd\'hui',
      value: '3',
      change: '0',
      trend: 'up' as const,
      icon: Calendar,
      color: 'blue' as const
    },
    {
      title: 'Notifications',
      value: '7',
      change: '+3',
      trend: 'up' as const,
      icon: Bell,
      color: 'violet' as const
    }
  ];

  const recentGrades = [
    { subject: 'Mathématiques', grade: '16/20', date: '10/03/2024' },
    { subject: 'Français', grade: '14/20', date: '08/03/2024' },
    { subject: 'Histoire-Géo', grade: '15/20', date: '05/03/2024' },
  ];

  const upcomingHomework = [
    { title: 'Devoir de Mathématiques', dueDate: '15/03/2024', status: 'pending' },
    { title: 'Exposé de Sciences', dueDate: '20/03/2024', status: 'pending' },
    { title: 'Lecture de Français', dueDate: '22/03/2024', status: 'pending' },
  ];

  const todaySchedule = [
    { time: '08:00', subject: 'Mathématiques', room: 'Salle 12', status: 'completed' },
    { time: '10:00', subject: 'Physique-Chimie', room: 'Labo 1', status: 'current' },
    { time: '14:00', subject: 'Anglais', room: 'Salle 8', status: 'upcoming' },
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
            Bonjour Koffi Aya
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Bienvenue sur votre tableau de bord étudiant
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-slate-900 dark:text-white">Classe: 6ème A</p>
          <p className="text-xs text-slate-500">ID Étudiant: #12345</p>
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

      {/* Grades & Homework */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Grades */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Mes Dernières Notes
          </h3>
          <div className="space-y-4">
            {recentGrades.map((grade, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <div className="flex items-center space-x-3">
                  <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{grade.subject}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{grade.date}</p>
                  </div>
                </div>
                <span className="font-bold text-lg text-green-600 dark:text-green-400">{grade.grade}</span>
              </div>
            ))}
          </div>
          <button className="mt-6 w-full py-2 rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 font-medium hover:bg-blue-500/20 transition-colors">
            Voir toutes mes notes
          </button>
        </motion.div>

        {/* Upcoming Homework */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Devoirs à Venir
          </h3>
          <div className="space-y-4">
            {upcomingHomework.map((homework, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <div className="flex items-center space-x-3">
                  <FileText className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{homework.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Pour le: {homework.dueDate}</p>
                  </div>
                </div>
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300">
                  {homework.status === 'pending' ? 'En attente' : 'Terminé'}
                </span>
              </div>
            ))}
          </div>
          <button className="mt-6 w-full py-2 rounded-xl bg-orange-500/10 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 font-medium hover:bg-orange-500/20 transition-colors">
            Voir tous les devoirs
          </button>
        </motion.div>
      </div>

      {/* Schedule & Notifications */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Mon Planning Aujourd\'hui
            </h3>
            <div className="space-y-4">
              {todaySchedule.map((course, index) => {
                const statusColors = {
                  completed: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
                  current: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
                  upcoming: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                };
                const statusIcons = {
                  completed: CheckCircle,
                  current: Calendar,
                  upcoming: AlertCircle
                };
                const StatusIcon = statusIcons[course.status];

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-xl border-l-4 ${course.status === 'current' 
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                        : course.status === 'completed'
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                        : 'border-slate-300 bg-slate-50 dark:bg-slate-700/50'}
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-bold text-slate-900 dark:text-white">
                            {course.time}
                          </span>
                          <StatusIcon className="w-4 h-4" />
                        </div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">
                          {course.subject} - {course.room}
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[course.status]}`}>
                        {course.status === 'completed' ? 'Terminé' : 
                         course.status === 'current' ? 'En cours' : 'À venir'}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Notifications Récentes
          </h3>
          <div className="space-y-4">
            {/* Placeholder for notifications */}
            <div className="flex items-start space-x-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <Bell className="w-5 h-5 text-violet-600 dark:text-violet-400" />
              <div className="flex-1">
                <p className="text-sm text-slate-900 dark:text-white font-medium">
                  Nouvelle annonce du professeur de Mathématiques.
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Il y a 1h
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <Award className="w-5 h-5 text-green-600 dark:text-green-400" />
              <div className="flex-1">
                <p className="text-sm text-slate-900 dark:text-white font-medium">
                  Votre moyenne générale a augmenté !
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Il y a 3h
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <div className="flex-1">
                <p className="text-sm text-slate-900 dark:text-white font-medium">
                  Rappel: Devoir de Français demain.
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Il y a 12h
                </p>
              </div>
            </div>
          </div>
          <button className="mt-6 w-full py-2 rounded-xl bg-violet-500/10 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400 font-medium hover:bg-violet-500/20 transition-colors">
            Voir toutes les notifications
          </button>
        </motion.div>
      </div>

      {/* Resources */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Ressources Pédagogiques
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <button className="p-4 rounded-2xl bg-blue-500/10 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 font-medium hover:bg-blue-500/20 transition-colors flex items-center justify-center space-x-2">
            <Library className="w-5 h-5" />
            <span>Bibliothèque de Cours</span>
          </button>
          <button className="p-4 rounded-2xl bg-green-500/10 text-green-600 dark:bg-green-900/30 dark:text-green-400 font-medium hover:bg-green-500/20 transition-colors flex items-center justify-center space-x-2">
            <BookOpen className="w-5 h-5" />
            <span>Manuels Numériques</span>
          </button>
          <button className="p-4 rounded-2xl bg-violet-500/10 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400 font-medium hover:bg-violet-500/20 transition-colors flex items-center justify-center space-x-2">
            <FileText className="w-5 h-5" />
            <span>Exercices Supplémentaires</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default StudentDashboard;
