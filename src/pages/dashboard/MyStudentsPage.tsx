import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Download, Search, Eye } from 'lucide-react';

// Données statiques pour la démo
const demoStudents = [
  { id: 1, name: 'Kouassi Jean', class: 'Mathématiques - 5ème A', average: 14.5, parentContact: 'parent.kouassi@email.com', avatar: '/avatars/avatar-1.png' },
  { id: 2, name: 'Bamba Aminata', class: 'Mathématiques - 5ème A', average: 16.2, parentContact: 'parent.bamba@email.com', avatar: '/avatars/avatar-2.png' },
  { id: 3, name: 'Diop Alioune', class: 'Physique-Chimie - 3ème B', average: 12.0, parentContact: 'parent.diop@email.com', avatar: '/avatars/avatar-3.png' },
  { id: 4, name: 'Sow Aïssatou', class: 'Histoire-Géo - 4ème C', average: 17.8, parentContact: 'parent.sow@email.com', avatar: '/avatars/avatar-4.png' },
  { id: 5, name: 'Ndiaye Moussa', class: 'Mathématiques - 5ème A', average: 11.5, parentContact: 'parent.ndiaye@email.com', avatar: '/avatars/avatar-5.png' },
  { id: 6, name: 'Cissé Fatou', class: 'Physique-Chimie - 3ème B', average: 15.1, parentContact: 'parent.cisse@email.com', avatar: '/avatars/avatar-6.png' },
];

const MyStudentsPage = () => {
  const [selectedClass, setSelectedClass] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = demoStudents
    .filter(student => selectedClass === 'all' || student.class === selectedClass)
    .filter(student => student.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const classes = ['all', ...new Set(demoStudents.map(s => s.class))];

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
            Mes Élèves
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Consultez la liste de vos élèves par classe.
          </p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
          <Download className="w-4 h-4" />
          <span className="text-sm font-medium">Exporter la Liste</span>
        </button>
      </motion.div>

      {/* Filters and Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
      >
        <div className="flex items-center space-x-4">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                    type="text"
                    placeholder="Rechercher un élève..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 w-64 rounded-xl border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                />
            </div>
            <div>
                <select
                  id="classFilter"
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="rounded-xl border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                >
                  {classes.map(c => <option key={c} value={c}>{c === 'all' ? 'Toutes les classes' : c}</option>)}
                </select>
            </div>
        </div>
      </motion.div>

      {/* Students Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Nom de l'''Élève</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Classe</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Moyenne</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Contact Parent</th>
                <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredStudents.map((student, index) => (
                <motion.tr
                  key={student.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4 font-medium text-slate-900 dark:text-white flex items-center space-x-3">
                    <img src={`https://i.pravatar.cc/40?u=${student.id}`} alt={student.name} className="w-10 h-10 rounded-full object-cover" />
                    <span>{student.name}</span>
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {student.class}
                  </td>
                  <td className={`py-4 font-bold ${student.average >= 12 ? 'text-green-600' : student.average >= 10 ? 'text-orange-500' : 'text-red-600'}`}>
                    {student.average.toFixed(2)}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {student.parentContact}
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

export default MyStudentsPage;
