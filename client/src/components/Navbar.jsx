
import { Link } from 'react-router-dom'

function Navbar({ onLogout, theme, onToggleTheme }) {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        EDQRA<span>.</span>
      </Link>

      <div className="navbar-right">
        <span className="platform-label">
          EDUCATION & CAREER INTELLIGENCE
        </span>

        <div className="status-indicator">
          <span className="status-dot"></span>
          Platform Active
        </div>

        <button
          className="theme-toggle"
          onClick={onToggleTheme}
        >
          {theme === 'dark' ? '☀️ Day Mode' : '🌙 Night Mode'}
        </button>

        <button
          onClick={onLogout}
          className="navbar-logout"
        >
          ↪ Logout
        </button>
      </div>
    </header>
  )
}

export default Navbar
