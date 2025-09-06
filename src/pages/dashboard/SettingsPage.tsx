import React, { useState } from 'react';
import { useAuthStore } from '../../store/authStore'; // Added
import { motion } from 'framer-motion';
import {
  User,
  Lock,
  CreditCard,
  Bell,
  Settings as SettingsIcon, // Renamed to avoid conflict with component name
  Save,
  XCircle,
  School, // Added for School Admin settings
  BookOpen, // Added for School Admin settings
  Calendar // Added for School Admin settings
} from 'lucide-react';

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('general');
  const { user } = useAuthStore(); // Added

  const renderContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {user?.role === 'super-admin' ? 'Paramètres Généraux de la Plateforme' : 'Paramètres Généraux de l\'École'}
            </h3>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
              {user?.role === 'super-admin' && (
                <>
                  <div>
                    <label htmlFor="platformName" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Nom de la Plateforme</label>
                    <input
                      type="text"
                      id="platformName"
                      className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                      defaultValue="Kalanso"
                    />
                  </div>
                  <div>
                    <label htmlFor="defaultLanguage" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Langue par Défaut</label>
                    <select
                      id="defaultLanguage"
                      className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                      defaultValue="fr"
                    >
                      <option value="fr">Français</option>
                      <option value="en">Anglais</option>
                    </select>
                  </div>
                </>
              )}
              {user?.role === 'school-admin' && (
                <>
                  <div>
                    <label htmlFor="schoolName" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Nom de l\'École</label>
                    <input
                      type="text"
                      id="schoolName"
                      className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                      defaultValue="École Excellence Abidjan"
                    />
                  </div>
                  <div>
                    <label htmlFor="schoolAddress" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Adresse</label>
                    <input
                      type="text"
                      id="schoolAddress"
                      className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                      defaultValue="123 Rue de la Joie, Abidjan"
                    />
                  </div>
                  <div>
                    <label htmlFor="schoolContact" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Contact Principal</label>
                    <input
                      type="email"
                      id="schoolContact"
                      className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                      defaultValue="directeur@ecole-abidjan.ci"
                    />
                  </div>
                </>
              )}
              <div className="flex items-center">
                <input
                  id="darkMode"
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600"
                  defaultChecked
                />
                <label htmlFor="darkMode" className="ml-2 block text-sm text-slate-700 dark:text-slate-300">Activer le mode sombre par défaut</label>
              </div>
              <div className="flex justify-end space-x-3">
                <button className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                  Annuler
                </button>
                <button className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                  Enregistrer
                </button>
              </div>
            </div>
          </motion.div>
        );
      case 'profile':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Profil Utilisateur</h3>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Nom Complet</label>
                <input
                  type="text"
                  id="fullName"
                  className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                  defaultValue={user?.name || "Nom de l\'utilisateur"}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
                <input
                  type="email"
                  id="email"
                  className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                  defaultValue={user?.email || "email@example.com"}
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                  Annuler
                </button>
                <button className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                  Enregistrer
                </button>
              </div>
            </div>
          </motion.div>
        );
      case 'security':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Sécurité</h3>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
              <div>
                <label htmlFor="currentPassword" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Mot de passe actuel</label>
                <input
                  type="password"
                  id="currentPassword"
                  className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="newPassword" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Nouveau mot de passe</label>
                <input
                  type="password"
                  id="newPassword"
                  className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Confirmer le nouveau mot de passe</label>
                <input
                  type="password"
                  id="confirmPassword"
                  className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                  Annuler
                </button>
                <button className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                  Changer le mot de passe
                </button>
              </div>
            </div>
          </motion.div>
        );
      case 'academic': // New section for School Admin
        if (user?.role === 'school-admin') {
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Paramètres Académiques</h3>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
                <div>
                  <label htmlFor="schoolYear" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Année Scolaire Actuelle</label>
                  <input
                    type="text"
                    id="schoolYear"
                    className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                    defaultValue="2024-2025"
                  />
                </div>
                <div>
                  <label htmlFor="gradingSystem" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Système de Notation</label>
                  <select
                    id="gradingSystem"
                    className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                    defaultValue="20"
                  >
                    <option value="20">Sur 20</option>
                    <option value="100">Sur 100</option>
                  </select>
                </div>
                <div className="flex justify-end space-x-3">
                  <button className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                    Annuler
                  </button>
                  <button className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                    Enregistrer
                  </button>
                </div>
              </div>
            </motion.div>
          );
        }
        return null; // Fallback if not school-admin
      case 'billing':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Facturation</h3>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
              <p className="text-slate-600 dark:text-slate-400">
                {user?.role === 'super-admin' ? 'Gérez les informations de facturation de la plateforme ici.' : 'Gérez les informations de facturation de votre école ici.'}
              </p>
              <button className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                Voir l'historique de facturation
              </button>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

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
            Paramètres
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Gérez les préférences de votre compte et de la plateforme
          </p>
        </div>
      </motion.div>

      {/* Settings Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700 flex space-x-4"
      >
        <button
          onClick={() => setActiveTab('general')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-colors ${activeTab === 'general'
              ? 'bg-blue-500/10 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          <SettingsIcon className="w-5 h-5" />
          <span>Général</span>
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-colors ${activeTab === 'profile'
              ? 'bg-blue-500/10 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          <User className="w-5 h-5" />
          <span>Profil</span>
        </button>
        <button
          onClick={() => setActiveTab('security')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-colors ${activeTab === 'security'
              ? 'bg-blue-500/10 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          <Lock className="w-5 h-5" />
          <span>Sécurité</span>
        </button>
        {user?.role === 'school-admin' && (
          <button
            onClick={() => setActiveTab('academic')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-colors ${activeTab === 'academic'
                ? 'bg-blue-500/10 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span>Académique</span>
          </button>
        )}
        <button
          onClick={() => setActiveTab('billing')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-colors ${activeTab === 'billing'
              ? 'bg-blue-500/10 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          <CreditCard className="w-5 h-5" />
          <span>Facturation</span>
        </button>
      </motion.div>

      {/* Settings Content */}
      {renderContent()}
    </div>
  );
};

export default SettingsPage;