import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UserList, UserDetails } from './pages';
import styles from './App.module.css';

const App: React.FC = () => {
  return (
    <div className={styles.app}>
      <BrowserRouter>
        <div className={styles.container}>
          <header className={styles.header}>
            <h1>React TypeScript SPA для отображения списка пользователей</h1>
          </header>

          <main>
            <Routes>
              <Route path="/" element={<UserList />} />
              <Route path="/users/:id" element={<UserDetails />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </div>
  );
};

export default App;
