export interface DemoAccount {
  id: string;
  email: string;
  password: string;
  role: 'super-admin' | 'school-admin' | 'teacher' | 'parent' | 'student';
  name: string;
  avatar: string;
  school?: string;
  description: string;
}

export const demoAccounts: DemoAccount[] = [
  {
    id: '1',
    email: 'admin@kalanso.com',
    password: 'demo123',
    role: 'super-admin',
    name: 'Sarah Koné',
    avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
    description: 'Super Admin - Vue globale de la plateforme Kalanso'
  },
  {
    id: '2',
    email: 'directeur@excellence-abidjan.ci',
    password: 'demo123',
    role: 'school-admin',
    name: 'Dr. Aminata Traoré',
    avatar: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=150',
    school: 'École Excellence Abidjan',
    description: 'Directrice - Gestion complète de l\'établissement'
  },
  {
    id: '3',
    email: 'prof.kone@excellence-abidjan.ci',
    password: 'demo123',
    role: 'teacher',
    name: 'Prof. Ibrahim Koné',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
    school: 'École Excellence Abidjan',
    description: 'Professeur de Mathématiques - Classes de 3ème et 2nde'
  },
  {
    id: '4',
    email: 'fatou.diallo@gmail.com',
    password: 'demo123',
    role: 'parent',
    name: 'Fatou Diallo',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150',
    school: 'École Excellence Abidjan',
    description: 'Parent - Suivi de 2 enfants (Aïcha et Moussa)'
  },
  {
    id: '5',
    email: 'aicha.diallo@student.excellence-abidjan.ci',
    password: 'demo123',
    role: 'student',
    name: 'Aïcha Diallo',
    avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
    school: 'École Excellence Abidjan',
    description: 'Élève en classe de 3ème A - Excellente en mathématiques'
  }
];

export const getDemoAccountByEmail = (email: string): DemoAccount | undefined => {
  return demoAccounts.find(account => account.email === email);
};

export const getDemoAccountsByRole = (role: string): DemoAccount[] => {
  return demoAccounts.filter(account => account.role === role);
};