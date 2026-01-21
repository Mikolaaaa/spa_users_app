import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User } from '../../types/User';
import { apiService } from '../../services/api';
import { Loader } from '../../components';
import styles from './UserDetails.module.css';

const UserDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Загрузка данных пользователя
  useEffect(() => {
    const loadUser = async () => {
      if (!id) return;

      try {
        setLoading(true);
        setError(null);
        const userData = await apiService.fetchUserById(id);
        setUser(userData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Произошла ошибка');
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [id]);

  // Обработчик кнопки "Назад"
  const handleBackClick = () => {
    navigate('/');
  };

  // Состояние загрузки
  if (loading) {
    return (
      <div className={styles.userDetailsContainer}>
        <Loader />
        <button className={styles.backButton} onClick={handleBackClick}>
          ← Назад к списку
        </button>
      </div>
    );
  }

  // Состояние ошибки
  if (error) {
    return (
      <div className={styles.userDetailsContainer}>
        <div className={styles.errorContainer}>
          <h3 className={styles.errorTitle}>Произошла ошибка</h3>
          <p>{error}</p>
        </div>
        <button className={styles.backButton} onClick={handleBackClick}>
          ← Назад к списку
        </button>
      </div>
    );
  }

  // Пользователь не найден
  if (!user) {
    return (
      <div className={styles.userDetailsContainer}>
        <div className={styles.noResults}>Пользователь не найден</div>
        <button className={styles.backButton} onClick={handleBackClick}>
          ← Назад к списку
        </button>
      </div>
    );
  }

  return (
    <div className={styles.userDetailsContainer}>

      <div className={styles.userDetailsCard}>
        <button className={styles.backButton} onClick={handleBackClick}>
            ← Назад к списку
        </button>
        <h2 className={styles.userDetailsTitle}>{user.name}</h2>

        <div className={styles.userInfoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.icon}>👤</span>
            <div className={styles.infoContent}>
              <div className={styles.infoLabel}>Username</div>
              <div className={styles.infoValue}>{user.username}</div>
            </div>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.icon}>✉</span>
            <div className={styles.infoContent}>
              <div className={styles.infoLabel}>Email</div>
              <div className={styles.infoValue}>{user.email}</div>
            </div>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.icon}>📞</span>
            <div className={styles.infoContent}>
              <div className={styles.infoLabel}>Телефон</div>
              <div className={styles.infoValue}>{user.phone}</div>
            </div>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.icon}>🌐</span>
            <div className={styles.infoContent}>
              <div className={styles.infoLabel}>Веб-сайт</div>
              <div className={styles.infoValue}>{user.website}</div>
            </div>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.icon}>🏢</span>
            <div className={styles.infoContent}>
              <div className={styles.infoLabel}>Компания</div>
              <div className={styles.infoValue}>
                {user.company.name}
                <br />
                <small className={styles.smallText}>
                  {user.company.catchPhrase}
                </small>
                <br />
                <small className={styles.smallText}>{user.company.bs}</small>
              </div>
            </div>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.icon}>📍</span>
            <div className={styles.infoContent}>
              <div className={styles.infoLabel}>Адрес</div>
              <div className={styles.infoValue}>
                {user.address.street}, {user.address.suite}
                <br />
                {user.address.city}, {user.address.zipcode}
                <br />
                <small className={styles.smallText}>
                  Координаты: {user.address.geo.lat}, {user.address.geo.lng}
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
