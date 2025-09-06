import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  School,
  UserCheck,
  FileText,
  CreditCard,
  Home,
  Bell,
  Award,
  MessageSquare,
  Library,
  Calculator
} from 'lucide-react';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Menu items par rôle
  const getMenuItems = () => {
    const role = user?.role || 'student';
    
    const menusByRole = {
      'super-admin': [
        {
          title: 'Tableau de Bord',
          icon: LayoutDashboard,
          path: '/dashboard/super-admin',
          badge: null
        },
        {
          title: 'Écoles',
          icon: School,
          path: '/dashboard/schools',
          badge: '156'
        },
        {
          title: 'Utilisateurs',
          icon: Users,
          path: '/dashboard/users',
          badge: '2,847'
        },
        {
          title: 'Abonnements',
          icon: CreditCard,
          path: '/dashboard/subscriptions',
          badge: '12'
        },
        {
          title: 'Analyses',
          icon: BarChart3,
          path: '/dashboard/analytics',
          badge: null
        },
        {
          title: 'Support',
          icon: MessageSquare,
          path: '/dashboard/support',
          badge: '24'
        },
        {
          title: 'Paramètres',
          icon: Settings,
          path: '/dashboard/settings',
          badge: null
        }
      ],
      'school-admin': [
        {
          title: 'Tableau de Bord',
          icon: LayoutDashboard,
          path: '/dashboard/school-admin',
          badge: null
        },
        {
          title: 'Élèves',
          icon: Users,
          path: '/dashboard/students',
          badge: '450'
        },
        {
          title: 'Professeurs',
          icon: GraduationCap,
          path: '/dashboard/teachers',
          badge: '28'
        },
        {
          title: 'Classes',
          icon: School,
          path: '/dashboard/classes',
          badge: null
        },
        {
          title: 'Notes & Bulletins',
          icon: FileText,
          path: '/dashboard/grades',
          badge: null
        },
        {
          title: 'Présences',
          icon: UserCheck,
          path: '/dashboard/attendance',
          badge: null
        },
        {
          title: 'Planning',
          icon: Calendar,
          path: '/dashboard/schedule',
          badge: null
        },
        {
          title: 'Paiements',
          icon: CreditCard,
          path: '/dashboard/payments',
          badge: '8'
        },
        {
          title: 'Rapports',
          icon: BarChart3,
          path: '/dashboard/reports',
          badge: null
        },
        {
          title: 'Paramètres',
          icon: Settings,
          path: '/dashboard/settings',
          badge: null
        }
      ],
      'teacher': [
        {
          title: 'Tableau de Bord',
          icon: LayoutDashboard,
          path: '/dashboard/teacher',
          badge: null
        },
        {
          title: 'Mes Classes',
          icon: School,
          path: '/dashboard/my-classes',
          badge: '6'
        },
        {
          title: 'Mes Élèves',
          icon: Users,
          path: '/dashboard/my-students',
          badge: '156'
        },
        {
          title: 'Saisie Notes',
          icon: BookOpen,
          path: '/dashboard/grades-entry',
          badge: null
        },
        {
          title: 'Présences',
          icon: UserCheck,
          path: '/dashboard/attendance',
          badge: null
        },
        {
          title: 'Planning',
          icon: Calendar,
          path: '/dashboard/schedule',
          badge: null
        },
        {
          title: 'Devoirs',
          icon: FileText,
          path: '/dashboard/homework',
          badge: '3'
        },
        {
          title: 'Ressources',
          icon: Library,
          path: '/dashboard/resources',
          badge: null
        },
        {
          title: 'Statistiques',
          icon: BarChart3,
          path: '/dashboard/stats',
          badge: null
        }
      ],
      'parent': [
        {
          title: 'Tableau de Bord',
          icon: LayoutDashboard,
          path: '/dashboard/parent',
          badge: null
        },
        {
          title: 'Mes Enfants',
          icon: Users,
          path: '/dashboard/children',
          badge: '2'
        },
        {
          title: 'Notes & Bulletins',
          icon: BookOpen,
          path: '/dashboard/grades',
          badge: null
        },
        {
          title: 'Présences',
          icon: UserCheck,
          path: '/dashboard/attendance',
          badge: null
        },
        {
          title: 'Planning',
          icon: Calendar,
          path: '/dashboard/schedule',
          badge: null
        },
        {
          title: 'Devoirs',
          icon: FileText,
          path: '/dashboard/homework',
          badge: '5'
        },
        {
          title: 'Paiements',
          icon: CreditCard,
          path: '/dashboard/payments',
          badge: null
        },
        {
          title: 'Messages',
          icon: MessageSquare,
          path: '/dashboard/messages',
          badge: '2'
        },
        {
          title: 'Paramètres',
          icon: Settings,
          path: '/dashboard/settings',
          badge: null
        }
      ],
      'student': [
        {
          title: 'Accueil',
          icon: Home,
          path: '/dashboard/student',
          badge: null
        },
        {
          title: 'Mes Notes',
          icon: BookOpen,
          path: '/dashboard/my-grades',
          badge: null
        },
        {
          title: 'Planning',
          icon: Calendar,
          path: '/dashboard/schedule',
          badge: null
        },
        {
          title: 'Devoirs',
          icon: FileText,
          path: '/dashboard/homework',
          badge: '3'
        },
        {
          title: 'Présences',
          icon: UserCheck,
          path: '/dashboard/attendance',
          badge: null
        },
        {
          title: 'Ressources',
          icon: Library,
          path: '/dashboard/resources',
          badge: null
        },
        {
          title: 'Calculatrice',
          icon: Calculator,
          path: '/dashboard/calculator',
          badge: null
        },
        {
          title: 'Récompenses',
          icon: Award,
          path: '/dashboard/rewards',
          badge: '2'
        },
        {
          title: 'Notifications',
          icon: Bell,
          path: '/dashboard/notifications',
          badge: '5'
        }
      ]
    };

    return menusByRole[role] || menusByRole.student;
  };

  const menuItems = getMenuItems();

  const getRoleInfo = () => {
    const role = user?.role || 'student';
    const roleLabels = {
      'super-admin': 'Super Admin',
      'school-admin': 'Directeur',
      'teacher': 'Professeur',
      'parent': 'Parent',
      'student': 'Élève'
    };
    return roleLabels[role];
  };

  return (
    <motion.div
      initial={{ x: -100 }}
      animate={{ x: 0 }}
      className={`relative ${
        isCollapsed ? 'w-20' : 'w-72'
      } bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 transition-all duration-300 ease-in-out`}
    >
      {/* Header */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center space-x-3"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                  Kalanso
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {getRoleInfo()}
                </p>
              </div>
            </motion.div>
          )}
          
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight className="w-5 h-5 text-slate-600 dark:text-slate-400" />
            ) : (
              <ChevronLeft className="w-5 h-5 text-slate-600 dark:text-slate-400" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`relative flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all duration-300 group ${
                isActive
                  ? 'bg-gradient-to-r from-blue-500/10 to-violet-500/10 text-blue-600 dark:text-blue-400'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-violet-600 rounded-r-full"
                />
              )}
              
              <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'} group-hover:scale-110 transition-transform`} />
              
              {!isCollapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between flex-1"
                >
                  <span className="font-medium">{item.title}</span>
                  {item.badge && (
                    <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                      isActive
                        ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </motion.div>
              )}

              {isCollapsed && item.badge && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      {!isCollapsed && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-6 left-4 right-4 p-4 rounded-2xl bg-gradient-to-br from-blue-500/10 to-violet-500/10 border border-blue-500/20"
        >
          <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
            {user?.role === 'super-admin' ? 'Support Admin' : 'Besoin d\'aide ?'}
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
            {user?.role === 'super-admin' ? 'Gérer les tickets support' : 'Consultez notre documentation'}
          </p>
          <button
            onClick={handleLogout}
            className="w-full py-2 px-4 rounded-xl bg-gradient-to-r from-red-500 to-pink-600 text-white text-sm font-medium hover:shadow-lg hover:shadow-red-500/25 transition-all duration-300"
          >
            Déconnexion
          </button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Sidebar;