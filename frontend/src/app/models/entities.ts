export interface Formation {
  id: string;
  nom: string;
  description?: string;
  duree?: string;
  domaine?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Etudiant {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  age: number;
  niveau: 'L1' | 'L2' | 'L3' | 'M1' | 'M2';
  formation: Formation | string | null;
  photo?: string;
  createdAt?: string;
  updatedAt?: string;
}
