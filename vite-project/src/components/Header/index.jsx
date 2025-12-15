import { useTheme } from '../../ThemeContext';
import styles from './style.module.css';

const Header = () => {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <header className={styles.header}>
      <h1>Мои задачи</h1>
      <button
        onClick={toggleTheme}
        className={styles.themeToggle}
        aria-label={darkMode ? 'Переключить на светлую тему' : 'Переключить на тёмную тему'}
      >
        {darkMode ? '☀️' : '🌙'}
      </button>
    </header>
  );
};

export default Header;