
export enum UnitStatus {
  OCCUPIED = 'Band',
  AVAILABLE = 'Bo\'sh',
  MAINTENANCE = 'Ta\'mirlashda',
  RESERVED = 'Band qilingan'
}

export enum PropertyType {
  OFFICE = 'Ofis',
  RETAIL = 'Savdo',
  COWORKING = 'Kovorking',
  WAREHOUSE = 'Ombor'
}

export interface Building {
  id: string;
  name: string;
  address: string;
  totalFloors: number;
}

export interface PropertyCoordinates {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PropertyUnit {
  id: string;
  buildingId: string;
  name: string;
  type: PropertyType;
  sqm: number;
  ratePerSqm: number;
  status: UnitStatus;
  tenantName?: string;
  tenantId?: string; // Linked to Tenant ID
  leaseEnd?: string;
  maintenanceTickets: number;
  monthlyRevenue: number;
  floor: number;
  coordinates: PropertyCoordinates;
  debtAmount?: number;
  paymentStatus?: 'PAID' | 'PARTIAL' | 'UNPAID';
  noticeDate?: string;
}

export interface Tenant {
  id: string;
  name: string;
  type: 'PARENT' | 'SUBSIDIARY' | 'INDEPENDENT';
  parentId?: string; // If SUBSIDIARY, links to PARENT
  contactPerson: string;
  email: string;
  phone: string;
  industry: string;
  joinedDate: string;
  loyalty: {
    tier: 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM';
    points: number;
    benefits: string[];
    discountRate: number; // Percentage
  };
}

export interface FinancialMetric {
  month: string;
  revenue: number;
  expenses: number;
  noi: number;
}

export interface Alert {
  id: string;
  type: 'CRITICAL' | 'WARNING' | 'INFO';
  message: string;
  category: 'Kommunal' | 'Moliya' | 'Texnik' | 'Ijara';
  date: string;
  relatedUnitId?: string;
}

export interface AIAnalysisResult {
  recommendation: string;
  confidence: number;
  reasoning: string[];
  forecastData?: { label: string; value: number }[];
}

export type ViewState = 'DASHBOARD' | 'RENTAL' | 'FINANCE' | 'FACILITY' | 'AI_ADVISOR' | 'CRM' | 'SETTINGS';

/* Added UserRole to fix missing type in App.tsx */
export type UserRole = 'ADMIN' | 'MANAGER' | 'TENANT';

export interface Task {
  id: string;
  title: string;
  assignee: string;
  status: 'Kutilmoqda' | 'Bajarilmoqda' | 'Yakunlandi';
  priority: 'Yuqori' | 'O\'rta' | 'Past';
  dueDate: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  status: 'Faol' | 'Ta\'tilda';
  salary: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: 'Elektronika' | 'Mebel' | 'Santexnika' | 'HVAC' | 'Boshqa';
  location: string;
  condition: 'Yaxshi' | 'O\'rtacha' | 'Ta\'mir talab' | 'Yaroqsiz';
  status: 'Foydalanishda' | 'Omborda' | 'Ta\'mirda';
  purchaseDate: string;
  purchaseCost: number;
  assignedTo?: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: 'Ijara' | 'Kommunal' | 'Texnik' | 'Oylik' | 'Soliq';
  amount: number;
  type: 'Kirim' | 'Chiqim';
  unitId?: string;
}
