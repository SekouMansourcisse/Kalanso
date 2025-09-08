import React from 'react';
import { motion } from 'framer-motion';
import { Award, Book, CheckCircle, Star, Lock } from 'lucide-react';

// Données statiques pour la démo
const rewardsData = [
    { id: 1, title: 'Expert en Maths', description: 'Obtenir une moyenne > 16 en Maths', earned: true, icon: Book },
    { id: 2, title: 'Assiduité Parfaite', description: 'Aucune absence ce trimestre', earned: true, icon: CheckCircle },
    { id: 3, title: 'Étoile de Physique', description: 'Réussir tous les TP de Physique', earned: false, icon: Star },
    { id: 4, title: 'Plume d\'Or', description: 'Obtenir 18+ en dissertation de Français', earned: true, icon: Award },
    { id: 5, title: 'Globe-Trotter', description: 'Excellente note en Histoire-Géo', earned: false, icon: Star },
    { id: 6, title: 'Scientifique en Herbe', description: 'Participer au club de sciences', earned: false, icon: Star },
    { id: 7, title: 'Champion de la Lecture', description: 'Lire 5 livres dans le mois', earned: true, icon: Book },
    { id: 8, title: 'Maître du Code', description: 'Terminer le projet d\'informatique', earned: false, icon: Star },
];

const RewardsPage = () => {
  const earnedCount = rewardsData.filter(r => r.earned).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Mes Récompenses</h1>
        <p className="text-slate-600 dark:text-slate-400">Collectionnez les badges pour vos réussites !</p>
      </motion.div>

      {/* Summary */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-blue-500 to-violet-600 text-white rounded-3xl p-8 flex items-center justify-between">
        <div>
            <p className="text-lg">Badges Débloqués</p>
            <p className="text-5xl font-bold">{earnedCount} <span className="text-3xl">/ {rewardsData.length}</span></p>
        </div>
        <Award className="w-24 h-24 text-white/30" />
      </motion.div>

      {/* Badges Grid */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {rewardsData.map((reward, i) => {
            const Icon = reward.icon;
            return (
                <motion.div 
                    key={reward.id} 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ delay: i * 0.05 }}
                    className={`p-6 rounded-3xl border-2 transition-all duration-300 ${reward.earned ? 'border-green-500 bg-green-500/5' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'}`}>
                    <div className={`relative w-20 h-20 mx-auto rounded-full flex items-center justify-center ${reward.earned ? 'bg-green-500/20' : 'bg-slate-100 dark:bg-slate-700'}`}>
                        <Icon className={`w-10 h-10 ${reward.earned ? 'text-green-500' : 'text-slate-400'}`} />
                        {!reward.earned && <Lock className="absolute -bottom-1 -right-1 w-6 h-6 p-1 bg-white dark:bg-slate-800 rounded-full text-slate-400" />}
                    </div>
                    <h3 className={`mt-4 text-center font-bold ${reward.earned ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>{reward.title}</h3>
                    <p className={`mt-1 text-center text-sm ${reward.earned ? 'text-slate-600 dark:text-slate-300' : 'text-slate-400'}`}>{reward.description}</p>
                </motion.div>
            )
        })}
      </motion.div>
    </div>
  );
};

export default RewardsPage;
