import api from './api';
import type { AxiosResponse } from 'axios';
import type { LoginData, RegisterData } from '../types/auth';

const authService = {

  async login(data: LoginData): Promise<AxiosResponse> {
    return await api.post('/auth/login', data);
  },

  async register(data: RegisterData): Promise<AxiosResponse> {
    return await api.post('/auth/register', data);
  },

  async refresh(data: { refreshToken: string }): Promise<AxiosResponse> {
    return await api.post('/auth/refreshToken', data);
  },

  async logout(): Promise<AxiosResponse> {
    return await api.post('/auth/logout');
  },
};

export default authService;
