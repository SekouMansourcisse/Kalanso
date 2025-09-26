import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Users, GraduationCap, BookOpen, MessageCircle, Twitter, Linkedin, Facebook } from 'lucide-react';
import ParticleBackground from '../components/ui/ParticleBackground';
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

  const handleDemoLogin = (account: DemoAccount) => {
    setShowDemoModal(false);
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
    setTimeout(() => navigate(dashboardRoutes[account.role]), 500);
  };

  // Variants pour les sections générales
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  // Variants pour les conteneurs avec enfants en décalage
  const staggerContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      }
    }
  };

  // Variants pour les enfants d'un conteneur en décalage
  const staggerItemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };
  
  // Variants pour l'animation du texte du héros
  const heroTextContainer = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const heroTextLine = {
    hidden: { opacity: 0, y: '100%' },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.2, 0.6, 0.2, 1] } 
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 overflow-x-hidden">
      <ParticleBackground />
      
      <header className="relative z-50 px-6 py-4">
        {/* ... (Navigation code remains the same) ... */}
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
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
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-6"
          >
            <Link to="/login" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors font-medium">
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
      </header>

      {/* Hero Section */}
      <motion.section
        variants={staggerContainerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 px-6 py-20 md:py-32"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div>
            <motion.h1 
              variants={heroTextContainer}
              className="text-5xl md:text-7xl font-black mb-6 leading-tight"
            >
              <span className="block overflow-hidden">
                <motion.span variants={heroTextLine} className="block bg-gradient-to-r from-slate-900 via-blue-700 to-violet-700 dark:from-white dark:via-blue-300 dark:to-violet-300 bg-clip-text text-transparent">
                  L'avenir de l'éducation
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span variants={heroTextLine} className="block bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent mt-2">
                  commence ici.
                </motion.span>
              </span>
            </motion.h1>
            <motion.p variants={staggerItemVariants} className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed mb-8">
              Kalanso est la plateforme tout-en-un qui connecte les écoles, les enseignants, les parents et les élèves à travers l'Afrique.
            </motion.p>
            <motion.div variants={staggerItemVariants} className="flex flex-col sm:flex-row items-start gap-4">
              {/* ... (Buttons code remains the same) ... */}
              <Link 
                to="/register"
                className="group w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-blue-500/25 transform hover:-translate-y-2 transition-all duration-500 flex items-center justify-center space-x-2"
              >
                <span>Demander une démo</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button 
                onClick={() => setShowDemoModal(true)}
                className="group w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 text-slate-700 dark:text-white font-bold text-lg hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Play className="w-5 h-5" />
                <span>Tester en direct</span>
              </button>
            </motion.div>
          </motion.div>
          <motion.div 
            variants={staggerItemVariants}
            className="relative"
          >
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-violet-500 rounded-3xl opacity-20 blur-2xl"></div>
            <motion.img 
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
              src="https://placehold.co/600x450/E2E8F0/4A5568?text=Élèves+africains+souriants+en+classe"
              alt="Élèves africains utilisant Kalanso"
              className="relative rounded-3xl shadow-2xl shadow-slate-900/20 w-full h-auto object-cover"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section 
        variants={staggerContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="px-6 py-20 bg-white dark:bg-slate-800/50"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={staggerItemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Une plateforme, des possibilités infinies.</h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Tous les outils dont votre établissement a besoin pour réussir à l'ère du numérique.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div variants={staggerItemVariants}><FeatureCard icon={Users} title="Gestion Intégrée" description="Gérez élèves, professeurs, classes et parents depuis une interface unifiée et simple d'utilisation." color="blue" /></motion.div>
            <motion.div variants={staggerItemVariants}><FeatureCard icon={BookOpen} title="Suivi Pédagogique" description="Carnets de notes numériques, gestion des absences, et communication des devoirs en temps réel." color="violet" /></motion.div>
            <motion.div variants={staggerItemVariants}><FeatureCard icon={MessageCircle} title="Communication Facilitée" description="Un portail de messagerie sécurisé pour connecter l'administration, les enseignants et les parents." color="cyan" /></motion.div>
          </div>
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section 
        variants={staggerContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="px-6 py-20"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={staggerItemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Ils transforment leur école avec Kalanso</h2>
            <p className="text-xl text-slate-600 dark:text-slate-300">Découvrez pourquoi ils nous font confiance.</p>
          </motion.div>
          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div variants={staggerItemVariants}><TestimonialCard name="Mme. Aïssata Koné" role="Directrice d'école, Bamako" content="Kalanso a non seulement modernisé notre administration, mais a aussi renforcé le lien avec les parents. C'est un outil indispensable." avatar="https://placehold.co/150x150/E2E8F0/4A5568?text=Directrice" /></motion.div>
            <motion.div variants={staggerItemVariants}><TestimonialCard name="Mr. Samuel Ouedraogo" role="Professeur de Sciences, Ouagadougou" content="Je gagne un temps précieux sur la gestion des notes et des présences. L'interface est incroyablement intuitive. Mes élèves adorent !" avatar="https://placehold.co/150x150/CBD5E0/4A5568?text=Professeur" /></motion.div>
            <motion.div variants={staggerItemVariants}><TestimonialCard name="M. et Mme. Diop" role="Parents d'élève, Dakar" content="Enfin une application qui nous permet de suivre la scolarité de notre fils en temps réel. C'est simple, efficace et très rassurant." avatar="https://placehold.co/150x150/BEE3F8/2C5282?text=Parents" /></motion.div>
          </div>
        </div>
      </motion.section>

      {/* Pricing */}
      <motion.section 
        variants={staggerContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="px-6 py-20 bg-white dark:bg-slate-800/50"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={staggerItemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Des tarifs justes et transparents</h2>
            <p className="text-xl text-slate-600 dark:text-slate-300">Une solution pour chaque taille d'établissement.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div variants={staggerItemVariants}><PricingCard title="Essentiel" price="15000" period="/mois" features={["Jusqu'à 100 élèves", "Gestion des notes", "Gestion des présences", "Support par email"]} color="slate" /></motion.div>
            <motion.div variants={staggerItemVariants}><PricingCard title="Pro" price="35000" period="/mois" features={["Jusqu'à 500 élèves", "Toutes les fonctionnalités Essentiel", "Portail Parents & Élèves", "Messagerie intégrée", "Support prioritaire"]} color="blue" popular={true} /></motion.div>
            <motion.div variants={staggerItemVariants}><PricingCard title="Institution" price="Sur devis" period="" features={["Élèves illimités", "Toutes les fonctionnalités Pro", "Marque blanche", "Formations et support dédié"]} color="violet" /></motion.div>
          </div>
        </div>
      </motion.section>

      {/* ... (Final CTA and Footer code remains the same) ... */}
      <motion.section variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-blue-500/10 to-violet-500/10 backdrop-blur-xl border border-white/20 rounded-3xl p-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Prêt à faire passer votre école au niveau supérieur ?</h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
              Planifiez une démo personnalisée avec notre équipe ou commencez dès aujourd'hui.
            </p>
            <Link 
              to="/register"
              className="inline-flex items-center px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-bold text-lg hover:shadow-2xl hover:shadow-blue-500/25 transform hover:-translate-y-2 transition-all duration-500 space-x-2"
            >
              <span>Commencer gratuitement</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </motion.section>

      <footer className="relative z-10 px-6 py-12 bg-slate-100 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">Kalanso</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400">L'éducation réinventée pour l'Afrique.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:col-span-3 gap-8">
            <div>
              <h4 className="font-bold mb-4">Produit</h4>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li><Link to="#" className="hover:text-blue-500">Fonctionnalités</Link></li>
                <li><Link to="#" className="hover:text-blue-500">Tarifs</Link></li>
                <li><Link to="#" className="hover:text-blue-500">Sécurité</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li><Link to="#" className="hover:text-blue-500">À propos</Link></li>
                <li><Link to="#" className="hover:text-blue-500">Carrières</Link></li>
                <li><Link to="#" className="hover:text-blue-500">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Légal</h4>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li><Link to="#" className="hover:text-blue-500">Confidentialité</Link></li>
                <li><Link to="#" className="hover:text-blue-500">Conditions</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
          <p className="text-slate-500 dark:text-slate-400">&copy; {new Date().getFullYear()} Kalanso. Tous droits réservés.</p>
          <div className="flex space-x-4">
            <Link to="#" className="text-slate-500 hover:text-blue-500"><Twitter /></Link>
            <Link to="#" className="text-slate-500 hover:text-blue-500"><Linkedin /></Link>
            <Link to="#" className="text-slate-500 hover:text-blue-500"><Facebook /></Link>
          </div>
        </div>
      </footer>
      
      <DemoAccountsModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
        onSelectAccount={handleDemoLogin}
      />
    </div>
  );
};

export default LandingPage;