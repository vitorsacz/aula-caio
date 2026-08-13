import { NavLink } from 'react-router-dom'

const links = [
  { to: '/home', label: 'Inicio' },
  { to: '/caio', label: 'Caio' },
  { to: '/vitor', label: 'Vitor' },
  { to: '/apartdado', label: 'Apartdado' },
  { to: '/guitarra', label: 'Comprar Guitarra' },
  { to: '/faq', label: 'FAQ' },
  { to: '/tecnologia', label: 'Tecnologia' },
]

export default function Nav() {
  return (
    <nav>
      {links.map((link, i) => (
        <span key={link.to}>
          <NavLink to={link.to}>{link.label}</NavLink>
          {i < links.length - 1 && ' | '}
        </span>
      ))}
    </nav>
  )
}
