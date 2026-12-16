
import { useEffect, useState } from 'react'

const API_URL = 'http://localhost:5000/api/career'

function Career() {
  const [careerInterest, setCareerInterest] = useState('')
  const [preferredIndustry, setPreferredIndustry] = useState('')
  const [experienceLevel, setExperienceLevel] = useState('')

  const [profileExists, setProfileExists] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  useEffect(() => {
    async function loadProfile() {
      const token = localStorage.getItem('edqra_token')

      try {
        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load career profile.')
        }

        if (data.profile) {
          setCareerInterest(data.profile.career_interest || '')
          setPreferredIndustry(data.profile.preferred_industry || '')
          setExperienceLevel(data.profile.experience_level || '')
          setProfileExists(true)
        }
      } catch (error) {
        setMessage(error.message)
        setMessageType('error')
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()

    const token = localStorage.getItem('edqra_token')

    if (!token) {
      setMessage('Please sign in again.')
      setMessageType('error')
      return
    }

    setSaving(true)
    setMessage('')

    try {
      const response = await fetch(API_URL, {
        method: profileExists ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          careerInterest,
          preferredIndustry,
          experienceLevel,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save career profile.')
      }

      setProfileExists(true)
      setMessage('Career profile saved successfully!')
      setMessageType('success')
    } catch (error) {
      setMessage(error.message || 'Unable to connect to EDQRA.')
      setMessageType('error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="module-page career-page">
      <div className="module-header">
        <span
          className="eyebrow career-reveal"
          style={{ animationDelay: '0.1s' }}
        >
          CAREER INTELLIGENCE
        </span>

        <h1
          className="career-reveal"
          style={{ animationDelay: '0.3s' }}
        >
          Career Intelligence
        </h1>

        <p
          className="career-reveal"
          style={{ animationDelay: '0.5s' }}
        >
          Explore career paths and professional opportunities
          aligned with your interests and ambitions.
        </p>
      </div>

      <div
        className="guidance-card career-reveal"
        style={{ animationDelay: '0.7s' }}
      >
        <h2
          className="career-reveal"
          style={{ animationDelay: '0.9s' }}
        >
          Build Your Career Profile
        </h2>

        <p
          className="career-reveal"
          style={{ animationDelay: '1.1s' }}
        >
          Tell us about your professional interests.
        </p>

        {loading ? (
          <p
            className="career-reveal"
            style={{ animationDelay: '1.3s' }}
          >
            Loading your career profile...
          </p>
        ) : (
          <form onSubmit={handleSubmit}>
            <label
              className="career-reveal"
              style={{ animationDelay: '1.3s' }}
            >
              Career Interest
            </label>

            <select
              className="career-reveal"
              style={{ animationDelay: '1.5s' }}
              value={careerInterest}
              onChange={(e) => setCareerInterest(e.target.value)}
              required
            >
              <option value="">Select your career interest</option>
              <option value="Software Developer">Software Developer</option>
              <option value="Data Scientist">Data Scientist</option>
              <option value="AI Engineer">AI Engineer</option>
              <option value="Web Developer">Web Developer</option>
              <option value="Cybersecurity Analyst">Cybersecurity Analyst</option>
              <option value="Business Analyst">Business Analyst</option>
              <option value="Researcher">Researcher</option>
              <option value="Other">Other</option>
            </select>

            <label
              className="career-reveal"
              style={{ animationDelay: '1.7s' }}
            >
              Preferred Industry
            </label>

            <select
              className="career-reveal"
              style={{ animationDelay: '1.9s' }}
              value={preferredIndustry}
              onChange={(e) => setPreferredIndustry(e.target.value)}
              required
            >
              <option value="">Select your preferred industry</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Artificial Intelligence">Artificial Intelligence</option>
              <option value="Finance">Finance</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Education">Education</option>
              <option value="Research and Development">Research and Development</option>
              <option value="Other">Other</option>
            </select>

            <label
              className="career-reveal"
              style={{ animationDelay: '2.1s' }}
            >
              Experience Level
            </label>

            <select
              className="career-reveal"
              style={{ animationDelay: '2.3s' }}
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              required
            >
              <option value="">Select your experience level</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <button
              type="submit"
              className="primary-btn career-reveal"
              style={{ animationDelay: '2.5s' }}
              disabled={saving}
            >
              {saving
                ? 'Saving...'
                : profileExists
                  ? 'Update Career Profile →'
                  : 'Save Career Profile →'}
            </button>
          </form>
        )}

        {message && (
          <p
            className={`education-message ${messageType} career-reveal`}
            style={{ animationDelay: '0.2s' }}
            role="status"
          >
            {message}
          </p>
        )}
      </div>
    </div>
  )
}

export default Career
