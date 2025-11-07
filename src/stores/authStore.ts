import { create } from 'zustand';
import type { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  verifyResetToken: (token: string, newPassword: string) => Promise<void>;
  setUser: (user: User) => void;
  setToken: (token: string) => void;
}

interface RegisterData {
  email: string;
  password: string;
  name: string;
  confirmPassword: string;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  isLoading: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    try {
      // TODO: 替换为实际API调用
      const response = await mockLogin(email, password);
      
      const { user, token } = response.data;
      
      localStorage.setItem('token', token);
      set({ 
        user, 
        token, 
        isAuthenticated: true, 
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  register: async (userData: RegisterData) => {
    set({ isLoading: true });
    try {
      // TODO: 替换为实际API调用
      const response = await mockRegister(userData);
      
      const { user, token } = response.data;
      
      localStorage.setItem('token', token);
      set({ 
        user, 
        token, 
        isAuthenticated: true, 
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ 
      user: null, 
      token: null, 
      isAuthenticated: false 
    });
  },

  updateProfile: async (userData: Partial<User>) => {
    const { user } = get();
    if (!user) throw new Error('用户未登录');

    set({ isLoading: true });
    try {
      // TODO: 替换为实际API调用
      const response = await mockUpdateProfile(user.id, userData);
      
      set({ 
        user: { ...user, ...response.data }, 
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  resetPassword: async (email: string) => {
    set({ isLoading: true });
    try {
      // TODO: 替换为实际API调用
      await mockResetPassword(email);
      set({ isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  verifyResetToken: async (token: string, newPassword: string) => {
    set({ isLoading: true });
    try {
      // TODO: 替换为实际API调用
      await mockVerifyResetToken(token, newPassword);
      set({ isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  setUser: (user: User) => set({ user }),
  setToken: (token: string) => {
    localStorage.setItem('token', token);
    set({ token, isAuthenticated: true });
  },
}));

// Mock API functions - 这些将在实际开发中替换为真实的API调用
async function mockLogin(email: string, password: string) {
  // 模拟API延迟
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (email === 'test@example.com' && password === 'password123') {
    return {
      success: true,
      message: '登录成功',
      data: {
        user: {
          id: '1',
          email: 'test@example.com',
          name: '浓墨',
          role: 'student' as const,
          language: 'zh' as const,
          timezone: 'GMT+8',
          autoEmailNotify: true,
          teamId: 'team1',
          marketId: 'market1'
        },
        token: 'mock-jwt-token-' + Date.now()
      }
    };
  } else {
    throw new Error('邮箱或密码错误');
  }
}

async function mockRegister(userData: RegisterData) {
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  if (userData.email === 'existing@example.com') {
    throw new Error('该邮箱已被注册');
  }
  
  return {
    success: true,
    message: '注册成功',
    data: {
      user: {
        id: 'new-user-' + Date.now(),
        email: userData.email,
        name: userData.name,
        role: 'student' as const,
        language: 'zh' as const,
        timezone: 'GMT+8',
        autoEmailNotify: true
      },
      token: 'mock-jwt-token-' + Date.now()
    }
  };
}

async function mockUpdateProfile(_userId: string, userData: Partial<User>) {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  return {
    success: true,
    message: '更新成功',
    data: userData
  };
}

async function mockResetPassword(email: string) {
  await new Promise(resolve => setTimeout(resolve, 1200));
  
  if (email === 'nonexistent@example.com') {
    throw new Error('该邮箱未注册');
  }
  
  return {
    success: true,
    message: '重置邮件已发送'
  };
}

async function mockVerifyResetToken(token: string, _newPassword: string) {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (token !== 'valid-reset-token') {
    throw new Error('重置链接已过期或无效');
  }
  
  return {
    success: true,
    message: '密码重置成功'
  };
}