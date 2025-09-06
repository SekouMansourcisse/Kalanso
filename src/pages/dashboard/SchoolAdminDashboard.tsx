import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  TrendingUp,
  Calendar,
  Bell,
  Award,
  DollarSign
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';
import Chart from '../../components/ui/Chart';

const SchoolAdminDashboard = () => {
  const schoolStats = [
    {
      title: 'Élèves Inscrits',
      value: '450',
      change: '+12',
      trend: 'up' as const,
      icon: Users,
      color: 'blue' as const
    },
    {
      title: 'Professeurs',
      value: '28',
      change: '+2',
      trend: 'up' as const,
      icon: GraduationCap,
      color: 'green' as const
    },
    {
      title: 'Moyenne Générale',
      value: '14.2/20',
      change: '+0.8',
      trend: 'up' as const,
      icon: Award,
      color: 'violet' as const
    },
    {
      title: 'Revenus Mensuel',
      value: '2.8M FCFA',
      change: '+15%',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'orange' as const
    }
  ];

  const recentActivities = [
    { type: 'inscription', message: 'Nouvel élève inscrit: Koffi Aya (6ème A)', time: '2h', icon: Users },
    { type: 'note', message: 'Notes de mathématiques saisies pour la 3ème B', time: '4h', icon: BookOpen },
    { type: 'absence', message: '3 absences signalées ce matin', time: '6h', icon: Calendar },
    { type: 'paiement', message: 'Paiement reçu: Famille Kouassi (450,000 FCFA)', time: '1j', icon: DollarSign }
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
            École Excellence Abidjan
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Tableau de bord directeur - Vue d'ensemble de l'établissement
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Bell className="w-6 h-6 text-slate-600 dark:text-slate-400" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-slate-900 dark:text-white">Dr. Aminata Traoré</p>
            <p className="text-xs text-slate-500">Directrice</p>
          </div>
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

      {/* Charts and Activities */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Performance Chart */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Performance des Classes
              </h3>
              <div className="flex items-center space-x-2 text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm font-medium">+5.2% ce trimestre</span>
              </div>
            </div>
            <Chart type="bar" data={[]} height={300} />
          </motion.div>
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
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium text-slate-900 dark:text-white">Nouvel Élève</span>
          </button>
          
          <button className="p-4 rounded-2xl bg-white/50 dark:bg-white/10 hover:bg-white/70 dark:hover:bg-white/20 transition-all duration-300 text-center group">
            <GraduationCap className="w-8 h-8 text-green-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium text-slate-900 dark:text-white">Ajouter Prof</span>
          </button>
          
          <button className="p-4 rounded-2xl bg-white/50 dark:bg-white/10 hover:bg-white/70 dark:hover:bg-white/20 transition-all duration-300 text-center group">
            <BookOpen className="w-8 h-8 text-violet-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium text-slate-900 dark:text-white">Voir Bulletins</span>
          </button>
          
          <button className="p-4 rounded-2xl bg-white/50 dark:bg-white/10 hover:bg-white/70 dark:hover:bg-white/20 transition-all duration-300 text-center group">
            <Calendar className="w-8 h-8 text-orange-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium text-slate-900 dark:text-white">Planning</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default SchoolAdminDashboard;