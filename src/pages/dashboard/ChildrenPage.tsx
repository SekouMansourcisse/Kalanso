import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, UserCheck, FileText, MessageSquare, BarChart2 } from 'lucide-react';

// Données statiques pour la démo
const demoChildrenData = [
  {
    id: 1,
    name: 'Koffi Aya',
    class: '6ème A',
    avatar: 'https://i.pravatar.cc/150?u=1',
    mainTeacher: 'Mme. Cissé',
    grades: [
      { subject: 'Mathématiques', grade: '16/20', appreciation: 'Excellent travail !' },
      { subject: 'Français', grade: '14/20', appreciation: 'Bon trimestre.' },
      { subject: 'Histoire', grade: '15/20', appreciation: 'Très intéressée.' },
    ],
    attendance: [
      { date: '2025-09-10', status: 'Présente' },
      { date: '2025-09-11', status: 'Présente' },
      { date: '2025-09-12', status: 'Absente (justifiée)', reason: 'Rendez-vous médical' },
    ],
    homework: [
        { title: 'Exercices de géométrie', subject: 'Mathématiques', dueDate: '2025-09-25', status: 'Rendu' },
        { title: 'Lire le chapitre 3', subject: 'Français', dueDate: '2025-09-28', status: 'En cours' },
    ]
  },
  {
    id: 2,
    name: 'Kouassi Marc',
    class: '3ème B',
    avatar: 'https://i.pravatar.cc/150?u=2',
    mainTeacher: 'M. Koné',
    grades: [
        { subject: 'Physique-Chimie', grade: '12/20', appreciation: 'Peut mieux faire.' },
        { subject: 'Anglais', grade: '13/20', appreciation: 'Participation active.' },
        { subject: 'SVT', grade: '14/20', appreciation: 'Bonnes observations.' },
    ],
    attendance: [
        { date: '2025-09-10', status: 'Présent' },
        { date: '2025-09-11', status: 'En retard (5min)' },
        { date: '2025-09-12', status: 'Présent' },
    ],
    homework: [
        { title: 'Rapport de laboratoire', subject: 'Physique-Chimie', dueDate: '2025-09-26', status: 'En cours' },
    ]
  }
];

const ChildDetailCard = ({ child }) => {
    const [activeTab, setActiveTab] = useState('grades');

    const renderTabContent = () => {
        switch(activeTab) {
            case 'grades':
                return <div className="space-y-2">{child.grades.map(g => <div key={g.subject} className="flex justify-between p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"><span className="font-medium">{g.subject}</span><span className="font-bold">{g.grade}</span></div>)}</div>;
            case 'attendance':
                return <div className="space-y-2">{child.attendance.map(a => <div key={a.date} className="flex justify-between p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"><span>{new Date(a.date).toLocaleDateString('fr-FR')}</span><span className={a.status !== 'Présent' && a.status !== 'Présente' ? 'text-orange-500 font-bold' : ''}>{a.status}</span></div>)}</div>;
            case 'homework':
                return <div className="space-y-2">{child.homework.map(h => <div key={h.title} className="flex justify-between p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"><span>{h.title}</span><span className={h.status === 'En cours' ? 'text-blue-500' : 'text-green-500'}>{h.status}</span></div>)}</div>;
            default: return null;
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
        >
            <div className="flex items-center space-x-4 mb-6">
                <img src={child.avatar} alt={child.name} className="w-20 h-20 rounded-full object-cover border-4 border-slate-200 dark:border-slate-700" />
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{child.name}</h2>
                    <p className="text-slate-600 dark:text-slate-400">{child.class} - Prof. principal: {child.mainTeacher}</p>
                </div>
            </div>

            <div className="flex space-x-2 border-b border-slate-200 dark:border-slate-700 mb-4">
                <button onClick={() => setActiveTab('grades')} className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'grades' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}>Notes</button>
                <button onClick={() => setActiveTab('attendance')} className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'attendance' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}>Assiduité</button>
                <button onClick={() => setActiveTab('homework')} className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'homework' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}>Devoirs</button>
            </div>

            <div>{renderTabContent()}</div>

            <button className="mt-6 w-full py-2 px-4 rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300 text-sm font-medium hover:bg-blue-500/20 dark:hover:bg-blue-500/30 transition-all duration-300 flex items-center justify-center space-x-2">
                <MessageSquare className="w-4 h-4" />
                <span>Contacter {child.mainTeacher}</span>
            </button>
        </motion.div>
    )
}

const ChildrenPage = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Mes Enfants
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Consultez le profil détaillé de chaque enfant.
          </p>
        </div>
      </motion.div>

      <div className="space-y-8">
        {demoChildrenData.map((child, index) => (
            <ChildDetailCard key={child.id} child={child} />
        ))}
      </div>
    </div>
  );
};

export default ChildrenPage;
