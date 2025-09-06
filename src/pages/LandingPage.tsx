import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Users, GraduationCap, BookOpen, Trophy, Sparkles } from 'lucide-react';
import ParticleBackground from '../components/ui/ParticleBackground';
import MetricCard from '../components/ui/MetricCard';
import FeatureCard from '../components/ui/FeatureCard';
import TestimonialCard from '../components/ui/TestimonialCard';
import PricingCard from '../components/ui/PricingCard';
import DemoAccountsModal from '../components/ui/DemoAccountsModal';
import { DemoAccount } from '../data/demoAccounts';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const LandingPage = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [showDemoModal, setShowDemoModal] = React.useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const handleDemoLogin = (account: DemoAccount) => {
    setShowDemoModal(false);
    
    // Login user in auth store
    login({
      id: account.id,
      name: account.name,
      email: account.email,
      role: account.role,
      avatar: account.avatar,
      school: account.school
    });
    
    const dashboardRoutes = {
      'super-admin': '/dashboard/super-admin',
      'school-admin': '/dashboard/school-admin',
      'teacher': '/dashboard/teacher',
      'parent': '/dashboard/parent',
      'student': '/dashboard/student'
    };
    
    setTimeout(() => {
      navigate(dashboardRoutes[account.role]);
    }, 500);
  };
  return (
    <div className="relative overflow-hidden">
      <ParticleBackground />
      
      {/* Navigation */}
      <nav className="relative z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              Kalanso
            </span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-6"
          >
            <Link to="/login" className="text-slate-600 hover:text-blue-600 transition-colors">
              Connexion
            </Link>
            <Link 
              to="/register"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 transform hover:-translate-y-1 transition-all duration-300"
            >
              Commencer
            </Link>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 px-6 py-20"
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.div variants={itemVariants} className="mb-8">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-violet-500/10 border border-blue-500/20 mb-6">
              <Sparkles className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-medium text-blue-600">L'avenir de l'éducation africaine</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black mb-6">
              <span className="bg-gradient-to-r from-slate-900 via-blue-700 to-violet-700 dark:from-white dark:via-blue-300 dark:to-violet-300 bg-clip-text text-transparent">
                L'Éducation
              </span>
              <br />
              <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
                Réinventée
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Kalanso transforme la gestion scolaire avec une plateforme SaaS moderne, 
              intuitive et puissante, spécialement conçue pour l'écosystème éducatif africain.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link 
              to="/register"
              className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-blue-500/25 transform hover:-translate-y-2 transition-all duration-500 flex items-center space-x-2"
            >
              <span>Découvrir Kalanso</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <button 
              onClick={() => setShowDemoModal(true)}
              className="group px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 text-slate-700 dark:text-white font-bold text-lg hover:bg-white/20 transition-all duration-300 flex items-center space-x-2"
            >
              <Play className="w-5 h-5" />
              <span>Tester la démo</span>
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <MetricCard title="Écoles" value="1,247" suffix="+" color="blue" />
            <MetricCard title="Élèves" value="45.8K" suffix="+" color="violet" />
            <MetricCard title="Professeurs" value="3,250" suffix="+" color="cyan" />
            <MetricCard title="Pays" value="8" suffix="" color="orange" />
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-blue-700 dark:from-white dark:to-blue-300 bg-clip-text text-transparent">
              Fonctionnalités Révolutionnaires
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Une suite complète d'outils modernes pour transformer votre établissement scolaire
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Users}
              title="Gestion Multi-Rôles"
              description="Interface adaptée pour chaque acteur : admins, professeurs, parents et élèves"
              color="blue"
            />
            <FeatureCard 
              icon={BookOpen}
              title="Suivi Pédagogique"
              description="Notes, présences, bulletins et statistiques en temps réel"
              color="violet"
            />
            <FeatureCard 
              icon={Trophy}
              title="Analyses Avancées"
              description="Tableaux de bord interactifs avec insights personnalisés"
              color="cyan"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-violet-700 dark:from-white dark:to-violet-300 bg-clip-text text-transparent">
              Ils Nous Font Confiance
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard 
              name="Dr. Aminata Traoré"
              role="Directrice, École Primaire Excellence"
              content="Kalanso a révolutionné notre gestion administrative. Interface magnifique et très intuitive."
              avatar="https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150"
            />
            <TestimonialCard 
              name="Prof. Ibrahim Kone"
              role="Enseignant de Mathématiques"
              content="La saisie des notes n'a jamais été aussi simple. Les parents sont ravis du suivi en temps réel."
              avatar="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150"
            />
            <TestimonialCard 
              name="Fatou Diallo"
              role="Parent d'élève"
              content="Je peux suivre les résultats de mes enfants où que je sois. Interface moderne et facile à utiliser."
              avatar="https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=150"
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-orange-600 dark:from-white dark:to-orange-400 bg-clip-text text-transparent">
              Tarifs Transparents
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Choisissez la formule adaptée à votre établissement
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <PricingCard 
              title="Freemium"
              price="0"
              period="Gratuit"
              features={["50 élèves max", "Fonctionnalités de base", "Support email"]}
              color="slate"
            />
            <PricingCard 
              title="Basique"
              price="25000"
              period="/mois"
              features={["500 élèves", "Toutes les fonctionnalités", "Support prioritaire", "Mobile Money"]}
              color="blue"
              popular={true}
            />
            <PricingCard 
              title="Premium"
              price="45000"
              period="/mois"
              features={["Élèves illimités", "Analyses avancées", "Support 24/7", "Personnalisation"]}
              color="violet"
            />
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-500/10 to-violet-500/10 backdrop-blur-xl border border-white/20 rounded-3xl p-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              Prêt à Révolutionner Votre École ?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
              Rejoignez les milliers d'établissements qui font déjà confiance à Kalanso
            </p>
            <Link 
              to="/register"
              className="inline-flex items-center px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-blue-500/25 transform hover:-translate-y-2 transition-all duration-500 space-x-2"
            >
              <span>Commencer Gratuitement</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
      
      {/* Demo Accounts Modal */}
      <DemoAccountsModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
        onSelectAccount={handleDemoLogin}
      />
    </div>
  );
};

export default LandingPage;