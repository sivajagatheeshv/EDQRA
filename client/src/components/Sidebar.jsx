
import { NavLink } from 'react-router-dom'

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-section">
        <p className="sidebar-heading">MAIN MENU</p>

        <NavLink to="/" end>
          <span className="nav-icon">⌂</span>
          Overview
        </NavLink>

        <NavLink to="/education">
          <span className="nav-icon">▤</span>
          Education Guidance
        </NavLink>

        <NavLink to="/career">
          <span className="nav-icon">◈</span>
          Career Intelligence
        </NavLink>

        <NavLink to="/assessment">
          <span className="nav-icon">◎</span>
          Readiness Assessment
        </NavLink>

        <NavLink to="/compare">
          <span className="nav-icon">⇄</span>
          Compare Options
        </NavLink>
      </div>

      <div className="sidebar-section personal-section">
        <p className="sidebar-heading">PERSONAL</p>

        <NavLink to="/dashboard">
          <span className="nav-icon">▦</span>
          My Dashboard
        </NavLink>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-brand">EDQRA</div>
        <p>Intelligence for your future.</p>
        <span>Version 1.0.0</span>
      </div>

    </aside>
  )
}

export default Sidebar
