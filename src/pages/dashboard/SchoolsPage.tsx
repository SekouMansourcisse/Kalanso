import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  School,
  Users,
  CreditCard,
  Download,
  PlusCircle,
  Eye,
  X,
  Edit,
  Trash2
} from 'lucide-react';
import DashboardCard from '../../components/ui/DashboardCard';

const initialSchoolsData = [
  { id: 1, name: 'École Excellence Abidjan', students: 450, plan: 'Premium', status: 'active', country: '🇨🇮', contact: 'directeur@ecole-abidjan.ci' },
  { id: 2, name: 'Collège Moderne Bamako', students: 320, plan: 'Basique', status: 'active', country: '🇲🇱', contact: 'contact@coll-bamako.ml' },
  { id: 3, name: 'Lycée International Dakar', students: 680, plan: 'Premium', status: 'active', country: '🇸🇳', contact: 'info@lycee-dakar.sn' },
  { id: 4, name: 'École Primaire Lomé', students: 180, plan: 'Freemium', status: 'trial', country: '🇹🇬', contact: 'admin@ecole-lome.tg' },
  { id: 5, name: 'Institut Technologique Ouaga', students: 520, plan: 'Premium', status: 'active', country: '🇧🇫', contact: 'tech@inst-ouaga.bf' },
  { id: 6, name: 'Complexe Scolaire Cotonou', students: 290, plan: 'Basique', status: 'active', country: '🇧🇯', contact: 'cs.cotonou@mail.bj' },
  { id: 7, name: 'École Internationale Niamey', students: 380, plan: 'Premium', status: 'active', country: '🇳🇪', contact: 'ei.niamey@email.ne' },
  { id: 8, name: 'Lycée Technique Conakry', students: 420, plan: 'Basique', status: 'trial', country: '🇬🇳', contact: 'lt.conakry@domain.gn' }
];

const SchoolsPage = () => {
  const [schools, setSchools] = useState(initialSchoolsData);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentSchool, setCurrentSchool] = useState(null);

  const [newSchool, setNewSchool] = useState({
    name: '', students: '', plan: 'Basique', status: 'active', country: '', contact: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewSchool({ ...newSchool, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = schools.length > 0 ? Math.max(...schools.map(s => s.id)) + 1 : 1;
    setSchools([...schools, { ...newSchool, id, students: parseInt(newSchool.students) }]);
    setNewSchool({ name: '', students: '', plan: 'Basique', status: 'active', country: '', contact: '' });
    setShowAddForm(false);
  };

  const handleEditClick = (school) => {
    setCurrentSchool({ ...school, students: String(school.students) }); // Convert students to string for input
    setShowEditModal(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    setSchools(schools.map(s => s.id === currentSchool.id ? { ...currentSchool, students: parseInt(currentSchool.students) } : s));
    setShowEditModal(false);
    setCurrentSchool(null);
  };

  const handleDeleteClick = (school) => {
    setCurrentSchool(school);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = () => {
    setSchools(schools.filter(s => s.id !== currentSchool.id));
    setShowDeleteModal(false);
    setCurrentSchool(null);
  };

  const schoolStats = [
    {
      title: 'Total Écoles',
      value: String(schools.length),
      change: '+89',
      trend: 'up' as const,
      icon: School,
      color: 'blue' as const
    },
    {
      title: 'Écoles Actives',
      value: String(schools.filter(s => s.status === 'active').length),
      change: '+75',
      trend: 'up' as const,
      icon: School,
      color: 'green' as const
    },
    {
      title: 'Nouvelles Écoles (Mois)',
      value: '45',
      change: '+10',
      trend: 'up' as const,
      icon: PlusCircle,
      color: 'violet' as const
    },
    {
      title: 'Plans Premium',
      value: String(schools.filter(s => s.plan === 'Premium').length),
      change: '+30',
      trend: 'up' as const,
      icon: CreditCard,
      color: 'orange' as const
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
            Gestion des Écoles
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Vue d'overview et administration des établissements clients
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
            <span>Ajouter École</span>
          </button>
        </div>
      </motion.div>

      {/* Add School Form */}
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
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Ajouter une Nouvelle École</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Nom de l'École</label>
              <input type="text" id="name" name="name" value={newSchool.name} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
            </div>
            <div>
              <label htmlFor="students" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Nombre d'Élèves</label>
              <input type="number" id="students" name="students" value={newSchool.students} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
            </div>
            <div>
              <label htmlFor="plan" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Plan d'Abonnement</label>
              <select id="plan" name="plan" value={newSchool.plan} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
                <option>Freemium</option>
                <option>Basique</option>
                <option>Premium</option>
              </select>
            </div>
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Statut</label>
              <select id="status" name="status" value={newSchool.status} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
                <option>active</option>
                <option>trial</option>
                <option>inactive</option>
              </select>
            </div>
            <div>
              <label htmlFor="country" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Pays (Emoji)</label>
              <input type="text" id="country" name="country" value={newSchool.country} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
            </div>
            <div>
              <label htmlFor="contact" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Contact Email</label>
              <input type="email" id="contact" name="contact" value={newSchool.contact} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
            </div>
            <div className="md:col-span-2 flex justify-end space-x-3 mt-4">
              <button type="button" onClick={() => setShowAddForm(false)} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600">Annuler</button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700">Ajouter École</button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Edit School Modal */}
      {showEditModal && currentSchool && (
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
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Modifier l'École</h3>
            <form onSubmit={handleEditSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="editName" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Nom de l'École</label>
                <input type="text" id="editName" name="name" value={currentSchool.name} onChange={(e) => setCurrentSchool({ ...currentSchool, name: e.target.value })} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
              </div>
              <div>
                <label htmlFor="editStudents" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Nombre d'Élèves</label>
                <input type="number" id="editStudents" name="students" value={currentSchool.students} onChange={(e) => setCurrentSchool({ ...currentSchool, students: e.target.value })} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
              </div>
              <div>
                <label htmlFor="editPlan" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Plan d'Abonnement</label>
                <select id="editPlan" name="plan" value={currentSchool.plan} onChange={(e) => setCurrentSchool({ ...currentSchool, plan: e.target.value })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
                  <option>Freemium</option>
                  <option>Basique</option>
                  <option>Premium</option>
                </select>
              </div>
              <div>
                <label htmlFor="editStatus" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Statut</label>
                <select id="editStatus" name="status" value={currentSchool.status} onChange={(e) => setCurrentSchool({ ...currentSchool, status: e.target.value })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
                  <option>active</option>
                  <option>trial</option>
                  <option>inactive</option>
                </select>
              </div>
              <div>
                <label htmlFor="editCountry" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Pays (Emoji)</label>
                <input type="text" id="editCountry" name="country" value={currentSchool.country} onChange={(e) => setCurrentSchool({ ...currentSchool, country: e.target.value })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
              </div>
              <div>
                <label htmlFor="editContact" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Contact Email</label>
                <input type="email" id="editContact" name="contact" value={currentSchool.contact} onChange={(e) => setCurrentSchool({ ...currentSchool, contact: e.target.value })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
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
      {showDeleteModal && currentSchool && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        >
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 relative w-full max-w-md text-center">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Confirmer la Suppression</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Êtes-vous sûr de vouloir supprimer l'école <span className="font-bold">{currentSchool.name}</span> ? Cette action est irréversible.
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
        {schoolStats.map((stat, index) => (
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

      {/* Schools Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Liste des Écoles
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Nom de l'École</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Élèves</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Plan</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Contact</th>
                <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {schools.map((school, index) => (
                <motion.tr
                  key={school.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{school.country}</span>
                      <div className="font-medium text-slate-900 dark:text-white">
                        {school.name}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {school.students}
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      school.plan === 'Premium' 
                        ? 'bg-violet-100 text-violet-700 dark:bg-violet-900 dark:text-violet-300'
                        : school.plan === 'Basique'
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                    }`}>
                      {school.plan}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      school.status === 'active'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }`}>
                      {school.status === 'active' ? 'Actif' : 'Essai'}
                    </span>
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {school.contact}
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <button 
                        onClick={() => handleEditClick(school)}
                        className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                      >
                        <Edit className="w-5 h-5 text-blue-500 dark:text-blue-400" />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(school)}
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

export default SchoolsPage;
