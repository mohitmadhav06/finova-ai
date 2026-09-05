import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, BusinessProfile } from '../types/auth';
import { StorageService, KEYS } from '../services/storageService';
import { INITIAL_BUSINESS_PROFILE } from '../services/demoData';

interface AuthContextType {
  user: UserProfile | null;
  business: BusinessProfile;
  isAuthenticated: boolean;
  isOnboarded: boolean;
  login: (email: string, password?: string) => Promise<boolean>;
  loginDemo: (type: 'saas' | 'd2c' | 'agency') => void;
  signup: (userData: Partial<UserProfile>, businessData: Partial<BusinessProfile>) => Promise<boolean>;
  logout: () => void;
  completeOnboarding: (bizData: Partial<BusinessProfile>) => void;
  updateUserProfile: (data: Partial<UserProfile>) => void;
  updateBusinessProfile: (data: Partial<BusinessProfile>) => void;
}

const DEFAULT_USER: UserProfile = {
  id: 'usr_balaji_finova',
  name: 'Vikram Malhotra',
  email: 'founder@nexusflow.in',
  role: 'Founder / CEO',
  isEmailVerified: true,
  createdAt: new Date().toISOString(),
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    return StorageService.getItem<UserProfile | null>(KEYS.USER, DEFAULT_USER);
  });

  const [business, setBusiness] = useState<BusinessProfile>(() => {
    return StorageService.getItem<BusinessProfile>(KEYS.BUSINESS, INITIAL_BUSINESS_PROFILE);
  });

  const [isOnboarded, setIsOnboarded] = useState<boolean>(() => {
    return localStorage.getItem('finova_is_onboarded') !== 'false';
  });

  useEffect(() => {
    if (user) {
      StorageService.setItem(KEYS.USER, user);
    } else {
      localStorage.removeItem(KEYS.USER);
    }
  }, [user]);

  useEffect(() => {
    StorageService.setItem(KEYS.BUSINESS, business);
  }, [business]);

  const login = async (email: string): Promise<boolean> => {
    const loggedUser: UserProfile = {
      id: `usr_${Math.random().toString(36).substring(2, 9)}`,
      name: email.split('@')[0].replace('.', ' ').toUpperCase(),
      email,
      role: 'Founder / CEO',
      isEmailVerified: true,
      createdAt: new Date().toISOString(),
    };
    setUser(loggedUser);
    setIsOnboarded(true);
    localStorage.setItem('finova_is_onboarded', 'true');
    return true;
  };

  const loginDemo = (type: 'saas' | 'd2c' | 'agency') => {
    if (type === 'saas') {
      setUser({
        id: 'usr_saas_demo',
        name: 'Aakash Singhania',
        email: 'aakash@nexusflow.io',
        role: 'Founder / CEO',
        isEmailVerified: true,
        createdAt: new Date().toISOString(),
      });
      setBusiness({
        id: 'biz_saas_demo',
        name: 'NexusFlow SaaS Platform',
        industry: 'SaaS / B2B Software',
        businessModel: 'Subscription (MRR)',
        monthlyRevenueRange: '₹20L - ₹50L',
        primaryCurrency: 'INR',
        country: 'India',
        employeeCount: 14,
        fixedMonthlyExpense: 850000,
        variableMonthlyExpense: 320000,
        safetyCashThreshold: 1200000,
      });
    } else if (type === 'd2c') {
      setUser({
        id: 'usr_d2c_demo',
        name: 'Rhea Kapoor',
        email: 'rhea@organickart.in',
        role: 'Founder / CEO',
        isEmailVerified: true,
        createdAt: new Date().toISOString(),
      });
      setBusiness({
        id: 'biz_d2c_demo',
        name: 'OrganicKart Wellness D2C',
        industry: 'E-commerce & D2C',
        businessModel: 'One-time Transactions',
        monthlyRevenueRange: '₹50L - ₹1.5Cr',
        primaryCurrency: 'INR',
        country: 'India',
        employeeCount: 22,
        fixedMonthlyExpense: 1400000,
        variableMonthlyExpense: 950000,
        safetyCashThreshold: 2500000,
      });
    } else {
      setUser({
        id: 'usr_agency_demo',
        name: 'Devendra Patel',
        email: 'dev@pixelcraft.agency',
        role: 'Founder / CEO',
        isEmailVerified: true,
        createdAt: new Date().toISOString(),
      });
      setBusiness({
        id: 'biz_agency_demo',
        name: 'PixelCraft Growth Agency',
        industry: 'Agency / Services',
        businessModel: 'Retainer / Milestone',
        monthlyRevenueRange: '₹20L - ₹50L',
        primaryCurrency: 'INR',
        country: 'India',
        employeeCount: 10,
        fixedMonthlyExpense: 650000,
        variableMonthlyExpense: 180000,
        safetyCashThreshold: 900000,
      });
    }
    setIsOnboarded(true);
    localStorage.setItem('finova_is_onboarded', 'true');
  };

  const signup = async (userData: Partial<UserProfile>, businessData: Partial<BusinessProfile>): Promise<boolean> => {
    const newUser: UserProfile = {
      id: `usr_${Math.random().toString(36).substring(2, 9)}`,
      name: userData.name || 'New Founder',
      email: userData.email || 'founder@example.com',
      role: userData.role || 'Founder / CEO',
      isEmailVerified: true,
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);

    const newBiz: BusinessProfile = {
      ...INITIAL_BUSINESS_PROFILE,
      ...businessData,
      id: `biz_${Math.random().toString(36).substring(2, 9)}`,
    };
    setBusiness(newBiz);
    setIsOnboarded(false);
    localStorage.setItem('finova_is_onboarded', 'false');
    return true;
  };

  const completeOnboarding = (bizData: Partial<BusinessProfile>) => {
    setBusiness(prev => ({ ...prev, ...bizData }));
    setIsOnboarded(true);
    localStorage.setItem('finova_is_onboarded', 'true');
  };

  const updateUserProfile = (data: Partial<UserProfile>) => {
    setUser(prev => (prev ? { ...prev, ...data } : null));
  };

  const updateBusinessProfile = (data: Partial<BusinessProfile>) => {
    setBusiness(prev => ({ ...prev, ...data }));
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        business,
        isAuthenticated: !!user,
        isOnboarded,
        login,
        loginDemo,
        signup,
        logout,
        completeOnboarding,
        updateUserProfile,
        updateBusinessProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
