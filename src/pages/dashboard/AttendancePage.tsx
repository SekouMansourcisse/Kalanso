import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCheck, UserX, Calendar, Download, User, Check, X } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

// --- Données pour la vue Professeur/Admin ---
const classStudentList = {
    'Mathématiques - 5ème A': [
        { id: 1, name: 'Kouassi Jean', status: 'present' },
        { id: 2, name: 'Bamba Aminata', status: 'present' },
        { id: 5, name: 'Ndiaye Moussa', status: 'absent' },
    ],
    'Physique-Chimie - 3ème B': [
        { id: 3, name: 'Diop Alioune', status: 'late' },
        { id: 6, name: 'Cissé Fatou', status: 'present' },
    ]
};

// --- Données pour la vue Parent ---
const parentChildrenAttendance = [
    {
        id: 1, name: 'Koffi Aya', class: '6ème A', attendanceRate: 98,
        history: [
            { date: '2025-09-12', status: 'Absente', reason: 'Rendez-vous médical' },
            { date: '2025-09-11', status: 'Présente' },
            { date: '2025-09-10', status: 'Présente' },
        ]
    },
    {
        id: 2, name: 'Kouassi Marc', class: '3ème B', attendanceRate: 95,
        history: [
            { date: '2025-09-12', status: 'Présent' },
            { date: '2025-09-11', status: 'En retard', reason: '5 minutes' },
            { date: '2025-09-10', status: 'Présent' },
        ]
    }
];

// --- Données pour la vue Élève ---
const studentAttendanceHistory = [
    { date: '2025-09-12', status: 'Présent', subject: 'Mathématiques' },
    { date: '2025-09-11', status: 'Présent', subject: 'Français' },
    { date: '2025-09-10', status: 'Absent', subject: 'Physique', reason: 'Maladie' },
    { date: '2025-09-09', status: 'Présent', subject: 'Histoire' },
    { date: '2025-09-08', status: 'En retard', subject: 'Anglais', reason: 'Trafic' },
];

// ===================================================================
// =                 VUE ADMIN / PROFESSEUR                        =
// ===================================================================
const TeacherAdminAttendanceView = () => {
    const [selectedClass, setSelectedClass] = useState(Object.keys(classStudentList)[0]);
    return (
        <>
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Faire l'Appel</h1>
                    <p className="text-slate-600 dark:text-slate-400">Sélectionnez une classe pour commencer.</p>
                </div>
                <select onChange={(e) => setSelectedClass(e.target.value)} value={selectedClass} className="rounded-xl border-slate-300 dark:bg-slate-700 dark:border-slate-600">
                    {Object.keys(classStudentList).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Liste des élèves - {selectedClass}</h3>
                <div className="divide-y divide-slate-100 dark:divide-slate-700">
                    {classStudentList[selectedClass].map(student => (
                        <div key={student.id} className="py-3 flex items-center justify-between">
                            <p className="font-medium text-slate-800 dark:text-white">{student.name}</p>
                            <div className="flex space-x-2">
                                <button className={`px-3 py-1 rounded-full text-sm ${student.status === 'present' ? 'bg-green-500 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Présent</button>
                                <button className={`px-3 py-1 rounded-full text-sm ${student.status === 'absent' ? 'bg-red-500 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Absent</button>
                                <button className={`px-3 py-1 rounded-full text-sm ${student.status === 'late' ? 'bg-yellow-500 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>En retard</button>
                            </div>
                        </div>
                    ))}
                </div>
                <button className="mt-6 w-full py-2 px-4 rounded-xl bg-blue-600 text-white font-medium">Valider la feuille d'appel</button>
            </div>
        </>
    )
};

// ===================================================================
// =                         VUE PARENT                              =
// ===================================================================
const ParentAttendanceView = () => (
    <>
        <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Assiduité des Enfants</h1>
            <p className="text-slate-600 dark:text-slate-400">Consultez l'historique de présence de vos enfants.</p>
        </div>
        <div className="space-y-6">
            {parentChildrenAttendance.map(child => (
                <div key={child.id} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2"><User className="w-6 h-6" /> <span>{child.name} - {child.class}</span></h3>
                        <span className="font-semibold text-lg text-green-600 dark:text-green-400">{child.attendanceRate}% de présence</span>
                    </div>
                    <div className="divide-y divide-slate-100 dark:divide-slate-700">
                        {child.history.map(item => (
                            <div key={item.date} className="py-3 flex items-center justify-between">
                                <p className="font-medium text-slate-800 dark:text-white">{new Date(item.date).toLocaleDateString('fr-FR', {weekday: 'long', day: 'numeric', month: 'long'})}</p>
                                <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${item.status === 'Présente' || item.status === 'Présent' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {item.status === 'Présente' || item.status === 'Présent' ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                                    <span>{item.status}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    </>
);

// ===================================================================
// =                         VUE ÉLÈVE                               =
// ===================================================================
const StudentAttendanceView = () => (
    <>
        <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Mon Assiduité</h1>
            <p className="text-slate-600 dark:text-slate-400">Consultez votre historique de présence et d'absences.</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                    <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-700">
                            <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Date</th>
                            <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Matière</th>
                            <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
                            <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Raison</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {studentAttendanceHistory.map((record, index) => (
                            <motion.tr key={index} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                                <td className="py-4 font-medium text-slate-800 dark:text-white">{new Date(record.date).toLocaleDateString('fr-FR')}</td>
                                <td className="py-4 text-slate-600 dark:text-slate-300">{record.subject}</td>
                                <td className="py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${record.status === 'Présent' ? 'bg-green-100 text-green-700' : record.status === 'Présente' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {record.status}
                                    </span>
                                </td>
                                <td className="py-4 text-slate-600 dark:text-slate-300">{record.reason || '---'}</td>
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
const AttendancePage = () => {
  const { user } = useAuthStore();
  
  let viewRole = 'admin_teacher'; // Default view
  if (user?.role === 'parent') viewRole = 'parent';
  if (user?.role === 'student') viewRole = 'student';

  return (
    <motion.div 
        className="space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        key={viewRole}
    >
      {viewRole === 'admin_teacher' && <TeacherAdminAttendanceView />}
      {viewRole === 'parent' && <ParentAttendanceView />}
      {viewRole === 'student' && <StudentAttendanceView />}
    </motion.div>
  );
};

export default AttendancePage;
