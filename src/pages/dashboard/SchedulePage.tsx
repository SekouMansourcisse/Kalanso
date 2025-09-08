import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, BookOpen } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

// --- Données pour la vue Parent ---
const parentChildrenSchedule = {
    'Lundi': [
        { time: '08:00', subject: 'Maths', child: 'Koffi Aya', color: 'bg-blue-500' },
        { time: '10:00', subject: 'Physique', child: 'Kouassi Marc', color: 'bg-violet-500' },
    ],
    'Mardi': [
        { time: '09:00', subject: 'Français', child: 'Koffi Aya', color: 'bg-blue-500' },
        { time: '11:00', subject: 'Anglais', child: 'Kouassi Marc', color: 'bg-violet-500' },
    ],
    'Mercredi': [
        { time: '10:00', subject: 'Sport', child: 'Koffi Aya', color: 'bg-green-500' },
        { time: '10:00', subject: 'Sport', child: 'Kouassi Marc', color: 'bg-green-500' },
    ],
    'Jeudi': [
        { time: '14:00', subject: 'Histoire', child: 'Koffi Aya', color: 'bg-blue-500' },
    ],
    'Vendredi': [
        { time: '08:00', subject: 'SVT', child: 'Kouassi Marc', color: 'bg-violet-500' },
    ]
};

// --- Données pour la vue Professeur/Admin ---
const teacherAdminSchedule = {
    'Lundi': [{ time: '08:00', subject: 'Maths', class: '6ème A' }, { time: '10:00', subject: 'Physique', class: '3ème B' }],
    'Mardi': [{ time: '09:00', subject: 'Français', class: '6ème A' }],
    'Mercredi': [],
    'Jeudi': [{ time: '14:00', subject: 'Histoire', class: '4ème C' }],
    'Vendredi': [{ time: '08:00', subject: 'SVT', class: '3ème B' }]
};

// --- Données pour la vue Élève ---
const studentSchedule = {
    'Lundi': [{ time: '08:00', subject: 'Maths', room: 'Salle 12' }, { time: '09:00', subject: 'Français', room: 'Salle 15' }],
    'Mardi': [{ time: '11:00', subject: 'Histoire', room: 'Salle 10' }],
    'Mercredi': [{ time: '10:00', subject: 'Sport', room: 'Gymnase' }],
    'Jeudi': [],
    'Vendredi': [{ time: '14:00', subject: 'Anglais', room: 'Salle 8' }]
};

const daysOfWeek = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];

// ===================================================================
// =                 VUE ADMIN / PROFESSEUR                        =
// ===================================================================
const TeacherAdminScheduleView = () => (
    <>
        <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Planning Général</h1>
            <p className="text-slate-600 dark:text-slate-400">Vue d'ensemble de l'emploi du temps de l'établissement.</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
            <div className="grid grid-cols-5 gap-2 h-[60vh]">
                {daysOfWeek.map(day => (
                    <div key={day} className="border-r border-slate-100 dark:border-slate-700 px-2">
                        <h4 className="text-center font-bold mb-4">{day}</h4>
                        <div className="space-y-2">
                            {teacherAdminSchedule[day].map(event => (
                                <div key={event.time} className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-lg">
                                    <p className="font-bold text-sm text-blue-800 dark:text-blue-300">{event.time}</p>
                                    <p className="text-xs text-blue-700 dark:text-blue-400">{event.subject}</p>
                                    <p className="text-xs text-blue-600 dark:text-blue-500">{event.class}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </>
);

// ===================================================================
// =                         VUE PARENT                              =
// ===================================================================
const ParentScheduleView = () => (
    <>
        <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Planning des Enfants</h1>
            <p className="text-slate-600 dark:text-slate-400">L'emploi du temps consolidé de vos enfants pour la semaine.</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
            <div className="grid grid-cols-5 gap-2 h-[60vh]">
                {daysOfWeek.map(day => (
                    <div key={day} className="border-r border-slate-100 dark:border-slate-700 px-2">
                        <h4 className="text-center font-bold mb-4">{day}</h4>
                        <div className="space-y-2">
                            {parentChildrenSchedule[day].map(event => (
                                <div key={event.time+event.child} className={`${event.color} p-2 rounded-lg text-white`}>
                                    <p className="font-bold text-sm">{event.time}</p>
                                    <p className="text-xs">{event.subject}</p>
                                    <p className="text-xs opacity-80">({event.child})</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </>
);

// ===================================================================
// =                         VUE ÉLÈVE                               =
// ===================================================================
const StudentScheduleView = () => (
    <>
        <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Mon Emploi du Temps</h1>
            <p className="text-slate-600 dark:text-slate-400">Votre planning de cours pour la semaine.</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
            <div className="grid grid-cols-5 gap-2 h-[60vh]">
                {daysOfWeek.map(day => (
                    <div key={day} className="border-r border-slate-100 dark:border-slate-700 px-2">
                        <h4 className="text-center font-bold mb-4">{day}</h4>
                        <div className="space-y-2">
                            {studentSchedule[day].map(event => (
                                <div key={event.time} className="bg-green-100 dark:bg-green-900/50 p-2 rounded-lg">
                                    <p className="font-bold text-sm text-green-800 dark:text-green-300">{event.time}</p>
                                    <p className="text-xs text-green-700 dark:text-green-400">{event.subject}</p>
                                    <p className="text-xs text-green-600 dark:text-green-500">{event.room}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </>
);

// ===================================================================
// =                    COMPOSANT PRINCIPAL                          =
// ===================================================================
const SchedulePage = () => {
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
      {viewRole === 'admin_teacher' && <TeacherAdminScheduleView />}
      {viewRole === 'parent' && <ParentScheduleView />}
      {viewRole === 'student' && <StudentScheduleView />}
    </motion.div>
  );
};

export default SchedulePage;