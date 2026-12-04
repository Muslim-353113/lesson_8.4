import { useNavigate } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

const NotFoundPage = () => {
  const navigate = useNavigate()

  return (
    <section className={styles.page}>
      <h1 className={styles.code}>404</h1>
      <p className={styles.text}>Страница не найдена</p>
      <p className={styles.hint}>
        Возможно, она была удалена или вы ошиблись в адресе
      </p>

      {/* useNavigate — кнопка "На главную" */}
      <button
        className={styles.btn}
        onClick={() => navigate('/')}
      >
        ← На главную
      </button>
    </section>
  )
}

export default NotFoundPage