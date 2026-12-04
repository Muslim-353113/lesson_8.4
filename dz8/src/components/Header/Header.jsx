import { useNavigate, useLocation } from 'react-router-dom'
import styles from './Header.module.css'

const MENU = [
  { path: '/',         label: 'Главная' },
  { path: '/about',    label: 'О нас' },
  { path: '/services', label: 'Услуги' },
  { path: '/contacts', label: 'Контакты' },
]

export const Header = () => {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <header className={styles.header}>
      <div className={styles.logo}>🌐 ИнфоСайт</div>

      <nav className={styles.nav}>
        {MENU.map(({ path, label }) => {
          // 🎯 useLocation: определяем, активна ли кнопка
          const isActive = location.pathname === path

          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`${styles.btn} ${isActive ? styles.active : ''}`}
            >
              {label}
            </button>
          )
        })}
      </nav>
    </header>
  )
}