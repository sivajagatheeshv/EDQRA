
import { useEffect, useState } from 'react'

const API = 'http://localhost:5000/api'

const panelStyle = {
  background: '#111b2d',
  border: '1px solid #26364d',
  borderRadius: '13px',
  padding: '21px',
}

const muted = { color: '#94a3b8', lineHeight: '1.7' }

function Dashboard() {
  const [education, setEducation] = useState(null)
  const [career, setCareer] = useState(null)
  const [assessments, setAssessments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const user = JSON.parse(localStorage.getItem('edqra_user') || '{}')

  useEffect(() => {
    async function loadDashboard() {
      try {
        const token = localStorage.getItem('edqra_token')

        const headers = {
          Authorization: `Bearer ${token}`,
        }

        const [educationResponse, careerResponse, assessmentResponse] =
          await Promise.all([
            fetch(`${API}/education`, { headers }),
            fetch(`${API}/career`, { headers }),
            fetch(`${API}/assessment/history`, { headers }),
          ])

        const responses = [
          educationResponse,
          careerResponse,
          assessmentResponse,
        ]

        if (responses.some((response) => response.status === 401)) {
          throw new Error('Your session has expired. Please log in again.')
        }

        const educationData = educationResponse.ok
          ? await educationResponse.json()
          : {}

        const careerData = careerResponse.ok
          ? await careerResponse.json()
          : {}

        const assessmentData = assessmentResponse.ok
          ? await assessmentResponse.json()
          : {}

        setEducation(
          educationData.profile || educationData.education || educationData.data || null
        )

        setCareer(
          careerData.profile || careerData.career || careerData.data || null
        )

        setAssessments(assessmentData.assessments || [])
      } catch (err) {
        setError(err.message || 'Unable to load dashboard information.')
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

  const latestAssessment = assessments[0] || null

  const completedSections = [
    education,
    career,
    latestAssessment,
  ].filter(Boolean).length

  const profileProgress = Math.round((completedSections / 3) * 100)

  function getAssessmentResult(assessment) {
    if (!assessment) return null

    if (typeof assessment.result_data === 'string') {
      try {
        return JSON.parse(assessment.result_data)
      } catch {
        return {}
      }
    }

    return assessment.result_data || {}
  }

  const latestResult = getAssessmentResult(latestAssessment)

  if (loading) {
    return (
      <section style={{ padding: '35px 20px' }}>
        <h2>Loading your dashboard...</h2>
        <p style={muted}>Gathering your EDQRA information.</p>
      </section>
    )
  }

  return (
    <section style={{
      maxWidth: '1150px',
      margin: '0 auto',
      padding: '28px 20px',
    }}>
      <header style={{ marginBottom: '28px' }}>
        <p style={{
          color: '#38bdf8',
          fontSize: '12px',
          fontWeight: '700',
          letterSpacing: '2px',
        }}>
          EDQRA PERSONAL INTELLIGENCE
        </p>

        <h1 style={{ fontSize: '30px', margin: '10px 0' }}>
          Welcome back, {user.full_name || 'Student'}!
        </h1>

        <p style={muted}>
          Track your educational journey, career direction and readiness.
        </p>
      </header>

      {error && (
        <div style={{
          ...panelStyle,
          borderColor: '#f87171',
          marginBottom: '20px',
          color: '#fca5a5',
        }}>
          {error}
        </div>
      )}

      {/* OVERVIEW CARDS */}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
        gap: '15px',
        marginBottom: '25px',
      }}>
        <div style={panelStyle}>
          <p style={muted}>Profile Progress</p>
          <h2 style={{ fontSize: '32px', color: '#38bdf8', margin: '10px 0' }}>
            {profileProgress}%
          </h2>
          <p style={{ ...muted, fontSize: '12px' }}>
            {completedSections} of 3 sections completed
          </p>
        </div>

        <div style={panelStyle}>
          <p style={muted}>Assessments Completed</p>
          <h2 style={{ fontSize: '32px', color: '#4ade80', margin: '10px 0' }}>
            {assessments.length}
          </h2>
          <p style={{ ...muted, fontSize: '12px' }}>
            Recorded assessment attempts
          </p>
        </div>

        <div style={panelStyle}>
          <p style={muted}>Latest Readiness Score</p>
          <h2 style={{ fontSize: '32px', color: '#fbbf24', margin: '10px 0' }}>
            {latestAssessment ? `${latestAssessment.score}%` : '--'}
          </h2>
          <p style={{ ...muted, fontSize: '12px' }}>
            {latestResult.readinessLevel || 'Assessment not completed'}
          </p>
        </div>
      </div>

      {/* EDUCATION AND CAREER */}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '16px',
        marginBottom: '25px',
      }}>
        <div style={panelStyle}>
          <p style={{
            color: '#38bdf8',
            fontSize: '12px',
            fontWeight: '700',
            marginBottom: '13px',
          }}>
            EDUCATION PROFILE
          </p>

          {education ? (
            <>
              <h3 style={{ marginBottom: '12px' }}>
                {education.current_level || 'Not specified'}
              </h3>

              <p style={{ ...muted, fontSize: '14px' }}>
                Field of Interest
              </p>
              <p style={{ marginBottom: '13px' }}>
                {education.field_of_interest || 'Not specified'}
              </p>

              <p style={{ ...muted, fontSize: '14px' }}>
                Academic Goal
              </p>
              <p>{education.academic_goal || 'Not specified'}</p>
            </>
          ) : (
            <p style={muted}>Complete your education profile to see your information here.</p>
          )}
        </div>

        <div style={panelStyle}>
          <p style={{
            color: '#38bdf8',
            fontSize: '12px',
            fontWeight: '700',
            marginBottom: '13px',
          }}>
            CAREER PROFILE
          </p>

          {career ? (
            <>
              <h3 style={{ marginBottom: '12px' }}>
                {career.career_interest || 'Not specified'}
              </h3>

              <p style={{ ...muted, fontSize: '14px' }}>
                Preferred Industry
              </p>
              <p style={{ marginBottom: '13px' }}>
                {career.preferred_industry || 'Not specified'}
              </p>

              <p style={{ ...muted, fontSize: '14px' }}>
                Experience Level
              </p>
              <p>{career.experience_level || 'Not specified'}</p>
            </>
          ) : (
            <p style={muted}>Complete your career profile to see your information here.</p>
          )}
        </div>
      </div>

      {/* ASSESSMENT HISTORY */}

      <div style={panelStyle}>
        <h2 style={{ fontSize: '19px', marginBottom: '18px' }}>
          Assessment History
        </h2>

        {assessments.length > 0 ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              textAlign: 'left',
              minWidth: '450px',
            }}>
              <thead>
                <tr style={{ color: '#94a3b8', fontSize: '13px' }}>
                  <th style={{ padding: '12px' }}>Assessment</th>
                  <th style={{ padding: '12px' }}>Score</th>
                  <th style={{ padding: '12px' }}>Completed</th>
                  <th style={{ padding: '12px' }}>Result</th>
                </tr>
              </thead>

              <tbody>
                {assessments.map((assessment) => {
                  const result = getAssessmentResult(assessment)

                  return (
                    <tr key={assessment.id} style={{
                      borderTop: '1px solid #26364d',
                    }}>
                      <td style={{ padding: '13px 12px' }}>
                        {assessment.assessment_type}
                      </td>

                      <td style={{
                        padding: '13px 12px',
                        color: '#38bdf8',
                        fontWeight: '700',
                      }}>
                        {assessment.score}%
                      </td>

                      <td style={{ padding: '13px 12px', color: '#94a3b8' }}>
                        {assessment.completed_at
                          ? new Date(assessment.completed_at).toLocaleDateString()
                          : 'Recorded'}
                      </td>

                      <td style={{ padding: '13px 12px' }}>
                        {result.readinessLevel || 'Completed'}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={muted}>
            No assessment records yet. Complete your readiness assessment to
            start tracking your progress.
          </p>
        )}
      </div>
    </section>
  )
}

export default Dashboard
