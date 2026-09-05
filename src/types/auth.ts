export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'Founder / CEO' | 'CFO / Finance Head' | 'Finance Manager' | 'Accountant';
  avatarUrl?: string;
  isEmailVerified: boolean;
  createdAt: string;
}

export interface BusinessProfile {
  id: string;
  name: string;
  industry: 'SaaS / B2B Software' | 'E-commerce & D2C' | 'Agency / Services' | 'EdTech / Media' | 'Fintech' | 'Healthcare';
  businessModel: 'Subscription (MRR)' | 'One-time Transactions' | 'Usage-based' | 'Retainer / Milestone';
  monthlyRevenueRange: '₹5L - ₹20L' | '₹20L - ₹50L' | '₹50L - ₹1.5Cr' | '₹1.5Cr+';
  primaryCurrency: 'INR';
  country: 'India';
  employeeCount: number;
  fixedMonthlyExpense: number; // e.g. Rent, Salaries
  variableMonthlyExpense: number; // Ads, software, AWS
  safetyCashThreshold: number; // Minimum cash reserve target (e.g. ₹10,00,000)
}
