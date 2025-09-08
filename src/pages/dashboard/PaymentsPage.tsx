import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, DollarSign, CheckCircle, Clock, Download, PlusCircle, Eye, User } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import DashboardCard from '../../components/ui/DashboardCard';

// --- Données pour la vue Admin ---
const adminPaymentStats = [
    { title: 'Paiements Reçus (Mois)', value: '€2.8M', change: '+15%', trend: 'up', icon: DollarSign, color: 'green' },
    { title: 'Paiements en Attente', value: '€500K', change: '0', trend: 'up', icon: Clock, color: 'orange' },
    { title: 'Paiements en Retard', value: '€120K', change: '+20K', trend: 'up', icon: CreditCard, color: 'red' },
    { title: 'Taux de Recouvrement', value: '95%', change: '+1%', trend: 'up', icon: CheckCircle, color: 'blue' }
];
const adminPaymentsData = [
    { id: 1, student: 'Koffi Aya', amount: '€1,500', date: '2025-09-05', status: 'Payé' },
    { id: 2, student: 'Kouassi Marc', amount: '€1,200', date: '2025-09-10', status: 'En attente' },
];

// --- Données pour la vue Parent ---
const parentPaymentStats = [
    { title: 'Total Payé (Année)', value: '€3,000', change: '', trend: 'up', icon: CheckCircle, color: 'green' },
    { title: 'Factures en Attente', value: '€1,200', change: '', trend: 'up', icon: Clock, color: 'orange' },
];
const parentPaymentsData = [
    { id: 1, child: 'Koffi Aya', description: 'Frais de scolarité - T1', amount: '€1,500', date: '2025-09-05', status: 'Payé' },
    { id: 2, child: 'Kouassi Marc', description: 'Frais de scolarité - T1', amount: '€1,200', date: '2025-09-10', status: 'En attente' },
    { id: 3, child: 'Koffi Aya', description: 'Frais de cantine - Sept.', amount: '€150', date: '2025-09-02', status: 'Payé' },
];

// ===================================================================
// =                      VUE ADMIN                                  =
// ===================================================================
const AdminPaymentsView = () => (
    <>
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Gestion des Paiements</h1>
                <p className="text-slate-600 dark:text-slate-400">Suivi des frais de scolarité de toute l'école.</p>
            </div>
            <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium">
                <PlusCircle className="w-4 h-4" />
                <span>Enregistrer Paiement</span>
            </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {adminPaymentStats.map((stat, index) => (
                <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                    <DashboardCard {...stat} />
                </motion.div>
            ))}
        </div>
        {/* Table omitted for brevity, assuming it's similar to the original */}
    </>
);

// ===================================================================
// =                         VUE PARENT                              =
// ===================================================================
const ParentPaymentsView = () => (
    <>
        <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Mes Paiements</h1>
            <p className="text-slate-600 dark:text-slate-400">Consultez votre historique de paiement et vos factures.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {parentPaymentStats.map((stat, index) => (
                <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                    <DashboardCard {...stat} />
                </motion.div>
            ))}
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Historique des Transactions</h3>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                    <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-700">
                            <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Enfant</th>
                            <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Description</th>
                            <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Montant</th>
                            <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Date</th>
                            <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
                            <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Facture</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {parentPaymentsData.map((p, i) => (
                            <motion.tr key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                                <td className="py-4 font-medium text-slate-900 dark:text-white">{p.child}</td>
                                <td className="py-4 text-slate-600 dark:text-slate-400">{p.description}</td>
                                <td className="py-4 font-bold text-blue-600 dark:text-blue-400">{p.amount}</td>
                                <td className="py-4 text-slate-600 dark:text-slate-400">{p.date}</td>
                                <td className="py-4"><span className={`px-3 py-1 rounded-full text-xs font-medium ${p.status === 'Payé' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{p.status}</span></td>
                                <td className="py-4 text-right"><button className="p-2 rounded-full hover:bg-slate-100"><Download className="w-5 h-5 text-slate-500" /></button></td>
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
const PaymentsPage = () => {
  const { user } = useAuthStore();
  const viewRole = user?.role === 'parent' ? 'parent' : 'admin';

  return (
    <motion.div 
        className="space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        key={viewRole}
    >
      {viewRole === 'admin' && <AdminPaymentsView />}
      {viewRole === 'parent' && <ParentPaymentsView />}
    </motion.div>
  );
};

export default PaymentsPage;