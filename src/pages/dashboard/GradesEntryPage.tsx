import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Save, Search } from 'lucide-react';

// Données statiques pour la démo
const demoClasses = {
  'Mathématiques - 5ème A': {
    evaluations: ['Devoir 1', 'Interrogation 1', 'Composition Trimestre 1'],
    students: [
      { id: 1, name: 'Kouassi Jean', grade: null },
      { id: 2, name: 'Bamba Aminata', grade: 15 },
      { id: 5, name: 'Ndiaye Moussa', grade: 9 },
    ]
  },
  'Physique-Chimie - 3ème B': {
    evaluations: ['TP 1', 'Devoir 2'],
    students: [
      { id: 3, name: 'Diop Alioune', grade: 11 },
      { id: 6, name: 'Cissé Fatou', grade: 18 },
    ]
  }
};

const GradesEntryPage = () => {
  const [selectedClass, setSelectedClass] = useState(Object.keys(demoClasses)[0]);
  const [selectedEval, setSelectedEval] = useState(demoClasses[selectedClass].evaluations[0]);
  const [studentGrades, setStudentGrades] = useState(demoClasses[selectedClass].students);

  const handleClassChange = (className) => {
    setSelectedClass(className);
    setSelectedEval(demoClasses[className].evaluations[0]);
    setStudentGrades(demoClasses[className].students);
  };

  const handleGradeChange = (studentId, grade) => {
    const updatedGrades = studentGrades.map(s => 
      s.id === studentId ? { ...s, grade: grade === '' ? null : parseFloat(grade) } : s
    );
    setStudentGrades(updatedGrades);
  };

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
            Saisie des Notes
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Entrez les notes des élèves par classe et par évaluation.
          </p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
          <Save className="w-4 h-4" />
          <span>Sauvegarder les Notes</span>
        </button>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700 flex items-center space-x-4"
      >
        <div>
            <label htmlFor="classSelect" className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Classe</label>
            <select
              id="classSelect"
              value={selectedClass}
              onChange={(e) => handleClassChange(e.target.value)}
              className="rounded-xl border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
            >
              {Object.keys(demoClasses).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
        </div>
        <div>
            <label htmlFor="evalSelect" className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Évaluation</label>
            <select
              id="evalSelect"
              value={selectedEval}
              onChange={(e) => setSelectedEval(e.target.value)}
              className="rounded-xl border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
            >
              {demoClasses[selectedClass].evaluations.map(e => <option key={e} value={e}>{e}</option>)}
            </select>
        </div>
      </motion.div>

      {/* Grades Entry Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Notes pour : <span className="text-blue-600 dark:text-blue-400">{selectedEval}</span>
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Nom de l'''Élève</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Note / 20</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {studentGrades.map((student, index) => (
                <motion.tr
                  key={student.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4 font-medium text-slate-900 dark:text-white">
                    {student.name}
                  </td>
                  <td className="py-4">
                    <input 
                        type="number"
                        min="0"
                        max="20"
                        step="0.5"
                        value={student.grade ?? ''}
                        onChange={(e) => handleGradeChange(student.id, e.target.value)}
                        className="w-24 rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                    />
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${student.grade !== null
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }`}>
                      {student.grade !== null ? 'Noté' : 'En attente'}
                    </span>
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

export default GradesEntryPage;
