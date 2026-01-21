import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../../types/User';
import { apiService } from '../../services/api';
import { Loader, SearchInput, UserCard } from '../../components';
import styles from './UserList.module.css';

const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  // Загрузка пользователей при монтировании компонента
  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const usersData = await apiService.fetchUsers();
        setUsers(usersData);
        setFilteredUsers(usersData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Произошла ошибка');
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  // Фильтрация пользователей в реальном времени
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredUsers(users);
      return;
    }

    const filtered = users.filter(user => {
      const searchLower = searchTerm.toLowerCase();
      return (
        user.name.toLowerCase().includes(searchLower) ||
        user.username.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower)
      );
    });

    setFilteredUsers(filtered);
  }, [users, searchTerm]);

  // Обработчик клика по карточке пользователя
  const handleUserClick = (userId: number) => {
    navigate(`/users/${userId}`);
  };

  // Обработчик изменения поискового запроса
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
  };

  // Состояние загрузки
  if (loading) {
    return <Loader />;
  }

  // Состояние ошибки
  if (error) {
    return (
      <div className={styles.errorContainer}>
        <h3 className={styles.errorTitle}>Произошла ошибка</h3>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className={styles.userListContainer}>
      <div className={styles.searchContainer}>
        <SearchInput
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Поиск пользователей по имени, username или email..."
        />
      </div>

      {filteredUsers.length === 0 ? (
        <div className={styles.noResults}>
          {searchTerm
            ? `По запросу "${searchTerm}" пользователи не найдены`
            : 'Список пользователей пуст'}
        </div>
      ) : (
        <div className={styles.usersGrid}>
          {filteredUsers.map(user => (
            <UserCard key={user.id} user={user} onClick={handleUserClick} />
          ))}
        </div>
      )}
    </div>
  );
};

export default UserList;
