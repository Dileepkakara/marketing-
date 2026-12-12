import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import type { Role, User } from '../../types';

export interface AuthenticationRepository {
  requestOtp(phone: string): Promise<{ success: boolean }>;
  verifyOtp(phone: string, otp: string, requestedRole?: Role): Promise<User>;
  restoreSession(): Promise<User | null>;
  clearSession(): Promise<void>;
}

export class DemoAuthenticationRepository implements AuthenticationRepository {
  private async setSession(value: string) {
    if (Platform.OS === 'web') {
      await AsyncStorage.setItem('fieldflow_demo_user', value);
      return;
    }
    await SecureStore.setItemAsync('fieldflow_demo_user', value);
  }
  private async getSession() {
    if (Platform.OS === 'web') return AsyncStorage.getItem('fieldflow_demo_user');
    try { return await SecureStore.getItemAsync('fieldflow_demo_user'); } catch { return null; }
  }
  private async clearStoredSession() {
    if (Platform.OS === 'web') {
      await AsyncStorage.removeItem('fieldflow_demo_user');
      return;
    }
    await SecureStore.deleteItemAsync('fieldflow_demo_user');
  }
  async requestOtp(phone: string) { return phone.replace(/\D/g, '').length >= 10 ? { success: true } : { success: false }; }
  async verifyOtp(phone: string, otp: string, requestedRole: Role = 'marketer') {
    if (otp !== '123456') throw new Error('Invalid demo OTP');
    if (!['super_admin', 'manager', 'marketer'].includes(requestedRole)) throw new Error('Unauthorized role');
    const names: Record<Role, string> = { super_admin: 'Victoria Shah', admin: 'Aisha Patel', manager: 'Rohan Mehta', marketer: 'Dilip Kumar' };
    const user: User = { id: requestedRole === 'super_admin' ? 'USR-001' : requestedRole === 'manager' ? 'USR-020' : 'EMP001', name: names[requestedRole], phone, role: requestedRole };
    await this.setSession(JSON.stringify(user));
    return user;
  }
  async restoreSession() {
    const value = await this.getSession();
    return value ? JSON.parse(value) as User : null;
  }
  async clearSession() { await this.clearStoredSession(); }
}
export const authRepository: AuthenticationRepository = new DemoAuthenticationRepository();
