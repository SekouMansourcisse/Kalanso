import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, PlusCircle, Calendar, Tag, Filter, User, Upload } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

// --- Données pour la vue Professeur ---
const demoHomeworkTeacher = [
  {
    id: 1,
    title: 'Dissertation sur la Révolution Française',
    class: 'Histoire-Géo - 4ème C',
    dueDate: '2025-09-25',
    status: 'En cours'
  },
  {
    id: 2,
    title: 'Exercices 5 à 12 p.82 - Théorème de Pythagore',
    class: 'Mathématiques - 5ème A',
    dueDate: '2025-09-22',
    status: 'En cours'
  },
  {
    id: 3,
    title: 'Rapport de TP sur la dissection de la grenouille',
    class: 'Physique-Chimie - 3ème B',
    dueDate: '2025-09-20',
    status: 'Terminé'
  },
];

// --- Données pour la vue Parent ---
const demoHomeworkParent = [
    { id: 1, title: 'Exercices de géométrie', subject: 'Mathématiques', dueDate: '2025-09-25', status: 'Rendu', child: 'Koffi Aya' },
    { id: 2, title: 'Lire le chapitre 3', subject: 'Français', dueDate: '2025-09-28', status: 'En cours', child: 'Koffi Aya' },
    { id: 3, title: 'Rapport de laboratoire', subject: 'Physique-Chimie', dueDate: '2025-09-26', status: 'En cours', child: 'Kouassi Marc' },
];

// --- Données pour la vue Élève ---
const demoHomeworkStudent = [
    { id: 1, title: 'Exercices de géométrie', subject: 'Mathématiques', dueDate: '2025-09-25', status: 'Rendu' },
    { id: 2, title: 'Lire le chapitre 3', subject: 'Français', dueDate: '2025-09-28', status: 'À faire' },
    { id: 3, title: 'Rapport de laboratoire', subject: 'Physique-Chimie', dueDate: '2025-09-26', status: 'À faire' },
];

// ===================================================================
// =                       VUE PROFESSEUR                            =
// ===================================================================
const TeacherHomeworkView = () => {
  const [filter, setFilter] = useState('all');
  const filteredHomework = demoHomeworkTeacher.filter(hw => {
    if (filter === 'all') return true;
    if (filter === 'in_progress') return hw.status === 'En cours';
    if (filter === 'completed') return hw.status === 'Terminé';
    return true;
  });

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Gestion des Devoirs
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Créez et suivez les devoirs de vos classes.
          </p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
          <PlusCircle className="w-4 h-4" />
          <span>Donner un Devoir</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-2">
        <Filter className="w-5 h-5 text-slate-500" />
        <button onClick={() => setFilter('all')} className={`px-3 py-1 rounded-full text-sm font-medium ${filter === 'all' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>Tous</button>
        <button onClick={() => setFilter('in_progress')} className={`px-3 py-1 rounded-full text-sm font-medium ${filter === 'in_progress' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>En cours</button>
        <button onClick={() => setFilter('completed')} className={`px-3 py-1 rounded-full text-sm font-medium ${filter === 'completed' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>Terminé</button>
      </div>

      {/* Homework Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHomework.map((hw, index) => (
          <motion.div
            key={hw.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{hw.title}</h3>
                <div className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
                    <Tag className="w-4 h-4" />
                    <span>{hw.class}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
                    <Calendar className="w-4 h-4" />
                    <span>À rendre le {new Date(hw.dueDate).toLocaleDateString('fr-FR')}</span>
                </div>
                <div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${hw.status === 'En cours' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' : 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'}`}>
                      {hw.status}
                    </span>
                </div>
            </div>
            <div className="mt-6 flex space-x-2">
                 <button className="w-full py-2 px-4 rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300 text-sm font-medium hover:bg-blue-500/20 dark:hover:bg-blue-500/30 transition-all duration-300">
                    Voir les soumissions
                </button>
                <button className="py-2 px-4 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-all duration-300">
                    Modifier
                </button>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  )
}

// ===================================================================
// =                         VUE PARENT                              =
// ===================================================================
const ParentHomeworkView = () => {
    return (
        <>
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Devoirs des Enfants</h1>
                <p className="text-slate-600 dark:text-slate-400">Suivez les devoirs à faire et rendus par vos enfants.</p>
            </div>

            {/* Homework Table */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px]">
                        <thead>
                            <tr className="border-b border-slate-200 dark:border-slate-700">
                                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Enfant</th>
                                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Devoir</th>
                                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Matière</th>
                                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">À rendre le</th>
                                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {demoHomeworkParent.map((hw, index) => (
                                <motion.tr key={hw.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                    <td className="py-4 font-medium text-slate-900 dark:text-white flex items-center space-x-2"><User className="w-4 h-4 text-slate-500" /><span>{hw.child}</span></td>
                                    <td className="py-4 text-slate-800 dark:text-slate-200">{hw.title}</td>
                                    <td className="py-4 text-slate-600 dark:text-slate-400">{hw.subject}</td>
                                    <td className="py-4 text-slate-600 dark:text-slate-400">{new Date(hw.dueDate).toLocaleDateString('fr-FR')}</td>
                                    <td className="py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${hw.status === 'En cours' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                                            {hw.status}
                                        </span>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}

// ===================================================================
// =                         VUE ÉLÈVE                               =
// ===================================================================
const StudentHomeworkView = () => (
    <>
        <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Mes Devoirs</h1>
            <p className="text-slate-600 dark:text-slate-400">Retrouve ici tous tes devoirs à faire et rendus.</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                    <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-700">
                            <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Matière</th>
                            <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Titre</th>
                            <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">À rendre le</th>
                            <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
                            <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {demoHomeworkStudent.map((hw, index) => (
                            <motion.tr key={hw.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                                <td className="py-4 font-medium text-slate-800 dark:text-white">{hw.subject}</td>
                                <td className="py-4 text-slate-600 dark:text-slate-300">{hw.title}</td>
                                <td className="py-4 text-slate-600 dark:text-slate-300">{new Date(hw.dueDate).toLocaleDateString('fr-FR')}</td>
                                <td className="py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${hw.status === 'À faire' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                                        {hw.status}
                                    </span>
                                </td>
                                <td className="py-4 text-right">
                                    {hw.status === 'À faire' && 
                                        <button className="flex items-center space-x-2 px-3 py-1 rounded-lg bg-blue-500/10 text-blue-600 text-sm font-medium hover:bg-blue-500/20">
                                            <Upload className="w-4 h-4" />
                                            <span>Soumettre</span>
                                        </button>}
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </>
);

// ===================================================================
// =                    COMPOSANT PRINCIPAL                          =
// ===================================================================
const HomeworkPage = () => {
  const { user } = useAuthStore();

  // Pour la démo, on simplifie. Dans une vraie app, le rôle viendrait du store.
  const role = user?.role || 'student'; 

  return (
    <motion.div 
        className="space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        key={role}
    >
      {role === 'teacher' && <TeacherHomeworkView />}
      {role === 'parent' && <ParentHomeworkView />}
      {role === 'student' && <StudentHomeworkView />}
    </motion.div>
  );
};

export default HomeworkPage;