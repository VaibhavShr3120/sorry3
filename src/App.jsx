import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import LetterPage from './pages/LetterPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="/letter" element={<LetterPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

