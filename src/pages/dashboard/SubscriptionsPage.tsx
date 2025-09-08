import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CreditCard,
  DollarSign,
  Users,
  Download,
  PlusCircle,
  Eye,
  X,
  CheckCircle,
  Edit,
  Trash2
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';

const initialSubscriptionsData = [
  { id: 1, school: 'École Excellence Abidjan', plan: 'Premium', startDate: '2024-01-01', endDate: '2024-12-31', status: 'active', price: '€150/mois' },
  { id: 2, school: 'Collège Moderne Bamako', plan: 'Basique', startDate: '2024-02-15', endDate: '2025-02-14', status: 'active', price: '€50/mois' },
  { id: 3, school: 'Lycée International Dakar', plan: 'Premium', startDate: '2024-03-01', endDate: '2025-02-28', status: 'active', price: '€150/mois' },
  { id: 4, school: 'École Primaire Lomé', plan: 'Freemium', startDate: '2024-04-01', endDate: '2024-04-30', status: 'trial', price: 'Gratuit' },
  { id: 5, school: 'Institut Technologique Ouaga', plan: 'Premium', startDate: '2024-01-20', endDate: '2025-01-19', status: 'active', price: '€150/mois' },
];

const SubscriptionsPage = () => {
  const [subscriptions, setSubscriptions] = useState(initialSubscriptionsData);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentSubscription, setCurrentSubscription] = useState(null);

  const [newSubscription, setNewSubscription] = useState({
    school: '', plan: 'Basique', startDate: '', endDate: '', status: 'active', price: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewSubscription({ ...newSubscription, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = subscriptions.length > 0 ? Math.max(...subscriptions.map(s => s.id)) + 1 : 1;
    setSubscriptions([...subscriptions, { ...newSubscription, id }]);
    setNewSubscription({ school: '', plan: 'Basique', startDate: '', endDate: '', status: 'active', price: '' });
    setShowAddForm(false);
  };

  const handleEditClick = (sub) => {
    setCurrentSubscription(sub);
    setShowEditModal(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    setSubscriptions(subscriptions.map(sub => sub.id === currentSubscription.id ? currentSubscription : sub));
    setShowEditModal(false);
    setCurrentSubscription(null);
  };

  const handleDeleteClick = (sub) => {
    setCurrentSubscription(sub);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = () => {
    setSubscriptions(subscriptions.filter(sub => sub.id !== currentSubscription.id));
    setShowDeleteModal(false);
    setCurrentSubscription(null);
  };

  const subscriptionStats = [
    {
      title: 'Abonnements Actifs',
      value: String(subscriptions.filter(s => s.status === 'active').length),
      change: '+5',
      trend: 'up' as const,
      icon: CreditCard,
      color: 'blue' as const
    },
    {
      title: 'Abonnements en Essai',
      value: String(subscriptions.filter(s => s.status === 'trial').length),
      change: '-1',
      trend: 'down' as const,
      icon: Users,
      color: 'orange' as const
    },
    {
      title: 'Revenus Mensuels Est.',
      value: '€1,500',
      change: '+100',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'green' as const
    },
    {
      title: 'Taux de Renouvellement',
      value: '90%',
      change: '+2%',
      trend: 'up' as const,
      icon: CheckCircle,
      color: 'violet' as const
    }
  ];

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
            Gestion des Abonnements
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Suivi et administration des abonnements des écoles clientes
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Download className="w-4 h-4" />
            <span className="text-sm font-medium">Exporter CSV</span>
          </button>
          <button 
            onClick={() => setShowAddForm(true)}
            className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Ajouter Abonnement</span>
          </button>
        </div>
      </motion.div>

      {/* Add Subscription Form */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 relative"
        >
          <button 
            onClick={() => setShowAddForm(false)}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Ajouter un Nouvel Abonnement</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="school" className="block text-sm font-medium text-slate-700 dark:text-slate-300">École</label>
              <input type="text" id="school" name="school" value={newSubscription.school} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
            </div>
            <div>
              <label htmlFor="plan" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Plan</label>
              <select id="plan" name="plan" value={newSubscription.plan} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
                <option>Freemium</option>
                <option>Basique</option>
                <option>Premium</option>
              </select>
            </div>
            <div>
              <label htmlFor="startDate" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Date de Début</label>
              <input type="date" id="startDate" name="startDate" value={newSubscription.startDate} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
            </div>
            <div>
              <label htmlFor="endDate" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Date de Fin</label>
              <input type="date" id="endDate" name="endDate" value={newSubscription.endDate} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
            </div>
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Statut</label>
              <select id="status" name="status" value={newSubscription.status} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
                <option>active</option>
                <option>trial</option>
                <option>inactive</option>
              </select>
            </div>
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Prix</label>
              <input type="text" id="price" name="price" value={newSubscription.price} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
            </div>
            <div className="md:col-span-2 flex justify-end space-x-3 mt-4">
              <button type="button" onClick={() => setShowAddForm(false)} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600">Annuler</button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700">Ajouter Abonnement</button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Edit Subscription Modal */}
      {showEditModal && currentSubscription && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        >
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 relative w-full max-w-2xl">
            <button 
              onClick={() => setShowEditModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              <X className="w-5 h-5 text-slate-500" />
            </button>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Modifier l'Abonnement</h3>
            <form onSubmit={handleEditSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="editSchool" className="block text-sm font-medium text-slate-700 dark:text-slate-300">École</label>
                <input type="text" id="editSchool" name="school" value={currentSubscription.school} onChange={(e) => setCurrentSubscription({ ...currentSubscription, school: e.target.value })} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
              </div>
              <div>
                <label htmlFor="editPlan" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Plan</label>
                <select id="editPlan" name="plan" value={currentSubscription.plan} onChange={(e) => setCurrentSubscription({ ...currentSubscription, plan: e.target.value })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
                  <option>Freemium</option>
                  <option>Basique</option>
                  <option>Premium</option>
                </select>
              </div>
              <div>
                <label htmlFor="editStartDate" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Date de Début</label>
                <input type="date" id="editStartDate" name="startDate" value={currentSubscription.startDate} onChange={(e) => setCurrentSubscription({ ...currentSubscription, startDate: e.target.value })} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
              </div>
              <div>
                <label htmlFor="editEndDate" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Date de Fin</label>
                <input type="date" id="editEndDate" name="endDate" value={currentSubscription.endDate} onChange={(e) => setCurrentSubscription({ ...currentSubscription, endDate: e.target.value })} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
              </div>
              <div>
                <label htmlFor="editStatus" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Statut</label>
                <select id="editStatus" name="status" value={currentSubscription.status} onChange={(e) => setCurrentSubscription({ ...currentSubscription, status: e.target.value })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
                  <option>active</option>
                  <option>trial</option>
                  <option>inactive</option>
                </select>
              </div>
              <div>
                <label htmlFor="editPrice" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Prix</label>
                <input type="text" id="editPrice" name="price" value={currentSubscription.price} onChange={(e) => setCurrentSubscription({ ...currentSubscription, price: e.target.value })} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
              </div>
              <div className="md:col-span-2 flex justify-end space-x-3 mt-4">
                <button type="button" onClick={() => setShowEditModal(false)} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600">Annuler</button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700">Enregistrer les modifications</button>
              </div>
            </form>
          </div>
        </motion.div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && currentSubscription && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        >
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 relative w-full max-w-md text-center">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Confirmer la Suppression</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Êtes-vous sûr de vouloir supprimer l'abonnement de <span className="font-bold">{currentSubscription.school}</span> ? Cette action est irréversible.
            </p>
            <div className="flex justify-center space-x-4">
              <button 
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
              >
                Annuler
              </button>
              <button 
                onClick={handleDeleteConfirm}
                className="px-4 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700"
              >
                Supprimer
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {subscriptionStats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <DashboardCard {...stat} />
          </motion.div>
        ))}
      </motion.div>

      {/* Subscriptions Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Liste des Abonnements
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">École</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Plan</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Début</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Fin</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Prix</th>
                <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {subscriptions.map((sub, index) => (
                <motion.tr
                  key={sub.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4 font-medium text-slate-900 dark:text-white">
                    {sub.school}
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      sub.plan === 'Premium' 
                        ? 'bg-violet-100 text-violet-700 dark:bg-violet-900 dark:text-violet-300'
                        : sub.plan === 'Basique'
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                    }`}>
                      {sub.plan}
                    </span>
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {sub.startDate}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {sub.endDate}
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      sub.status === 'active'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }`}>
                      {sub.status === 'active' ? 'Actif' : 'Essai'}
                    </span>
                  </td>
                  <td className="py-4 font-medium text-slate-900 dark:text-white">
                    {sub.price}
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <button 
                        onClick={() => handleEditClick(sub)}
                        className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                      >
                        <Edit className="w-5 h-5 text-blue-500 dark:text-blue-400" />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(sub)}
                        className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                      >
                        <Trash2 className="w-5 h-5 text-red-500 dark:text-red-400" />
                      </button>
                    </div>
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

export default SubscriptionsPage;