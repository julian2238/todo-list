import api from './api';
import type { AxiosResponse } from 'axios';
import type { Task } from '../types/task';

const taskService = {
  async getTasks(): Promise<AxiosResponse> {
    return await api.get('/task');
  },

  async createTask(nombre: string): Promise<AxiosResponse> {
    return await api.post('/task', { nombre, estado: false });
  },

  async updateTask(id: string, updates: Partial<Task>): Promise<AxiosResponse> {
    return await api.put(`/task/${id}`, updates);
  },

  async deleteTask(id: string): Promise<AxiosResponse> {
    return await api.delete(`/task/${id}`);
  },
};

export default taskService;
