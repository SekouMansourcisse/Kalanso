import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Book, TrendingUp, TrendingDown, ChevronsUpDown } from 'lucide-react';

// Données statiques pour la démo
const subjectSummaries = [
    { subject: 'Mathématiques', average: 16.5, trend: 'up' },
    { subject: 'Français', average: 14.0, trend: 'down' },
    { subject: 'Histoire-Géo', average: 15.5, trend: 'up' },
    { subject: 'Physique-Chimie', average: 12.5, trend: 'up' },
    { subject: 'Anglais', average: 17.0, trend: 'up' },
];

const detailedGrades = [
    { date: '2025-09-10', subject: 'Mathématiques', type: 'Interrogation 1', grade: '16/20' },
    { date: '2025-09-09', subject: 'Français', type: 'Dictée', grade: '14/20' },
    { date: '2025-09-08', subject: 'Histoire-Géo', type: 'Exposé', grade: '15/20' },
    { date: '2025-09-07', subject: 'Physique-Chimie', type: 'TP Noté', grade: '11/20' },
    { date: '2025-09-06', subject: 'Anglais', type: 'Oral', grade: '17/20' },
    { date: '2025-09-05', subject: 'Mathématiques', type: 'Devoir 1', grade: '17/20' },
];

const MyGradesPage = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Mes Notes et Résultats</h1>
        <p className="text-slate-600 dark:text-slate-400">Consultez vos performances académiques.</p>
      </motion.div>

      {/* Subject Summaries */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {subjectSummaries.map((s, i) => (
            <motion.div key={s.subject} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 text-center">
                <h3 className="font-semibold text-slate-800 dark:text-white">{s.subject}</h3>
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 my-2">{s.average}</p>
                <div className={`flex items-center justify-center space-x-1 text-sm ${s.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                    {s.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    <span>Tendance</span>
                </div>
            </motion.div>
        ))}
      </motion.div>

      {/* Detailed Grades Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Historique des Notes</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400 flex items-center space-x-1 cursor-pointer"><span>Date</span> <ChevronsUpDown className="w-4 h-4" /></th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Matière</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Type d'évaluation</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {detailedGrades.map((grade, index) => (
                <motion.tr key={index} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                  <td className="py-4 text-slate-600 dark:text-slate-400">{new Date(grade.date).toLocaleDateString('fr-FR')}</td>
                  <td className="py-4 font-medium text-slate-800 dark:text-white">{grade.subject}</td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">{grade.type}</td>
                  <td className="py-4 font-bold text-lg text-blue-600 dark:text-blue-400">{grade.grade}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default MyGradesPage;
