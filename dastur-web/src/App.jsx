import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import TraditionsPage from './pages/TraditionsPage'
import TraditionDetail from './pages/TraditionDetail'
import CustomsPage from './pages/CustomsPage'
import CustomDetail from './pages/CustomDetail'
import BataPage from './pages/BataPage'
import LifeCyclePage from './pages/LifeCyclePage'
import AboutPage from './pages/AboutPage'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/traditions" element={<TraditionsPage />} />
          <Route path="/traditions/:slug" element={<TraditionDetail />} />
          <Route path="/customs" element={<CustomsPage />} />
          <Route path="/customs/:slug" element={<CustomDetail />} />
          <Route path="/bata" element={<BataPage />} />
          <Route path="/lifecycle" element={<LifeCyclePage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
