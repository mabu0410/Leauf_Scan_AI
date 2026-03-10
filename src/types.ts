export interface Plant {
  id: string;
  name: string;
  latinName: string;
  category: string;
  image: string;
  thumbnail: string;
  healthScore: number;
  lastScanned: string;
  location: string;
  daysTracked: number;
  totalScans: number;
  status: 'healthy' | 'warning' | 'critical';
  nextScan: string;
  notes: string;
}

export interface Disease {
  id: string;
  name: string;
  severity: 'healthy' | 'moderate' | 'severe';
  confidence: number;
  description: string;
  symptoms: string[];
  treatment: string[];
  prevention: string[];
  affectedArea: number;
  image: string;
}

export interface ScanHistory {
  id: string;
  plantName: string;
  date: string;
  result: string;
  severity: 'healthy' | 'moderate' | 'severe';
  image: string;
  confidence: number;
}

export interface DiseaseLibraryItem {
  id: string;
  name: string;
  plant: string;
  severity: 'healthy' | 'moderate' | 'severe';
  casesThisMonth: number;
  image: string;
}

// Navigation Types
export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  MainTabs: undefined;
  Scan: undefined;
  Result: { result: Disease };
  DiseaseDetail: { diseaseId: string };
  PlantDetail: { plantId: string };
  AddPlant: undefined;
  EditPlant: { plantId: string };
  Search: undefined;
};

export type BottomTabParamList = {
  Home: undefined;
  Garden: undefined;
  ScanTab: undefined;
  History: undefined;
  Profile: undefined;
};
