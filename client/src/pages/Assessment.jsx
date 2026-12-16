
import { useEffect, useState } from 'react'

const API_URL = 'http://localhost:5000/api/assessment'

const cardStyle = {
  background: '#111b2d',
  border: '1px solid #24334b',
  borderRadius: '14px',
  padding: '22px',
  marginBottom: '18px',
}

function Assessment() {
  const [questions, setQuestions] = useState([])
  const [sessionId, setSessionId] = useState(null)
  const [answers, setAnswers] = useState([])
  const [result, setResult] = useState(null)
  const [message, setMessage] = useState('')
  const [generating, setGenerating] = useState(true)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    generateAssessment()
  }, [])

  async function generateAssessment() {
    setGenerating(true)
    setMessage('')
    setQuestions([])
    setAnswers([])
    setResult(null)
    setSessionId(null)

    try {
      const token = localStorage.getItem('edqra_token')

      if (!token) {
        throw new Error('Please sign in to generate your assessment.')
      }

      const response = await fetch(`${API_URL}/generate`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to generate assessment.')
      }

      setQuestions(data.questions)
      setSessionId(data.sessionId)
      setAnswers(Array(data.questions.length).fill(''))
    } catch (error) {
      setMessage(error.message || 'Unable to connect to the server.')
    } finally {
      setGenerating(false)
    }
  }

  function selectAnswer(questionIndex, option) {
    const updated = [...answers]
    updated[questionIndex] = option
    setAnswers(updated)
  }

  async function submitAssessment() {
    if (answers.some((answer) => !answer)) {
      setMessage('Please answer all questions before submitting.')
      return
    }

    if (!sessionId) {
      setMessage('Assessment session is missing. Please generate a new assessment.')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const token = localStorage.getItem('edqra_token')

      const response = await fetch(`${API_URL}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          sessionId,
          answers,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Assessment submission failed.')
      }

      setResult(data)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (error) {
      setMessage(error.message || 'Unable to submit assessment.')
    } finally {
      setLoading(false)
    }
  }

  function retakeAssessment() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    generateAssessment()
  }

  const answeredCount = answers.filter(Boolean).length

  return (
    <section className="assessment-page">

      <div className="assessment-header">
        <p
          className="assessment-reveal"
          style={{ animationDelay: '0.1s' }}
        >
          EDQRA INTELLIGENCE
        </p>

        <h1
          className="assessment-reveal"
          style={{ animationDelay: '0.3s' }}
        >
          Readiness Assessment
        </h1>

        <p
          className="assessment-reveal"
          style={{ animationDelay: '0.5s' }}
        >
          Evaluate your knowledge and readiness through personalised
          questions generated according to your education and career profile.
        </p>
      </div>

      {generating ? (
        <div
          className="assessment-card assessment-reveal"
          style={{
            ...cardStyle,
            textAlign: 'center',
            padding: '45px 20px',
            animationDelay: '0.7s',
          }}
        >
          <h2 style={{ color: '#38bdf8', marginBottom: '14px' }}>
            Generating Your Assessment
          </h2>

          <p style={{ color: '#94a3b8' }}>
            EDQRA AI is preparing personalised questions based on your profile.
          </p>
        </div>

      ) : message && questions.length === 0 ? (
        <div
          className="assessment-card assessment-reveal"
          style={{
            ...cardStyle,
            textAlign: 'center',
            animationDelay: '0.7s',
          }}
        >
          <p style={{ color: '#f87171', marginBottom: '18px' }}>
            {message}
          </p>

          <button
            onClick={generateAssessment}
            style={{
              background: '#0284c7',
              color: 'white',
              border: 'none',
              borderRadius: '9px',
              padding: '13px 22px',
              fontWeight: '700',
              cursor: 'pointer',
            }}
          >
            Try Again
          </button>
        </div>

      ) : result ? (
        <div>

          <div
            className="assessment-card assessment-reveal"
            style={{
              ...cardStyle,
              textAlign: 'center',
              padding: '35px 20px',
              animationDelay: '0.7s',
            }}
          >
            <p style={{ color: '#94a3b8' }}>Your readiness score</p>

            <h2 style={{
              fontSize: '58px',
              color: '#38bdf8',
              margin: '12px 0',
            }}>
              {result.score}%
            </h2>

            <h3 style={{ marginBottom: '12px' }}>
              {result.result.readinessLevel}
            </h3>

            <p style={{ color: '#94a3b8' }}>
              You answered {result.result.correctAnswers} out of{' '}
              {result.result.totalQuestions} questions correctly.
            </p>
          </div>

          <div
            className="assessment-card assessment-reveal"
            style={{
              ...cardStyle,
              animationDelay: '1s',
            }}
          >
            <h2 style={{ marginBottom: '18px' }}>
              Category Performance
            </h2>

            {Object.entries(result.result.categoryScores).map(
              ([category, data], index) => {
                const percentage = data.total > 0
                  ? Math.round((data.correct / data.total) * 100)
                  : 0

                return (
                  <div
                    key={category}
                    className="assessment-reveal"
                    style={{
                      marginBottom: '20px',
                      animationDelay: `${1.2 + index * 0.2}s`,
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '8px',
                    }}>
                      <span>{category}</span>

                      <span style={{ color: '#38bdf8' }}>
                        {percentage}%
                      </span>
                    </div>

                    <div style={{
                      background: '#26364d',
                      height: '9px',
                      borderRadius: '10px',
                    }}>
                      <div style={{
                        width: `${percentage}%`,
                        height: '9px',
                        borderRadius: '10px',
                        background: '#38bdf8',
                      }} />
                    </div>
                  </div>
                )
              }
            )}
          </div>

          <div
            className="assessment-card assessment-reveal"
            style={{
              ...cardStyle,
              animationDelay: '1.8s',
            }}
          >
            <h3 style={{ color: '#4ade80', marginBottom: '12px' }}>
              Strengths
            </h3>

            {result.result.strengths.length ? (
              result.result.strengths.map((item, index) => (
                <p
                  key={item.category}
                  className="assessment-reveal"
                  style={{
                    marginBottom: '8px',
                    animationDelay: `${2 + index * 0.2}s`,
                  }}
                >
                  {item.category} — {item.score}%
                </p>
              ))
            ) : (
              <p style={{ color: '#94a3b8' }}>
                Keep practising to build your strengths.
              </p>
            )}

            <h3 style={{ color: '#fbbf24', margin: '22px 0 12px' }}>
              Areas to Improve
            </h3>

            {result.result.improvements.length ? (
              result.result.improvements.map((item, index) => (
                <p
                  key={item.category}
                  className="assessment-reveal"
                  style={{
                    marginBottom: '8px',
                    animationDelay: `${2.2 + index * 0.2}s`,
                  }}
                >
                  {item.category} — {item.score}%
                </p>
              ))
            ) : (
              <p style={{ color: '#94a3b8' }}>
                Great work across all categories!
              </p>
            )}
          </div>

          <button
            className="assessment-reveal"
            style={{
              animationDelay: '2.8s',
              background: '#0284c7',
              color: 'white',
              border: 'none',
              borderRadius: '9px',
              padding: '13px 22px',
              fontWeight: '700',
              cursor: 'pointer',
            }}
            onClick={retakeAssessment}
            disabled={generating}
          >
            Generate New Assessment
          </button>
        </div>

      ) : (
        <>

          <div
            className="assessment-card assessment-reveal"
            style={{
              ...cardStyle,
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              animationDelay: '0.7s',
            }}
          >
            <span style={{ color: '#cbd5e1' }}>
              {questions.length} Questions
            </span>

            <span style={{ color: '#cbd5e1' }}>
              4 Skill Categories
            </span>

            <span style={{ color: '#cbd5e1' }}>
              AI Personalised
            </span>
          </div>

          {questions.map((question, index) => (
            <div
              key={index}
              className="assessment-card assessment-reveal"
              style={{
                ...cardStyle,
                animationDelay: `${0.9 + index * 0.25}s`,
              }}
            >
              <p style={{
                color: '#38bdf8',
                fontSize: '12px',
                fontWeight: '700',
                marginBottom: '10px',
              }}>
                QUESTION {index + 1} · {question.category.toUpperCase()}
              </p>

              <h3 style={{
                fontSize: '17px',
                lineHeight: '1.6',
                marginBottom: '18px',
              }}>
                {question.question}
              </h3>

              <div style={{ display: 'grid', gap: '10px' }}>
                {Object.entries(question.options).map(([option, value]) => (
                  <label
                    key={option}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '13px',
                      borderRadius: '9px',
                      border: answers[index] === option
                        ? '1px solid #38bdf8'
                        : '1px solid #29384e',
                      background: answers[index] === option
                        ? '#12304a'
                        : '#0c1524',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option}
                      checked={answers[index] === option}
                      onChange={() => selectAnswer(index, option)}
                    />

                    <span style={{ color: '#e2e8f0' }}>
                      <strong>{option}.</strong> {value}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          <div
            className="assessment-card assessment-reveal"
            style={{
              ...cardStyle,
              animationDelay: `${0.9 + questions.length * 0.25}s`,
            }}
          >
            <p style={{ color: '#94a3b8', marginBottom: '14px' }}>
              Answered: {answeredCount} / {questions.length}
            </p>

            {message && (
              <p style={{ color: '#f87171', marginBottom: '14px' }}>
                {message}
              </p>
            )}

            <button
              onClick={submitAssessment}
              disabled={loading}
              style={{
                background: loading ? '#475569' : '#0284c7',
                color: 'white',
                border: 'none',
                borderRadius: '9px',
                padding: '14px 24px',
                fontWeight: '700',
                width: '100%',
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              {loading ? 'Evaluating...' : 'Submit Assessment'}
            </button>
          </div>
        </>
      )}
    </section>
  )
}

export default Assessment
