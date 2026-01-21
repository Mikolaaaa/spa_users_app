import axios from 'axios';
import { User } from '../types/User';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const apiService = {
  /**
   * Получить всех пользователей
   */
  async fetchUsers(): Promise<User[]> {
    try {
      const response = await axios.get<User[]>(`${API_BASE_URL}/users`);
      return response.data;
    } catch (error) {
      console.error('Ошибка при загрузке пользователей:', error);
      throw new Error('Не удалось загрузить список пользователей');
    }
  },

  /**
   * Получить конкретного пользователя по ID
   */
  async fetchUserById(id: string | number): Promise<User> {
    try {
      const response = await axios.get<User>(`${API_BASE_URL}/users/${id}`);
      return response.data;
    } catch (error: any) {
      console.error(`Ошибка при загрузке пользователя с ID ${id}:`, error);
      if (error.response?.status === 404) {
        throw new Error('Пользователь не найден');
      }
      throw new Error('Не удалось загрузить данные пользователя');
    }
  },
};
