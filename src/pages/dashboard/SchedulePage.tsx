import React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  BookOpen,
  Download,
  PlusCircle,
  Eye,
  School
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';

const SchedulePage = () => {
  const scheduleStats = [
    {
      title: 'Événements (Mois)',
      value: '60',
      change: '+5',
      trend: 'up' as const,
      icon: Calendar,
      color: 'blue' as const
    },
    {
      title: 'Cours Planifiés (Semaine)',
      value: '150',
      change: '0',
      trend: 'up' as const,
      icon: BookOpen,
      color: 'green' as const
    },
    {
      title: 'Salles Occupées',
      value: '10',
      change: '-2',
      trend: 'down' as const,
      icon: School, // Assuming School icon is appropriate for rooms
      color: 'violet' as const
    },
    {
      title: 'Prochains Examens',
      value: '5',
      change: '+1',
      trend: 'up' as const,
      icon: Eye, // Or a more specific icon for exams
      color: 'orange' as const
    }
  ];

  const todayEvents = [
    { id: 1, time: '08:00 - 09:00', title: 'Cours de Mathématiques', class: '6ème A', room: 'Salle 12' },
    { id: 2, time: '09:00 - 10:00', title: 'Réunion Professeurs', class: 'N/A', room: 'Salle des Profs' },
    { id: 3, time: '10:30 - 11:30', title: 'Cours de Français', class: '3ème B', room: 'Salle 15' },
    { id: 4, time: '14:00 - 15:00', title: 'Activité Sportive', class: '5ème C', room: 'Gymnase' },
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
            Gestion du Planning
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Administration et visualisation des emplois du temps et événements
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Exporter Planning</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
            <PlusCircle className="w-4 h-4" />
            <span>Ajouter Événement</span>
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {scheduleStats.map((stat, index) => (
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

      {/* Today's Schedule */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Planning du Jour
        </h3>
        <div className="space-y-4">
          {todayEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start space-x-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-900 dark:text-white font-medium">
                  {event.time} - {event.title}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {event.class !== 'N/A' ? `Classe: ${event.class} - ` : ''}Salle: {event.room}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        <button className="mt-6 w-full py-2 rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 font-medium hover:bg-blue-500/20 transition-colors">
          Voir le planning complet
        </button>
      </motion.div>
    </div>
  );
};

export default SchedulePage;
