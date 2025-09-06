import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  BookOpen, 
  Calendar, 
  Award,
  Clock,
  TrendingUp,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';
import Chart from '../../components/ui/Chart';

const TeacherDashboard = () => {
  const teacherStats = [
    {
      title: 'Mes Élèves',
      value: '156',
      change: '+8',
      trend: 'up' as const,
      icon: Users,
      color: 'blue' as const
    },
    {
      title: 'Classes',
      value: '6',
      change: '+1',
      trend: 'up' as const,
      icon: BookOpen,
      color: 'green' as const
    },
    {
      title: 'Moyenne Classe',
      value: '13.8/20',
      change: '+1.2',
      trend: 'up' as const,
      icon: Award,
      color: 'violet' as const
    },
    {
      title: 'Heures/Semaine',
      value: '18h',
      change: '0',
      trend: 'up' as const,
      icon: Clock,
      color: 'orange' as const
    }
  ];

  const myClasses = [
    { name: '3ème A', students: 28, average: 14.2, subject: 'Mathématiques', nextCourse: 'Aujourd\'hui 10h' },
    { name: '3ème B', students: 26, average: 13.8, subject: 'Mathématiques', nextCourse: 'Aujourd\'hui 14h' },
    { name: '2nde C', students: 32, average: 12.9, subject: 'Mathématiques', nextCourse: 'Demain 8h' },
    { name: '2nde D', students: 30, average: 13.5, subject: 'Mathématiques', nextCourse: 'Demain 10h' }
  ];

  const todaySchedule = [
    { time: '08:00', class: '3ème A', subject: 'Mathématiques', room: 'Salle 12', status: 'completed' },
    { time: '10:00', class: '3ème B', subject: 'Mathématiques', room: 'Salle 12', status: 'current' },
    { time: '14:00', class: '2nde C', subject: 'Mathématiques', room: 'Salle 15', status: 'upcoming' },
    { time: '16:00', class: '2nde D', subject: 'Mathématiques', room: 'Salle 15', status: 'upcoming' }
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
            Bonjour Prof. Ibrahim Koné
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Professeur de Mathématiques - École Excellence Abidjan
          </p>
        </div>
        
        <div className="text-right">
          <p className="text-sm font-medium text-slate-900 dark:text-white">Aujourd'hui</p>
          <p className="text-xs text-slate-500">Lundi 15 Janvier 2024</p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {teacherStats.map((stat, index) => (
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

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* My Classes */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Mes Classes
              </h3>
              <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm transition-colors">
                Voir tout
              </button>
            </div>

            <div className="grid gap-4">
              {myClasses.map((classItem, index) => (
                <motion.div
                  key={classItem.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-2xl bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-700 dark:to-blue-900/20 border border-slate-200 dark:border-slate-600 hover:shadow-lg transition-all duration-300 group cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white">
                          {classItem.name}
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {classItem.students} élèves • Moyenne: {classItem.average}/20
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                        {classItem.nextCourse}
                      </p>
                      <p className="text-xs text-slate-500">
                        Prochain cours
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Today's Schedule */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Planning Aujourd'hui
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
                current: Clock,
                upcoming: AlertCircle
              };
              
              const StatusIcon = statusIcons[course.status];
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-xl border-l-4 ${
                    course.status === 'current' 
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                      : course.status === 'completed'
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                      : 'border-slate-300 bg-slate-50 dark:bg-slate-700/50'
                  }`}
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
                        {course.class} - {course.subject}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {course.room}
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

      {/* Performance Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            Évolution des Moyennes par Classe
          </h3>
          <div className="flex items-center space-x-2 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">Progression générale</span>
          </div>
        </div>
        <Chart type="line" data={[]} height={300} />
      </motion.div>
    </div>
  );
};

export default TeacherDashboard;