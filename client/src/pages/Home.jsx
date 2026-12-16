
import { Link } from 'react-router-dom'

function Home() {
  const features = [
    {
      icon: '🎓',
      title: 'Education Guidance',
      description: 'Explore educational pathways and learning opportunities.',
      link: '/education',
    },
    {
      icon: '💼',
      title: 'Career Intelligence',
      description: 'Discover career paths based on your interests.',
      link: '/career',
    },
    {
      icon: '🎯',
      title: 'Readiness Assessment',
      description: 'Evaluate your knowledge, skills and capabilities.',
      link: '/assessment',
    },
    {
      icon: '⚖️',
      title: 'Smart Comparison',
      description: 'Compare education and career opportunities.',
      link: '/compare',
    },
  ]

  return (
    <div className="home-page">
      <div className="welcome-section">
        <span className="eyebrow">YOUR INTELLIGENCE PLATFORM</span>
        <h1>Welcome to EDQRA.</h1>
        <p>
          Make informed decisions about your education and
          career with intelligent guidance.
        </p>
      </div>

      <div className="section-heading">
        <h2>Explore EDQRA</h2>
        <span>YOUR WORKSPACE</span>
      </div>

      <div className="feature-grid">
        {features.map((feature) => (
          <Link
            to={feature.link}
            className="feature-card"
            key={feature.title}
          >
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <span className="card-link">Explore module →</span>
          </Link>
        ))}
      </div>

      <div className="dashboard-note">
        <div>
          <h3>Your journey starts here.</h3>
          <p>Explore the modules to begin your EDQRA experience.</p>
        </div>
        <Link to="/dashboard">View Dashboard →</Link>
      </div>
    </div>
  )
}

export default Home
