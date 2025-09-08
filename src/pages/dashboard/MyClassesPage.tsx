import React from 'react';
import { motion } from 'framer-motion';
import { Book, Users, Calendar, PlusCircle } from 'lucide-react';

// Données statiques pour la démo
const demoClasses = [
  {
    id: 1,
    name: 'Mathématiques - 5ème A',
    students: 32,
    subject: 'Mathématiques',
    level: '5ème',
  },
  {
    id: 2,
    name: 'Physique-Chimie - 3ème B',
    students: 28,
    subject: 'Physique-Chimie',
    level: '3ème',
  },
  {
    id: 3,
    name: 'Histoire-Géo - 4ème C',
    students: 35,
    subject: 'Histoire-Géo',
    level: '4ème',
  },
    {
    id: 4,
    name: 'Anglais - Terminale A4',
    students: 25,
    subject: 'Anglais',
    level: 'Terminale',
  },
];

const MyClassesPage = () => {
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
            Mes Classes
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Gérez vos classes, les notes et les présences.
          </p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30">
          <PlusCircle className="w-4 h-4" />
          <span className="text-sm font-medium">Créer un cours</span>
        </button>
      </motion.div>

      {/* Grille des classes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {demoClasses.map((cls, index) => (
          <motion.div
            key={cls.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col"
          >
            <div className="flex-grow">
                <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 flex items-center justify-center">
                        <Book className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white">{cls.name}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{cls.subject}</p>
                    </div>
                </div>
                <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400 mb-6">
                    <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{cls.students} élèves</span>
                    </div>
                    <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{cls.level}</span>
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                 <button className="w-full py-2 px-4 rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300 text-sm font-medium hover:bg-blue-500/20 dark:hover:bg-blue-500/30 transition-all duration-300">
                    Gérer les Notes
                </button>
                <button className="w-full py-2 px-4 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-all duration-300">
                    Faire l'''Appel
                </button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default MyClassesPage;
