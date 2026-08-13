import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import guitarra from '../assets/guitarra.png'

export default function Intro() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => navigate('/home'), 3000)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="splash">
      <img src={guitarra} alt="Guitarra" />
      <p>Carregando...</p>
    </div>
  )
}
