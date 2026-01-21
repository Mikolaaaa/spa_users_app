import React from 'react';
import { User } from '../../types/User';
import styles from './UserCard.module.css';

interface UserCardProps {
  user: User;
  onClick: (userId: number) => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, onClick }) => {
  const handleClick = () => {
    onClick(user.id);
  };

  return (
    <div className={styles.userCard} onClick={handleClick}>
      <h3 className={styles.userName}>{user.name}</h3>
      <div className={styles.userInfo}>
        <span className={styles.icon}>@</span>
        <span>{user.username}</span>
      </div>
      <div className={styles.userInfo}>
        <span className={styles.icon}>✉</span>
        <span>{user.email}</span>
      </div>
      <div className={styles.userInfo}>
        <span className={styles.icon}>📞</span>
        <span>{user.phone}</span>
      </div>
      <div className={styles.userInfo}>
        <span className={styles.icon}>🏢</span>
        <span>{user.company.name}</span>
      </div>
    </div>
  );
};

export default UserCard;
