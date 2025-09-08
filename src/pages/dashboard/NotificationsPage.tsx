import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, BookOpen, FileText, Award, Check } from 'lucide-react';

// Données statiques pour la démo
const notificationsData = [
    { id: 1, type: 'grade', text: 'Nouvelle note en Mathématiques: 17/20', time: 'Il y a 2 heures', unread: true },
    { id: 2, type: 'homework', text: 'Nouveau devoir de Français ajouté', time: 'Il y a 5 heures', unread: true },
    { id: 3, type: 'announcement', text: 'Annonce générale: la réunion parents-professeurs aura lieu le 30/09.', time: 'Hier', unread: false },
    { id: 4, type: 'reward', text: 'Vous avez débloqué le badge \'Expert en Maths\' !', time: 'Hier', unread: false },
    { id: 5, type: 'grade', text: 'Nouvelle note en Histoire: 15/20', time: 'Il y a 2 jours', unread: false },
];

const getIconForType = (type) => {
    switch(type) {
        case 'grade': return <BookOpen className="w-5 h-5 text-green-500" />;
        case 'homework': return <FileText className="w-5 h-5 text-orange-500" />;
        case 'reward': return <Award className="w-5 h-5 text-yellow-500" />;
        default: return <Bell className="w-5 h-5 text-blue-500" />;
    }
}

const NotificationsPage = () => {
  const [filter, setFilter] = useState('all');

  const filteredNotifications = notificationsData.filter(n => {
    if (filter === 'unread') return n.unread;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Notifications</h1>
            <p className="text-slate-600 dark:text-slate-400">Retrouvez ici toutes vos notifications.</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-600">
            <Check className="w-4 h-4" />
            <span>Tout marquer comme lu</span>
        </button>
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center space-x-2">
        <button onClick={() => setFilter('all')} className={`px-3 py-1 rounded-full text-sm font-medium ${filter === 'all' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>Toutes</button>
        <button onClick={() => setFilter('unread')} className={`px-3 py-1 rounded-full text-sm font-medium ${filter === 'unread' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}`}>Non lues</button>
      </motion.div>

      {/* Notifications List */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {filteredNotifications.map((notif, i) => (
                <motion.div 
                    key={notif.id} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="py-4 flex items-start space-x-4">
                    <div>{getIconForType(notif.type)}</div>
                    <div className="flex-grow">
                        <p className={`text-sm ${notif.unread ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>{notif.text}</p>
                        <p className={`text-xs mt-1 ${notif.unread ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'}`}>{notif.time}</p>
                    </div>
                    {notif.unread && <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-2"></div>}
                </motion.div>
            ))}
        </div>
      </motion.div>
    </div>
  );
};

export default NotificationsPage;
