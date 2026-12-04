import styles from './ServicesPage.module.css'

// Массив услуг прямо в компоненте (по ТЗ)
const SERVICES = [
  {
    id: 1,
    title: 'Разработка сайтов',
    description:
      'Лендинги, корпоративные сайты, интернет-магазины и веб-приложения под ваши задачи.',
    price: 'от 50 000 ₽',
  },
  {
    id: 2,
    title: 'UI/UX дизайн',
    description:
      'Проектирование интерфейсов, дизайн-системы, прототипы и исследование пользователей.',
    price: 'от 30 000 ₽',
  },
  {
    id: 3,
    title: 'SEO-продвижение',
    description:
      'Оптимизация сайта под поисковые системы, работа с контентом и технической частью.',
    price: 'от 20 000 ₽/мес',
  },
  {
    id: 4,
    title: 'Поддержка и обслуживание',
    description:
      'Обновления, резервные копии, исправление ошибок и развитие проекта после запуска.',
    price: 'от 15 000 ₽/мес',
  },
]

const ServicesPage = () => {
  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Наши услуги</h1>
      <p className={styles.subtitle}>
        Полный цикл работ — от идеи до запуска и поддержки
      </p>

      <div className={styles.grid}>
        {SERVICES.map((service) => (
          <article key={service.id} className={styles.card}>
            <h3 className={styles.cardTitle}>{service.title}</h3>
            <p className={styles.description}>{service.description}</p>
            <p className={styles.price}>{service.price}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ServicesPage