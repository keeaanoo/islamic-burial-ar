import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home';
import AR from './pages/AR';
import LandingPage from './pages/LandingPage';
import Doa from './pages/Doa';
import Guide from './pages/ARGuide';
import Materi from './pages/Materi';
import Kuis from './pages/Kuis';
import Asisten from './pages/Asisten';
import Referensi from './pages/Referensi';


const App = () => {
  return (
    <BrowserRouter basename="/islamic-burial-ar/">
      <Routes>
        <Route
          path='/'
          element={<LandingPage />}
        />

        <Route
          path='/home'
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
          path='/guide'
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
  )
}

export default App