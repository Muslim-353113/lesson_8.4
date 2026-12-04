import { Routes, Route } from 'react-router-dom'
import { Layout } from './components'
import {
  HomePage,
  AboutPage,
  ServicesPage,
  ContactsPage,
  NotFoundPage,
} from './pages'

export const App = () => {
  return (
    <Routes>
      {/* Layout — родительский маршрут, все дети рендерятся в <Outlet/> */}
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="contacts" element={<ContactsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}