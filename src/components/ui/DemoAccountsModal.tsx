import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, Lock, Copy, Check } from 'lucide-react';
import { demoAccounts, DemoAccount } from '../../data/demoAccounts';

interface DemoAccountsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAccount: (account: DemoAccount) => void;
}

const DemoAccountsModal = ({ isOpen, onClose, onSelectAccount }: DemoAccountsModalProps) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const roleColors = {
    'super-admin': 'from-red-500 to-pink-600',
    'school-admin': 'from-blue-500 to-indigo-600',
    'teacher': 'from-green-500 to-emerald-600',
    'parent': 'from-purple-500 to-violet-600',
    'student': 'from-orange-500 to-amber-600'
  };

  const roleLabels = {
    'super-admin': 'Super Admin',
    'school-admin': 'Directeur d\'École',
    'teacher': 'Professeur',
    'parent': 'Parent',
    'student': 'Élève'
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/20">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Comptes Démo Kalanso
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mt-1">
                  Testez toutes les fonctionnalités avec des comptes pré-configurés
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <X className="w-6 h-6 text-slate-600 dark:text-slate-400" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              <div className="grid gap-4">
                {demoAccounts.map((account, index) => (
                  <motion.div
                    key={account.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group p-6 rounded-2xl bg-gradient-to-r from-white/50 to-white/30 dark:from-white/10 dark:to-white/5 border border-white/20 hover:border-white/40 transition-all duration-300 hover:shadow-xl"
                  >
                    <div className="flex items-start justify-between">
                      {/* Account Info */}
                      <div className="flex items-center space-x-4 flex-1">
                        <div className="relative">
                          <img
                            src={account.avatar}
                            alt={account.name}
                            className="w-16 h-16 rounded-2xl object-cover ring-4 ring-white/20"
                          />
                          <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-r ${roleColors[account.role]} flex items-center justify-center`}>
                            <User className="w-3 h-3 text-white" />
                          </div>
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                              {account.name}
                            </h3>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${roleColors[account.role]}`}>
                              {roleLabels[account.role]}
                            </span>
                          </div>
                          
                          {account.school && (
                            <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-1">
                              {account.school}
                            </p>
                          )}
                          
                          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                            {account.description}
                          </p>

                          {/* Credentials */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="flex items-center space-x-2 p-3 rounded-xl bg-slate-100/50 dark:bg-slate-700/50">
                              <Mail className="w-4 h-4 text-slate-500" />
                              <span className="text-sm font-mono text-slate-700 dark:text-slate-300 flex-1">
                                {account.email}
                              </span>
                              <button
                                onClick={() => copyToClipboard(account.email, `email-${account.id}`)}
                                className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                              >
                                {copiedField === `email-${account.id}` ? (
                                  <Check className="w-4 h-4 text-green-500" />
                                ) : (
                                  <Copy className="w-4 h-4 text-slate-500" />
                                )}
                              </button>
                            </div>

                            <div className="flex items-center space-x-2 p-3 rounded-xl bg-slate-100/50 dark:bg-slate-700/50">
                              <Lock className="w-4 h-4 text-slate-500" />
                              <span className="text-sm font-mono text-slate-700 dark:text-slate-300 flex-1">
                                {account.password}
                              </span>
                              <button
                                onClick={() => copyToClipboard(account.password, `password-${account.id}`)}
                                className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                              >
                                {copiedField === `password-${account.id}` ? (
                                  <Check className="w-4 h-4 text-green-500" />
                                ) : (
                                  <Copy className="w-4 h-4 text-slate-500" />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Login Button */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectAccount(account)}
                        className={`px-6 py-3 rounded-2xl bg-gradient-to-r ${roleColors[account.role]} text-white font-bold hover:shadow-lg transition-all duration-300 ml-4`}
                      >
                        Se connecter
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Instructions */}
              <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-blue-500/10 to-violet-500/10 border border-blue-500/20">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  Instructions d'utilisation
                </h3>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span>Cliquez sur "Se connecter" pour accéder directement au dashboard du rôle</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-violet-500"></div>
                    <span>Utilisez les icônes de copie pour copier les identifiants manuellement</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
                    <span>Chaque rôle a des fonctionnalités et une interface spécifiques</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                    <span>Les données sont simulées mais réalistes pour une démonstration complète</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DemoAccountsModal;