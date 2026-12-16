
import { useEffect, useState } from 'react'

const API_URL = 'http://localhost:5000/api/education'

const pathwayData = {
  'Computer Science': [
    {
      title: 'Software Development',
      description: 'Explore programming, application development and software engineering.',
      skills: 'Programming, Data Structures, Web Development',
    },
    {
      title: 'Computer Science Fundamentals',
      description: 'Build a strong foundation in computing concepts and algorithms.',
      skills: 'Algorithms, Operating Systems, Computer Networks',
    },
  ],
  'Data Science': [
    {
      title: 'Data Science',
      description: 'Explore data analysis, statistical methods and predictive modelling.',
      skills: 'Python, Statistics, Data Visualization',
    },
    {
      title: 'Business Analytics',
      description: 'Learn to interpret data and support evidence-based decisions.',
      skills: 'SQL, Analytics, Visualization',
    },
  ],
  'Artificial Intelligence': [
    {
      title: 'Artificial Intelligence',
      description: 'Explore intelligent systems, machine learning and AI applications.',
      skills: 'Python, Mathematics, Machine Learning',
    },
    {
      title: 'Machine Learning',
      description: 'Study algorithms that learn patterns from data.',
      skills: 'Statistics, Python, Model Evaluation',
    },
  ],
  Business: [
    {
      title: 'Business Management',
      description: 'Explore management principles, strategy and organizational decision-making.',
      skills: 'Management, Communication, Strategy',
    },
    {
      title: 'Business Analytics',
      description: 'Combine business knowledge with data-driven problem solving.',
      skills: 'Analytics, Statistics, Decision Making',
    },
  ],
  Engineering: [
    {
      title: 'Engineering Fundamentals',
      description: 'Strengthen technical foundations and engineering problem-solving.',
      skills: 'Mathematics, Physics, Technical Design',
    },
    {
      title: 'Applied Engineering',
      description: 'Explore practical engineering applications and technical innovation.',
      skills: 'Design, Analysis, Technical Skills',
    },
  ],
  Other: [
    {
      title: 'Interdisciplinary Learning',
      description: 'Explore multiple academic disciplines to identify suitable pathways.',
      skills: 'Research, Critical Thinking, Communication',
    },
    {
      title: 'Foundation Studies',
      description: 'Build foundational knowledge in an area that interests you.',
      skills: 'Research, Learning Skills, Problem Solving',
    },
  ],
}

function Education() {
  const [level, setLevel] = useState('')
  const [interest, setInterest] = useState('')
  const [goal, setGoal] = useState('')
  const [recommendations, setRecommendations] = useState(null)

  const [profileExists, setProfileExists] = useState(false)
  const [profileReady, setProfileReady] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  useEffect(() => {
    async function loadEducationProfile() {
      const token = localStorage.getItem('edqra_token')

      if (!token) {
        setMessage('Please sign in again to continue.')
        setMessageType('error')
        setLoading(false)
        return
      }

      try {
        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load education profile.')
        }

        if (data.profile) {
          setLevel(data.profile.current_level || '')
          setInterest(data.profile.field_of_interest || '')
          setGoal(data.profile.academic_goal || '')
          setProfileExists(true)

          const pathways =
            pathwayData[data.profile.field_of_interest] || pathwayData.Other

          setRecommendations({
            level: data.profile.current_level,
            interest: data.profile.field_of_interest,
            goal: data.profile.academic_goal,
            pathways,
          })
        }

        setProfileReady(true)
      } catch (error) {
        setMessage(error.message || 'Unable to connect to EDQRA.')
        setMessageType('error')
      } finally {
        setLoading(false)
      }
    }

    loadEducationProfile()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()

    if (!profileReady) {
      setMessage('Education profile is not ready. Please reload the page.')
      setMessageType('error')
      return
    }

    const token = localStorage.getItem('edqra_token')

    if (!token) {
      setMessage('Please sign in again to continue.')
      setMessageType('error')
      return
    }

    setSaving(true)
    setMessage('')

    const profileData = {
      currentLevel: level,
      fieldOfInterest: interest,
      academicGoal: goal,
    }

    try {
      const response = await fetch(API_URL, {
        method: profileExists ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profileData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save education profile.')
      }

      setProfileExists(true)

      const pathways = pathwayData[interest] || pathwayData.Other

      setRecommendations({
        level,
        interest,
        goal,
        pathways,
      })

      setMessage('Education profile saved successfully!')
      setMessageType('success')
    } catch (error) {
      setMessage(error.message || 'Unable to connect to EDQRA.')
      setMessageType('error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="module-page education-page">

      <div className="module-header">
        <span
          className="eyebrow education-reveal"
          style={{ animationDelay: '0.1s' }}
        >
          EDUCATION INTELLIGENCE
        </span>

        <h1
          className="education-reveal"
          style={{ animationDelay: '0.3s' }}
        >
          Education Guidance
        </h1>

        <p
          className="education-reveal"
          style={{ animationDelay: '0.5s' }}
        >
          Discover educational pathways aligned with your
          academic background, interests and future goals.
        </p>
      </div>

      <div
        className="guidance-card education-reveal"
        style={{ animationDelay: '0.65s' }}
      >
        <h2
          className="education-reveal"
          style={{ animationDelay: '0.8s' }}
        >
          Build Your Education Profile
        </h2>

        <p
          className="education-reveal"
          style={{ animationDelay: '0.95s' }}
        >
          Tell us about your academic interests.
        </p>

        {loading ? (
          <p className="education-reveal">Loading your education profile...</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <label className="education-reveal" style={{ animationDelay: '1s' }}>
              Current Education Level
            </label>

            <select
              className="education-reveal"
              style={{ animationDelay: '1.1s' }}
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              required
            >
              <option value="">Select your education level</option>
              <option value="School">School</option>
              <option value="Higher Secondary">Higher Secondary</option>
              <option value="Undergraduate">Undergraduate</option>
              <option value="Postgraduate">Postgraduate</option>
            </select>

            <label className="education-reveal" style={{ animationDelay: '1.2s' }}>
              Area of Interest
            </label>

            <select
              className="education-reveal"
              style={{ animationDelay: '1.3s' }}
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              required
            >
              <option value="">Select your interest</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Data Science">Data Science</option>
              <option value="Artificial Intelligence">Artificial Intelligence</option>
              <option value="Business">Business</option>
              <option value="Engineering">Engineering</option>
              <option value="Other">Other</option>
            </select>

            <label className="education-reveal" style={{ animationDelay: '1.4s' }}>
              Future Academic Goal
            </label>

            <select
              className="education-reveal"
              style={{ animationDelay: '1.5s' }}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              required
            >
              <option value="">Select your goal</option>
              <option value="Higher Studies">Higher Studies</option>
              <option value="Research">Research</option>
              <option value="Professional Development">Professional Development</option>
              <option value="Career Preparation">Career Preparation</option>
            </select>

            <button
              type="submit"
              className="primary-btn education-reveal"
              style={{ animationDelay: '1.6s' }}
              disabled={saving || !profileReady}
            >
              {saving
                ? 'Saving...'
                : profileExists
                  ? 'Update Education Profile →'
                  : 'Save & Generate Guidance →'}
            </button>
          </form>
        )}

        {message && (
          <p
            className={`education-message ${messageType} education-reveal`}
            role="status"
          >
            {message}
          </p>
        )}

        {!profileReady && !loading && (
          <button
            type="button"
            className="primary-btn education-reveal"
            onClick={() => window.location.reload()}
          >
            Retry Loading
          </button>
        )}
      </div>

      {recommendations && (
        <div className="recommendation-section">
          <div className="recommendation-heading">
            <span
              className="eyebrow education-reveal"
              style={{ animationDelay: '0.1s' }}
            >
              YOUR PERSONALIZED RESULTS
            </span>

            <h2
              className="education-reveal"
              style={{ animationDelay: '0.3s' }}
            >
              Recommended Learning Pathways
            </h2>

            <p
              className="education-reveal"
              style={{ animationDelay: '0.5s' }}
            >
              Based on your {recommendations.level.toLowerCase()} education
              level, interest in {recommendations.interest}, and goal of
              {` ${recommendations.goal.toLowerCase()}`}.
            </p>
          </div>

          <div className="recommendation-grid">
            {recommendations.pathways.map((pathway, index) => (
              <article
                className="recommendation-card education-reveal"
                style={{ animationDelay: `${0.65 + index * 0.2}s` }}
                key={pathway.title}
              >
                <span className="pathway-number">
                  PATHWAY 0{index + 1}
                </span>

                <h3>{pathway.title}</h3>
                <p>{pathway.description}</p>

                <div className="skills-list">
                  <strong>Suggested learning areas</strong>
                  <span>{pathway.skills}</span>
                </div>
              </article>
            ))}
          </div>

          <p
            className="recommendation-disclaimer education-reveal"
            style={{ animationDelay: '1.1s' }}
          >
            These are preliminary suggestions generated using predefined
            rules, not AI-generated or verified academic admissions advice.
            Explore official course requirements before making decisions.
          </p>
        </div>
      )}
    </div>
  )
}

export default Education
