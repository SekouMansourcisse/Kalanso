import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Folder, File, PlusCircle, Search, Download, Edit, Trash2, FileText, ImageIcon } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

// Données statiques pour la démo
const demoResources = [
  { id: 1, type: 'folder', name: 'Mathématiques - 5ème A', items: 3 },
  { id: 2, type: 'folder', name: 'Histoire-Géo - 4ème C', items: 5 },
  { id: 3, type: 'file', name: 'Syllabus_Physique_3eme.pdf', class: 'Physique-Chimie - 3ème B', size: '1.2MB', date: '2025-09-01' },
  { id: 4, type: 'file', name: 'Chapitre_1_Algebre.docx', class: 'Mathématiques - 5ème A', size: '450KB', date: '2025-09-05' },
  { id: 5, type: 'file', name: 'Carte_Empire_Mandigue.png', class: 'Histoire-Géo - 4ème C', size: '2.5MB', date: '2025-09-10' },
  { id: 6, type: 'file', name: 'Exercices_supplementaires.pdf', class: 'Mathématiques - 5ème A', size: '800KB', date: '2025-09-12' },
];

const getFileIcon = (fileName) => {
    if (fileName.endsWith('.pdf')) return <FileText className="w-16 h-16 text-red-500" />;
    if (fileName.endsWith('.docx')) return <FileText className="w-16 h-16 text-blue-500" />;
    if (fileName.endsWith('.png') || fileName.endsWith('.jpg')) return <ImageIcon className="w-16 h-16 text-green-500" />;
    return <File className="w-16 h-16 text-slate-500" />;
}

// ===================================================================
// =                 VUE PROFESSEUR / ADMIN                        =
// ===================================================================
const TeacherAdminResourcesView = ({ resources, searchTerm, setSearchTerm }) => (
    <>
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Gestion des Ressources</h1>
                <p className="text-slate-600 dark:text-slate-400">Partagez et gérez les supports de cours.</p>
            </div>
            <button className="flex items-center space-x-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-medium">
                <PlusCircle className="w-4 h-4" />
                <span>Ajouter</span>
            </button>
        </div>
        <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input type="text" placeholder="Rechercher..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-12 pr-4 py-3 w-full rounded-xl border-slate-300 dark:bg-slate-800 dark:border-slate-700" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {resources.map((r, i) => (
                <motion.div key={r.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 text-center">
                    {r.type === 'folder' ? <Folder className="w-16 h-16 text-yellow-500 mx-auto" /> : getFileIcon(r.name)}
                    <h4 className="font-bold text-md text-slate-800 dark:text-white mt-3 truncate w-full">{r.name}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{r.type === 'folder' ? `${r.items} éléments` : r.size}</p>
                    <div className="mt-4 flex space-x-2 justify-center">
                        <button className="p-2 rounded-full bg-slate-100 dark:bg-slate-700"><Download className="w-4 h-4" /></button>
                        <button className="p-2 rounded-full bg-slate-100 dark:bg-slate-700"><Edit className="w-4 h-4" /></button>
                        <button className="p-2 rounded-full bg-slate-100 dark:bg-slate-700"><Trash2 className="w-4 h-4" /></button>
                    </div>
                </motion.div>
            ))}
        </div>
    </>
);

// ===================================================================
// =                         VUE ÉLÈVE                               =
// ===================================================================
const StudentResourcesView = ({ resources, searchTerm, setSearchTerm }) => (
    <>
        <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Ressources de Cours</h1>
            <p className="text-slate-600 dark:text-slate-400">Téléchargez les documents partagés par vos professeurs.</p>
        </div>
        <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input type="text" placeholder="Rechercher..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-12 pr-4 py-3 w-full rounded-xl border-slate-300 dark:bg-slate-800 dark:border-slate-700" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {resources.map((r, i) => (
                <motion.div key={r.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 text-center">
                    {r.type === 'folder' ? <Folder className="w-16 h-16 text-yellow-500 mx-auto" /> : getFileIcon(r.name)}
                    <h4 className="font-bold text-md text-slate-800 dark:text-white mt-3 truncate w-full">{r.name}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{r.type === 'folder' ? `${r.items} éléments` : r.size}</p>
                    <div className="mt-4 flex space-x-2 justify-center">
                        <button className="w-full flex items-center justify-center space-x-2 py-2 rounded-lg bg-blue-500/10 text-blue-600 text-sm font-medium"><Download className="w-4 h-4" /><span>Ouvrir</span></button>
                    </div>
                </motion.div>
            ))}
        </div>
    </>
);

// ===================================================================
// =                    COMPOSANT PRINCIPAL                          =
// ===================================================================
const ResourcesPage = () => {
  const { user } = useAuthStore();
  const [searchTerm, setSearchTerm] = useState('');
  const filteredResources = demoResources.filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const viewRole = user?.role === 'student' ? 'student' : 'admin_teacher';

  return (
    <motion.div 
        className="space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        key={viewRole}
    >
      {viewRole === 'admin_teacher' && <TeacherAdminResourcesView resources={filteredResources} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />}
      {viewRole === 'student' && <StudentResourcesView resources={filteredResources} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />}
    </motion.div>
  );
};

export default ResourcesPage;