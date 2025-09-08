import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquare,
  Ticket,
  CheckCircle,
  Clock,
  Download,
  PlusCircle,
  Eye,
  X,
  Send,
  Filter,
  User
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import DashboardCard from '../../components/ui/DashboardCard';

// --- Données de démo pour les tickets ---
const initialTickets = [
  { id: 1, subject: 'Problème de connexion élève', description: 'Je n\'arrive pas à me connecter avec le compte de mon enfant.', sender: 'Famille Dupont', senderId: 'parent1', status: 'open', priority: 'High', lastUpdate: '10 min ago', role: 'parent' },
  { id: 2, subject: 'Demande de fonctionnalité', description: 'Serait-il possible d\'ajouter une option pour exporter les notes en PDF ?', sender: 'Prof. Ibrahim Koné', senderId: 'teacher1', status: 'open', priority: 'Medium', lastUpdate: '1h ago', role: 'teacher' },
  { id: 3, subject: 'Erreur de calcul de notes', description: 'La moyenne de ma matière semble incorrecte.', sender: 'Prof. Ibrahim Koné', senderId: 'teacher1', status: 'closed', priority: 'High', lastUpdate: '2h ago', role: 'teacher' },
  { id: 4, subject: 'Question sur la facturation', description: 'Je ne comprends pas le montant de la dernière facture.', sender: 'École Excellence Abidjan', senderId: 'schooladmin1', status: 'open', priority: 'Low', lastUpdate: '5h ago', role: 'school-admin' },
  { id: 5, subject: 'Accès parent bloqué', description: 'Mon compte parent est bloqué, je ne peux pas accéder aux informations de mon enfant.', sender: 'Famille Dupont', senderId: 'parent1', status: 'closed', priority: 'Medium', lastUpdate: '1d ago', role: 'parent' },
  { id: 6, subject: 'Problème avec la calculatrice', description: 'La calculatrice ne fonctionne pas sur mon téléphone.', sender: 'Koffi Aya', senderId: 'student1', status: 'open', priority: 'Medium', lastUpdate: '30 min ago', role: 'student' },
];

// ===================================================================
// =                      VUE UTILISATEUR                            =
// ===================================================================
const UserSupportView = ({ user }) => {
  const [tickets, setTickets] = useState(initialTickets.filter(t => t.senderId === user?.id)); // Filtrer par l'utilisateur connecté
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTicket, setNewTicket] = useState({ subject: '', description: '', priority: 'Medium' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTicket({ ...newTicket, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = tickets.length > 0 ? Math.max(...tickets.map(t => t.id)) + 1 : 1;
    const ticket = { ...newTicket, id, sender: user?.name || 'Utilisateur', senderId: user?.id, status: 'open', lastUpdate: 'Just now', role: user?.role };
    setTickets([...tickets, ticket]);
    setNewTicket({ subject: '', description: '', priority: 'Medium' });
    setShowAddForm(false);
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Mon Support</h1>
          <p className="text-slate-600 dark:text-slate-400">Gérez vos demandes d\'aide.</p>
        </div>
        <button onClick={() => setShowAddForm(true)} className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium">
          <PlusCircle className="w-4 h-4" />
          <span>Créer un Ticket</span>
        </button>
      </div>

      {showAddForm && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 relative">
          <button onClick={() => setShowAddForm(false)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700">
            <X className="w-5 h-5 text-slate-500" />
          </button>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Nouveau Ticket de Support</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Sujet</label>
              <input type="text" id="subject" name="subject" value={newTicket.subject} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600" />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Description</label>
              <textarea id="description" name="description" value={newTicket.description} onChange={handleInputChange} rows="4" required className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600"></textarea>
            </div>
            <div>
              <label htmlFor="priority" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Priorité</label>
              <select id="priority" name="priority" value={newTicket.priority} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div className="flex justify-end space-x-3 mt-4">
              <button type="button" onClick={() => setShowAddForm(false)} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">Annuler</button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 text-white">Envoyer Ticket</button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Mes Tickets</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Sujet</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Priorité</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Dernière Mise à Jour</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {tickets.length === 0 ? (
                <tr><td colSpan="4" className="py-4 text-center text-slate-500">Aucun ticket trouvé.</td></tr>
              ) : (
                tickets.map((ticket, index) => (
                  <motion.tr key={ticket.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                    <td className="py-4 font-medium text-slate-900 dark:text-white">{ticket.subject}</td>
                    <td className="py-4"><span className={`px-3 py-1 rounded-full text-xs font-medium ${ticket.status === 'open' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{ticket.status === 'open' ? 'Ouvert' : 'Fermé'}</span></td>
                    <td className="py-4"><span className={`px-3 py-1 rounded-full text-xs font-medium ${ticket.priority === 'High' ? 'bg-red-100 text-red-700' : ticket.priority === 'Medium' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>{ticket.priority}</span></td>
                    <td className="py-4 text-slate-600 dark:text-slate-400">{ticket.lastUpdate}</td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

// ===================================================================
// =                      VUE SUPER ADMIN                            =
// ===================================================================
const SuperAdminSupportView = ({ user }) => {
  const [tickets, setTickets] = useState(initialTickets);
  const [filter, setFilter] = useState('all');

  const filteredTickets = tickets.filter(t => {
    if (filter === 'all') return true;
    return t.status === filter;
  });

  const handleResolveTicket = (id) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, status: 'closed', lastUpdate: 'Just now' } : t));
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Gestion du Support</h1>
          <p className="text-slate-600 dark:text-slate-400">Suivi et administration de tous les tickets de support.</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <Download className="w-4 h-4" />
            <span>Exporter</span>
          </button>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Filter className="w-5 h-5 text-slate-500" />
        <button onClick={() => setFilter('all')} className={`px-3 py-1 rounded-full text-sm font-medium ${filter === 'all' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}`}>Tous</button>
        <button onClick={() => setFilter('open')} className={`px-3 py-1 rounded-full text-sm font-medium ${filter === 'open' ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-100 text-slate-600'}`}>Ouverts</button>
        <button onClick={() => setFilter('closed')} className={`px-3 py-1 rounded-full text-sm font-medium ${filter === 'closed' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>Fermés</button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Tickets</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Sujet</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Expéditeur</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Statut</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Priorité</th>
                <th className="text-left py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Dernière Mise à Jour</th>
                <th className="text-right py-3 text-sm font-medium text-slate-600 dark:text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredTickets.length === 0 ? (
                <tr><td colSpan="6" className="py-4 text-center text-slate-500">Aucun ticket trouvé.</td></tr>
              ) : (
                filteredTickets.map((ticket, index) => (
                  <motion.tr key={ticket.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                    <td className="py-4 font-medium text-slate-900 dark:text-white">{ticket.subject}</td>
                    <td className="py-4 text-slate-600 dark:text-slate-400">{ticket.sender}</td>
                    <td className="py-4"><span className={`px-3 py-1 rounded-full text-xs font-medium ${ticket.status === 'open' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{ticket.status === 'open' ? 'Ouvert' : 'Fermé'}</span></td>
                    <td className="py-4"><span className={`px-3 py-1 rounded-full text-xs font-medium ${ticket.priority === 'High' ? 'bg-red-100 text-red-700' : ticket.priority === 'Medium' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>{ticket.priority}</span></td>
                    <td className="py-4 text-slate-600 dark:text-slate-400">{ticket.lastUpdate}</td>
                    <td className="py-4 text-right">
                      {ticket.status === 'open' && (
                        <button onClick={() => handleResolveTicket(ticket.id)} className="px-3 py-1 rounded-xl bg-green-500/10 text-green-600 text-sm font-medium hover:bg-green-500/20">
                          Résoudre
                        </button>
                      )}
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

// ===================================================================
// =                    COMPOSANT PRINCIPAL                          =
// ===================================================================
const SupportPage = () => {
  const { user } = useAuthStore();
  
  let viewRole = 'user'; // Default view for student, parent, teacher, school-admin
  if (user?.role === 'super-admin') viewRole = 'super-admin';

  return (
    <motion.div 
        className="space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        key={viewRole}
    >
      {viewRole === 'user' && <UserSupportView user={user} />}
      {viewRole === 'super-admin' && <SuperAdminSupportView user={user} />}
    </motion.div>
  );
};

export default SupportPage;