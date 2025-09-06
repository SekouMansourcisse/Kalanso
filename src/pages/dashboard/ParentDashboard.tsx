import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  BookOpen,
  Calendar,
  CreditCard,
  MessageSquare,
  Bell,
  Award,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';
import Chart from '../../components/ui/Chart';

const ParentDashboard = () => {
  const parentStats = [
    {
      title: 'Mes Enfants',
      value: '2',
      change: '+0',
      trend: 'up' as const,
      icon: Users,
      color: 'blue' as const
    },
    {
      title: 'Moyenne Générale',
      value: '14.5/20',
      change: '+0.3',
      trend: 'up' as const,
      icon: Award,
      color: 'green' as const
    },
    {
      title: 'Devoirs en Attente',
      value: '3',
      change: '-1',
      trend: 'down' as const,
      icon: BookOpen,
      color: 'orange' as const
    },
    {
      title: 'Notifications',
      value: '5',
      change: '+2',
      trend: 'up' as const,
      icon: Bell,
      color: 'violet' as const
    }
  ];

  const childrenData = [
    {
      id: 1,
      name: 'Koffi Aya',
      class: '6ème A',
      avgGrade: '15.2/20',
      recentGrades: [
        { subject: 'Maths', grade: '16/20' },
        { subject: 'Français', grade: '14/20' },
      ],
      upcomingSchedule: [
        { time: '10:00', subject: 'Sciences', room: 'Salle 5' },
        { time: '14:00', subject: 'Anglais', room: 'Salle 8' },
      ]
    },
    {
      id: 2,
      name: 'Kouassi Marc',
      class: '3ème B',
      avgGrade: '13.8/20',
      recentGrades: [
        { subject: 'Physique', grade: '12/20' },
        { subject: 'Histoire', grade: '15/20' },
      ],
      upcomingSchedule: [
        { time: '09:00', subject: 'Chimie', room: 'Labo' },
        { time: '11:00', subject: 'Sport', room: 'Gymnase' },
      ]
    }
  ];

  const recentActivities = [
    { type: 'note', message: 'Nouvelle note de Mathématiques pour Koffi Aya', time: '2h', icon: BookOpen },
    { type: 'absence', message: 'Absence de Kouassi Marc signalée', time: '4h', icon: Calendar },
    { type: 'paiement', message: 'Rappel de paiement pour le mois de Mars', time: '1j', icon: CreditCard },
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
            Bonjour Famille Dupont
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Tableau de bord parental - Suivez le parcours de vos enfants
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-slate-900 dark:text-white">Dernière connexion</p>
          <p className="text-xs text-slate-500">Aujourd'hui 10:30</p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {parentStats.map((stat, index) => (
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

      {/* Children Overview & Recent Activities */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {childrenData.map((child, childIndex) => (
            <motion.div
              key={child.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: childIndex * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {child.name} ({child.class})
                </h3>
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                  Moyenne: {child.avgGrade}
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Recent Grades */}
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Dernières Notes</h4>
                  <div className="space-y-2">
                    {child.recentGrades.map((grade, index) => (
                      <div key={index} className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                        <span>{grade.subject}</span>
                        <span className="font-medium text-slate-900 dark:text-white">{grade.grade}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Upcoming Schedule */}
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Prochainement</h4>
                  <div className="space-y-2">
                    {child.upcomingSchedule.map((item, index) => (
                      <div key={index} className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                        <span>{item.time} - {item.subject}</span>
                        <span>{item.room}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Activités Récentes
          </h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                    <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-900 dark:text-white font-medium">
                      {activity.message}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Il y a {activity.time}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-500/10 to-violet-500/10 backdrop-blur-xl border border-blue-500/20 rounded-3xl p-6"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Actions Rapides
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 rounded-2xl bg-white/50 dark:bg-white/10 hover:bg-white/70 dark:hover:bg-white/20 transition-all duration-300 text-center group">
            <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium text-slate-900 dark:text-white">Voir Notes</span>
          </button>
          <button className="p-4 rounded-2xl bg-white/50 dark:bg-white/10 hover:bg-white/70 dark:hover:bg-white/20 transition-all duration-300 text-center group">
            <Calendar className="w-8 h-8 text-green-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium text-slate-900 dark:text-white">Planning</span>
          </button>
          <button className="p-4 rounded-2xl bg-white/50 dark:bg-white/10 hover:bg-white/70 dark:hover:bg-white/20 transition-all duration-300 text-center group">
            <CreditCard className="w-8 h-8 text-violet-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium text-slate-900 dark:text-white">Paiements</span>
          </button>
          <button className="p-4 rounded-2xl bg-white/50 dark:bg-white/10 hover:bg-white/70 dark:hover:bg-white/20 transition-all duration-300 text-center group">
            <MessageSquare className="w-8 h-8 text-orange-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium text-slate-900 dark:text-white">Contacter</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ParentDashboard;
