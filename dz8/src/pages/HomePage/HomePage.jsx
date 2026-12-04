import styles from './HomePage.module.css'

const HomePage = () => {
  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Добро пожаловать!</h1>
      <p className={styles.text}>
        Это информационный сайт, созданный на React Router DOM. Здесь вы
        можете узнать о нашей компании, посмотреть список услуг и связаться
        с нами.
      </p>
      <p className={styles.text}>
        Используйте кнопки в шапке сайта для перехода между страницами.
      </p>

      <div className={styles.features}>
        <div className={styles.feature}>
          <span className={styles.icon}>⚡</span>
          <h3>Быстро</h3>
          <p>Современный стек и молниеносная навигация</p>
        </div>
        <div className={styles.feature}>
          <span className={styles.icon}>🎨</span>
          <h3>Удобно</h3>
          <p>Простой интерфейс и понятная структура</p>
        </div>
        <div className={styles.feature}>
          <span className={styles.icon}>🔒</span>
          <h3>Надёжно</h3>
          <p>Проверенные технологии и стабильная работа</p>
        </div>
      </div>
    </section>
  )
}

export default HomePage