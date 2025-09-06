import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  UserCheck,
  UserPlus,
  Download,
  Eye,
  School
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';

const UsersPage = () => {
  const userStats = [
    {
      title: 'Total Utilisateurs',
      value: '2,847',
      change: '+120',
      trend: 'up' as const,
      icon: Users,
      color: 'blue' as const
    },
    {
      title: 'Utilisateurs Actifs',
      value: '2,500',
      change: '+100',
      trend: 'up' as const,
      icon: UserCheck,
      color: 'green' as const
    },
    {
      title: 'Nouveaux Utilisateurs (Mois)',
      value: '150',
      change: '+25',
      trend: 'up' as const,
      icon: UserPlus,
      color: 'violet' as const
    },
    {
      title: 'Admins École',
      value: '120',
      change: '+5',
      trend: 'up' as const,
      icon: School,
      color: 'orange' as const
    }
  ];

  const usersData = [
    { id: 1, name: 'Dr. Aminata Traoré', email: 'aminata.t@ecole.ci', role: 'school-admin', status: 'active', lastLogin: '2h ago' },
    { id: 2, name: 'Prof. Ibrahim Koné', email: 'ibrahim.k@ecole.ci', role: 'teacher', status: 'active', lastLogin: '1h ago' },
    { id: 3, name: 'Famille Dupont', email: 'famille.d@mail.com', role: 'parent', status: 'active', lastLogin: '5h ago' },
    { id: 4, name: 'Koffi Aya', email: 'aya.k@student.ci', role: 'student', status: 'active', lastLogin: '30min ago' },
    { id: 5, name: 'Super Admin Kalanso', email: 'super@kalanso.com', role: 'super-admin', status: 'active', lastLogin: '10min ago' },
    { id: 6, name: 'Mme. Diallo', email: 'diallo.m@ecole.ci', role: 'teacher', status: 'inactive', lastLogin: '3d ago' },
    { id: 7, name: 'M. Kouassi', email: 'kouassi.m@parent.ci', role: 'parent', status: 'active', lastLogin: '1d ago' },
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
            Gestion des Utilisateurs
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Vue d'overview et administration de tous les utilisateurs de la plateforme
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Exporter CSV</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
            <UserPlus className="w-4 h-4" />
            <span>Ajouter Utilisateur</span>
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {userStats.map((stat, index) => (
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

      {/* Users Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Liste des Utilisateurs
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Nom</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Email</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Rôle</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Dernière Connexion</th>
                <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {usersData.map((user, index) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4 font-medium text-slate-900 dark:text-white">
                    {user.name}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {user.email}
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      user.role === 'super-admin'
                        ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                        : user.role === 'school-admin'
                        ? 'bg-violet-100 text-violet-700 dark:bg-violet-900 dark:text-violet-300'
                        : user.role === 'teacher'
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                        : user.role === 'parent'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                    }`}>
                      {user.role.replace('-', ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      user.status === 'active'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }`}>
                      {user.status === 'active' ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {user.lastLogin}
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

export default UsersPage;
