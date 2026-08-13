import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Intro from './pages/Intro'
import Home from './pages/Home'
import Caio from './pages/Caio'
import Vitor from './pages/Vitor'
import Apartdado from './pages/Apartdado'
import Guitarra from './pages/Guitarra'
import Faq from './pages/Faq'
import Tecnologia from './pages/Tecnologia'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/home" element={<Home />} />
        <Route path="/caio" element={<Caio />} />
        <Route path="/vitor" element={<Vitor />} />
        <Route path="/apartdado" element={<Apartdado />} />
        <Route path="/guitarra" element={<Guitarra />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/tecnologia" element={<Tecnologia />} />
      </Routes>
    </BrowserRouter>
  )
}
