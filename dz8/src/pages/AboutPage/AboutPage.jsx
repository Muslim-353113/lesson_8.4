import styles from './AboutPage.module.css'

const AboutPage = () => {
  return (
    <section className={styles.page}>
      <h1 className={styles.title}>О нас</h1>

      <p className={styles.text}>
        <b>ИнфоСайт</b> — молодая и амбициозная компания, которая помогает
        бизнесу выходить в интернет и находить своих клиентов.
      </p>

      <p className={styles.text}>
        Мы работаем с 2020 года и за это время реализовали более 150 проектов
        — от простых лендингов до крупных корпоративных порталов.
      </p>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.number}>150+</span>
          <span className={styles.label}>проектов</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.number}>5</span>
          <span className={styles.label}>лет опыта</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.number}>98%</span>
          <span className={styles.label}>довольных клиентов</span>
        </div>
      </div>
    </section>
  )
}

export default AboutPage