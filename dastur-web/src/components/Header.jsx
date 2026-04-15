import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/traditions', label: 'Традиции' },
  { to: '/customs', label: 'Обычаи' },
  { to: '/lifecycle', label: 'Этапы жизни' },
  { to: '/bata', label: 'Бата' },
  { to: '/about', label: 'О проекте' },
]

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo">Дәстүр</Link>
        <nav className="main-nav">
          {links.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'active' : '')}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
