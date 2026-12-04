import styles from './ContactsPage.module.css'

const ContactsPage = () => {
  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Контакты</h1>
      <p className={styles.subtitle}>
        Свяжитесь с нами удобным способом — ответим в течение дня
      </p>

      <div className={styles.grid}>
        <div className={styles.card}>
          <span className={styles.icon}>📞</span>
          <h3>Телефон</h3>
          <p>+7 (999) 123-45-67</p>
        </div>

        <div className={styles.card}>
          <span className={styles.icon}>✉️</span>
          <h3>Email</h3>
          <p>hello@infosite.ru</p>
        </div>

        <div className={styles.card}>
          <span className={styles.icon}>📍</span>
          <h3>Адрес</h3>
          <p>г. Москва, ул. Пушкина, 10</p>
        </div>

        <div className={styles.card}>
          <span className={styles.icon}>🕐</span>
          <h3>Часы работы</h3>
          <p>Пн–Пт: 9:00 – 18:00</p>
        </div>
      </div>
    </section>
  )
}

export default ContactsPage