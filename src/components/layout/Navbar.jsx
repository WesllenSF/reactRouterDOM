import { Link, NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link to="/" className={styles.brand}>Router DOM</Link>
        <ul className={styles.menu}>
          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? styles.active : undefined}>Home</NavLink>
          </li>
          <li>
            <NavLink to="/empresa" className={({ isActive }) => isActive ? styles.active : undefined}>Empresa</NavLink>
          </li>
          <li>
            <NavLink to="/contato" className={({ isActive }) => isActive ? styles.active : undefined}>Contato</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}
