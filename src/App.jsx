import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'

import Home from './pages/Home';
import AR from './pages/AR';
import LandingPage from './pages/LandingPage';
import Doa from './pages/Doa';
import Guide from './pages/ARGuide';
import Materi from './pages/Materi';
import Kuis from './pages/Kuis';
import Asisten from './pages/Asisten';
import Referensi from './pages/Referensi';
import { lessonsData } from './data/lessonsData'
import { ContrastProvider } from './components/ContrastSettings'

const pageTitles = {
  '/': 'Beranda',
  '/beranda': 'Beranda',
  '/ar': 'Simulasi AR',
  '/doa': 'Doa & Niat',
  '/petunjuk': 'Panduan AR',
  '/materi': 'Materi Pembelajaran',
  '/kuis': 'Kuis',
  '/asisten': 'Asisten Belajar',
  '/referensi': 'Referensi Materi',
}

function DocumentTitle() {
  const { pathname } = useLocation()
  const lessonId = pathname.startsWith('/materi/')
    ? pathname.slice('/materi/'.length)
    : null
  const lesson = lessonId ? lessonsData.find((item) => item.id === lessonId) : null
  const pageTitle = lesson?.title || pageTitles[pathname] || 'Halaman'

  useEffect(() => {
    document.title = `${pageTitle} | Islamic Burial AR`
  }, [pageTitle])

  return null
}

const App = () => {
  return (
    <ContrastProvider>
      <BrowserRouter basename="/islamic-burial-ar/">
        <DocumentTitle />
        <Routes>
          <Route
            path='/'
            element={<LandingPage />}
          />

          <Route
            path='/beranda'
            element={<Home />}
          />

          <Route
            path='/ar'
            element={<AR/>}
          />

          <Route
            path='/doa'
            element={<Doa/>}
          />


          <Route
            path='/petunjuk'
            element={<Guide/>}
          />

          <Route
            path='/materi'
            element={<Materi/>}
          />

          <Route
            path='/materi/:lessonId'
            element={<Materi/>}
          />

          <Route
            path='/kuis'
            element={<Kuis/>}
          />

          <Route
            path='/asisten'
            element={<Asisten/>}
          />

          <Route
            path='/referensi'
            element={<Referensi/>}
          />
        </Routes>
      </BrowserRouter>
    </ContrastProvider>
  )
}

export default App
