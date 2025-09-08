import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FileText, Download, Eye, User, Award } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import DashboardCard from '../../components/ui/DashboardCard';

// --- Données pour la vue Admin/Professeur ---
const adminGradeStats = [
    { title: 'Moyenne Générale École', value: '13.8/20', change: '+0.2', trend: 'up', icon: Award, color: 'violet' },
    { title: 'Bulletins Générés', value: '450', change: '+50', trend: 'up', icon: FileText, color: 'green' },
];

// --- Données pour la vue Parent ---
const parentChildrenGrades = [
    {
        id: 1, name: 'Koffi Aya', class: '6ème A', overallAverage: 15.2,
        bulletins: [
            { period: 'Trimestre 1', average: 14.8, link: '#' },
            { period: 'Trimestre 2', average: 15.5, link: '#' },
        ]
    },
    {
        id: 2, name: 'Kouassi Marc', class: '3ème B', overallAverage: 13.8,
        bulletins: [
            { period: 'Trimestre 1', average: 13.0, link: '#' },
            { period: 'Trimestre 2', average: 14.1, link: '#' },
        ]
    }
];

// ===================================================================
// =                 VUE ADMIN / PROFESSEUR                        =
// ===================================================================
const AdminTeacherGradesView = () => (
    <>
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Gestion des Notes et Bulletins</h1>
                <p className="text-slate-600 dark:text-slate-400">Consultation et génération des documents scolaires.</p>
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <Download className="w-4 h-4" />
                <span>Exporter Tout</span>
            </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {adminGradeStats.map((stat, index) => (
                <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                    <DashboardCard {...stat} />
                </motion.div>
            ))}
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Générer les Bulletins</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="reportClass" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Classe</label>
                    <select id="reportClass" className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600">
                        <option>6ème A</option><option>3ème B</option><option>5ème C</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="reportPeriod" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Période</label>
                    <select id="reportPeriod" className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600">
                        <option>Trimestre 1</option><option>Trimestre 2</option><option>Trimestre 3</option>
                    </select>
                </div>
            </div>
            <button className="mt-6 w-full py-2 px-4 rounded-xl bg-gradient-to-r from-green-500 to-teal-600 text-white font-medium">Générer les Bulletins PDF</button>
        </div>
    </>
);

// ===================================================================
// =                         VUE PARENT                              =
// ===================================================================
const ParentGradesView = () => (
    <>
        <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Notes et Bulletins</h1>
            <p className="text-slate-600 dark:text-slate-400">Consultez les résultats et les bulletins de vos enfants.</p>
        </div>
        <div className="space-y-6">
            {parentChildrenGrades.map(child => (
                <div key={child.id} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2"><User className="w-6 h-6" /> <span>{child.name} - {child.class}</span></h3>
                        <span className="font-semibold text-lg text-blue-600 dark:text-blue-400">Moyenne Générale: {child.overallAverage}/20</span>
                    </div>
                    <div className="divide-y divide-slate-100 dark:divide-slate-700">
                        {child.bulletins.map(bulletin => (
                            <div key={bulletin.period} className="py-3 flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-slate-800 dark:text-white">{bulletin.period}</p>
                                    <p className="text-sm text-slate-500">Moyenne: {bulletin.average}/20</p>
                                </div>
                                <a href={bulletin.link} className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-500/10 text-blue-600 text-sm font-medium hover:bg-blue-500/20">
                                    <Download className="w-4 h-4" />
                                    <span>Télécharger Bulletin</span>
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    </>
);

// ===================================================================
// =                    COMPOSANT PRINCIPAL                          =
// ===================================================================
const GradesPage = () => {
  const { user } = useAuthStore();

  // Logique simple pour déterminer la vue. Peut être affinée.
  const viewRole = user?.role === 'parent' ? 'parent' : 'admin_teacher';

  return (
    <motion.div 
        className="space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        key={viewRole}
    >
      {viewRole === 'admin_teacher' && <AdminTeacherGradesView />}
      {viewRole === 'parent' && <ParentGradesView />}
    </motion.div>
  );
};

export default GradesPage;