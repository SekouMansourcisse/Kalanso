import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Building2, GraduationCap, ArrowRight, ArrowLeft } from 'lucide-react';
import ParticleBackground from '../../components/ui/ParticleBackground';

const RegisterPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    // Step 1
    firstName: '',
    lastName: '',
    email: '',
    role: 'school-admin',
    // Step 2
    schoolName: '',
    schoolAddress: '',
    schoolPhone: '',
    // Step 3
    password: '',
    confirmPassword: '',
    acceptTerms: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value
    });
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-3xl font-bold mb-2 text-slate-900 dark:text-white">
          Informations personnelles
        </h2>
        <p className="text-slate-600 dark:text-slate-300">
          Commençons par vos informations de base
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Prénom
          </label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/50 dark:bg-white/10 border border-white/20 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 text-slate-900 dark:text-white placeholder-slate-500"
              placeholder="Votre prénom"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Nom
          </label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/50 dark:bg-white/10 border border-white/20 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 text-slate-900 dark:text-white placeholder-slate-500"
              placeholder="Votre nom"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Adresse email
        </label>
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/50 dark:bg-white/10 border border-white/20 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 text-slate-900 dark:text-white placeholder-slate-500"
            placeholder="votre@email.com"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Rôle
        </label>
        <select
          name="role"
          value={formData.role}
          onChange={handleInputChange}
          className="w-full px-4 py-4 rounded-2xl bg-white/50 dark:bg-white/10 border border-white/20 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 text-slate-900 dark:text-white"
        >
          <option value="school-admin">Directeur d'école</option>
          <option value="teacher">Professeur</option>
          <option value="parent">Parent</option>
        </select>
      </div>
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-3xl font-bold mb-2 text-slate-900 dark:text-white">
          Informations de l'école
        </h2>
        <p className="text-slate-600 dark:text-slate-300">
          Détails de votre établissement scolaire
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Nom de l'école
        </label>
        <div className="relative">
          <Building2 className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            name="schoolName"
            value={formData.schoolName}
            onChange={handleInputChange}
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/50 dark:bg-white/10 border border-white/20 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 text-slate-900 dark:text-white placeholder-slate-500"
            placeholder="École Excellence"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Adresse de l'école
        </label>
        <input
          type="text"
          name="schoolAddress"
          value={formData.schoolAddress}
          onChange={handleInputChange}
          className="w-full px-4 py-4 rounded-2xl bg-white/50 dark:bg-white/10 border border-white/20 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 text-slate-900 dark:text-white placeholder-slate-500"
          placeholder="Adresse complète"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Téléphone de l'école
        </label>
        <input
          type="tel"
          name="schoolPhone"
          value={formData.schoolPhone}
          onChange={handleInputChange}
          className="w-full px-4 py-4 rounded-2xl bg-white/50 dark:bg-white/10 border border-white/20 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 text-slate-900 dark:text-white placeholder-slate-500"
          placeholder="+225 XX XX XX XX"
        />
      </div>
    </motion.div>
  );

  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-3xl font-bold mb-2 text-slate-900 dark:text-white">
          Sécurité du compte
        </h2>
        <p className="text-slate-600 dark:text-slate-300">
          Créez un mot de passe sécurisé
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Mot de passe
        </label>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/50 dark:bg-white/10 border border-white/20 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 text-slate-900 dark:text-white placeholder-slate-500"
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Confirmer le mot de passe
        </label>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/50 dark:bg-white/10 border border-white/20 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 text-slate-900 dark:text-white placeholder-slate-500"
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <label className="flex items-start space-x-3">
        <input
          type="checkbox"
          name="acceptTerms"
          checked={formData.acceptTerms}
          onChange={handleInputChange}
          className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500/20 mt-0.5"
        />
        <span className="text-sm text-slate-600 dark:text-slate-300">
          J'accepte les{' '}
          <Link to="/terms" className="text-blue-600 dark:text-blue-400 hover:underline">
            conditions d'utilisation
          </Link>{' '}
          et la{' '}
          <Link to="/privacy" className="text-blue-600 dark:text-blue-400 hover:underline">
            politique de confidentialité
          </Link>
        </span>
      </label>
    </motion.div>
  );

  return (
    <div className="min-h-screen relative overflow-hidden">
      <ParticleBackground />
      
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-100 to-violet-200 dark:from-slate-900 dark:via-blue-900 dark:to-violet-950"></div>
      
      <div className="relative z-10 min-h-screen flex">
        {/* Left Side - Progress */}
        <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-lg"
          >
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center mb-8">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
            
            <h1 className="text-5xl font-black mb-6 bg-gradient-to-r from-slate-900 to-blue-700 dark:from-white dark:to-blue-300 bg-clip-text text-transparent">
              Rejoignez Kalanso
            </h1>
            
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed mb-12">
              Créez votre compte et commencez à transformer la gestion de votre établissement scolaire.
            </p>

            {/* Progress Steps */}
            <div className="space-y-4">
              <div className={`flex items-center space-x-4 ${currentStep >= 1 ? 'text-blue-600' : 'text-slate-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-slate-300 text-slate-600'}`}>
                  1
                </div>
                <span className="font-medium">Informations personnelles</span>
              </div>
              
              <div className={`flex items-center space-x-4 ${currentStep >= 2 ? 'text-blue-600' : 'text-slate-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-slate-300 text-slate-600'}`}>
                  2
                </div>
                <span className="font-medium">Informations de l'école</span>
              </div>
              
              <div className={`flex items-center space-x-4 ${currentStep >= 3 ? 'text-blue-600' : 'text-slate-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 3 ? 'bg-blue-600 text-white' : 'bg-slate-300 text-slate-600'}`}>
                  3
                </div>
                <span className="font-medium">Sécurité du compte</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-md"
          >
            <div className="bg-white/60 dark:bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
              {/* Mobile Progress */}
              <div className="lg:hidden mb-6">
                <div className="flex items-center justify-center space-x-2 mb-4">
                  {[1, 2, 3].map((step) => (
                    <div
                      key={step}
                      className={`w-3 h-3 rounded-full ${
                        step <= currentStep ? 'bg-blue-600' : 'bg-slate-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-center text-sm text-slate-600 dark:text-slate-300">
                  Étape {currentStep} sur 3
                </p>
              </div>

              <form className="space-y-6">
                {currentStep === 1 && renderStep1()}
                {currentStep === 2 && renderStep2()}
                {currentStep === 3 && renderStep3()}

                {/* Navigation Buttons */}
                <div className="flex space-x-4">
                  {currentStep > 1 && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={prevStep}
                      className="flex-1 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <ArrowLeft className="w-5 h-5" />
                      <span>Précédent</span>
                    </motion.button>
                  )}
                  
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={currentStep === 3 ? undefined : nextStep}
                    className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>{currentStep === 3 ? 'Créer le compte' : 'Suivant'}</span>
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </form>

              {/* Login Link */}
              <div className="text-center mt-6">
                <span className="text-slate-600 dark:text-slate-300">
                  Déjà un compte ?{' '}
                </span>
                <Link
                  to="/login"
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
                >
                  Se connecter
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;