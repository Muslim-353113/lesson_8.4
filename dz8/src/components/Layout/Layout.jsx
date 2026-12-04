import { Outlet, useLocation } from 'react-router-dom'
import { Header, Footer } from '../index.js'
import styles from './Layout.module.css'

export const Layout = () => {
  const location = useLocation()

  return (
    <div className={styles.layout}>
      <Header />

      <main className={styles.main}>
        {/* 🔍 useLocation: выводим текущий путь */}
        <p className={styles.pathInfo}>
          Текущая страница: <code>{location.pathname}</code>
        </p>

        {/* 🎯 Сюда рендерятся страницы-маршруты */}
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}