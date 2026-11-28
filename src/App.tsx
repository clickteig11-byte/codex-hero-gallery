import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DemoViewer } from './components/DemoViewer'
import { GalleryGrid } from './components/GalleryGrid'

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<GalleryGrid />} />
        <Route path="/demo/:slug" element={<DemoViewer />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
