
import { useEffect, useState } from 'react'

const API_URL = 'http://localhost:5000/api'

const pathways = [
  {
    id: 'software',
    name: 'Software Developer',
    field: 'Software Engineering',
    skills: ['C / JavaScript', 'Data Structures', 'Problem Solving', 'Git'],
    qualification: 'Computer Science / IT or equivalent skills',
    demand: 'Broad opportunities',
    learning: 'Moderate',
    description: 'Designs, develops and maintains software applications.',
    advantages: ['Wide range of industries', 'Multiple specialisations'],
    challenges: ['Continuous learning', 'Strong coding fundamentals'],
  },
  {
    id: 'ai',
    name: 'AI Engineer',
    field: 'Artificial Intelligence',
    skills: ['Python', 'Linear Algebra', 'Statistics', 'Machine Learning'],
    qualification: 'Computer Science, AI or related technical background',
    demand: 'Growing opportunities',
    learning: 'Advanced',
    description: 'Builds intelligent systems using machine learning and AI.',
    advantages: ['Emerging technology field', 'Research opportunities'],
    challenges: ['Mathematical foundations', 'Complex technical concepts'],
  },
  {
    id: 'data',
    name: 'Data Scientist',
    field: 'Data Science',
    skills: ['Python', 'Statistics', 'SQL', 'Data Visualisation'],
    qualification: 'Statistics, Mathematics, Computer Science or related field',
    demand: 'Broad opportunities',
    learning: 'Advanced',
    description: 'Uses data and statistical methods to discover insights.',
    advantages: ['Cross-industry applications', 'Analytical work'],
    challenges: ['Strong statistics knowledge', 'Data preparation'],
  },
  {
    id: 'business',
    name: 'Business Analyst',
    field: 'Business Intelligence',
    skills: ['SQL', 'Communication', 'Critical Thinking', 'Data Analysis'],
    qualification: 'Business, Computing or related background',
    demand: 'Cross-industry opportunities',
    learning: 'Moderate',
    description: 'Connects business requirements with data and technology.',
    advantages: ['Business and technology exposure', 'Multiple industries'],
    challenges: ['Requirement analysis', 'Stakeholder communication'],
  },
  {
    id: 'cyber',
    name: 'Cybersecurity Analyst',
    field: 'Cybersecurity',
    skills: ['Networking', 'Linux', 'Security Fundamentals', 'Problem Solving'],
    qualification: 'Computer Science, IT or cybersecurity background',
    demand: 'Growing opportunities',
    learning: 'Advanced',
    description: 'Helps organisations identify and manage security risks.',
    advantages: ['Specialised technical field', 'Security-focused work'],
    challenges: ['Constantly changing threats', 'Broad technical knowledge'],
  },
  {
    id: 'web',
    name: 'Web Developer',
    field: 'Web Technologies',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    qualification: 'Computer Science, IT or practical development skills',
    demand: 'Broad opportunities',
    learning: 'Moderate',
    description: 'Builds and maintains websites and web applications.',
    advantages: ['Visible project outcomes', 'Freelance possibilities'],
    challenges: ['Changing frameworks', 'Frontend and backend complexity'],
  },
]

const styles = {
  panel: {
    background: '#111b2d',
    border: '1px solid #26364d',
    borderRadius: '13px',
    padding: '20px',
  },
  label: {
    color: '#38bdf8',
    fontSize: '12px',
    fontWeight: '700',
    marginBottom: '9px',
    letterSpacing: '1px',
  },
  muted: { color: '#94a3b8', lineHeight: '1.7' },
}

function Compare() {
  const [selected, setSelected] = useState(['software', 'ai'])

  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchDecisionAnalysis()
  }, [])

  async function fetchDecisionAnalysis() {
    try {
      setLoading(true)
      setError('')

      const token = localStorage.getItem('edqra_token')

      if (!token) {
        setError('Please log in to view your personalised Decision Matrix.')
        return
      }

      const response = await fetch(`${API_URL}/decision`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Unable to generate decision analysis.')
        return
      }

      setAnalysis(data.analysis)
    } catch (error) {
      console.error('Decision Matrix error:', error)
      setError('Unable to connect to the EDQRA server.')
    } finally {
      setLoading(false)
    }
  }

  function togglePathway(id) {
    setSelected((previous) => {
      if (previous.includes(id)) {
        return previous.filter((item) => item !== id)
      }

      if (previous.length >= 3) return previous

      return [...previous, id]
    })
  }

  const selectedPathways = selected
    .map((id) => pathways.find((path) => path.id === id))
    .filter(Boolean)

  return (
    <section className="compare-page">

      <header className="compare-reveal" style={{ animationDelay: '0.1s' }}>
        <p style={styles.label}>EDQRA DECISION INTELLIGENCE</p>

        <h1 style={{ fontSize: '30px', marginBottom: '10px' }}>
          Comparison Engine
        </h1>

        <p style={styles.muted}>
          Compare educational and career pathways to understand their
          requirements, opportunities and challenges before making a decision.
        </p>
      </header>

      {/* PERSONAL DECISION MATRIX */}

      <div
        className="compare-reveal"
        style={{
          ...styles.panel,
          marginBottom: '25px',
          animationDelay: '0.4s',
        }}
      >

        <p style={styles.label}>PERSONALISED ANALYSIS</p>

        <h2 style={{ fontSize: '21px', marginBottom: '12px' }}>
          Your Career Decision Matrix
        </h2>

        {loading ? (
          <p style={styles.muted}>
            Analysing your education, career profile and assessment...
          </p>
        ) : error ? (
          <div>
            <p style={{ color: '#fbbf24', marginBottom: '14px' }}>
              {error}
            </p>

            <button
              onClick={fetchDecisionAnalysis}
              style={{
                padding: '10px 16px',
                border: 'none',
                borderRadius: '7px',
                background: '#0284c7',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              Retry Analysis
            </button>
          </div>
        ) : analysis ? (
          <>

            <p style={styles.muted}>
              Your selected career: <strong style={{ color: '#38bdf8' }}>
                {analysis.career}
              </strong>
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '14px',
              marginTop: '20px',
            }}>

              {[
                {
                  title: 'READINESS SCORE',
                  value: `${analysis.readinessScore}%`,
                  description: 'Career readiness indicator',
                  color: '#38bdf8',
                },
                {
                  title: 'READINESS LEVEL',
                  value: analysis.readinessLevel,
                  description: 'Based on your latest assessment',
                  color: '#4ade80',
                },
                {
                  title: 'ASSESSMENT SCORE',
                  value: `${analysis.assessmentScore}/10`,
                  description: 'Latest assessment result',
                  color: '#f1f5f9',
                },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className="compare-reveal"
                  style={{
                    ...styles.panel,
                    background: '#0c1524',
                    animationDelay: `${0.7 + index * 0.2}s`,
                  }}
                >
                  <p style={styles.label}>{item.title}</p>

                  <h2 style={{
                    fontSize: index === 1 ? '19px' : '30px',
                    color: item.color,
                  }}>
                    {item.value}
                  </h2>

                  <p style={styles.muted}>{item.description}</p>
                </div>
              ))}

            </div>

            {/* SKILL BREAKDOWN */}

            <h3
              className="compare-reveal"
              style={{
                marginTop: '25px',
                marginBottom: '15px',
                animationDelay: '1.4s',
              }}
            >
              Skill Performance
            </h3>

            {analysis.skillBreakdown.map((skill, index) => (
              <div
                key={skill.category}
                className="compare-reveal"
                style={{
                  marginBottom: '18px',
                  animationDelay: `${1.5 + index * 0.15}s`,
                }}
              >

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '7px',
                }}>
                  <strong style={{ fontSize: '13px' }}>
                    {skill.category}
                  </strong>

                  <span style={{ color: '#38bdf8', fontSize: '13px' }}>
                    {skill.score}%
                  </span>
                </div>

                <div style={{
                  height: '8px',
                  background: '#26364d',
                  borderRadius: '10px',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${skill.score}%`,
                    height: '100%',
                    background: '#38bdf8',
                    borderRadius: '10px',
                  }} />
                </div>

                <p style={{ ...styles.muted, fontSize: '11px' }}>
                  Career importance: {skill.weight}%
                </p>

              </div>
            ))}

            {/* STRENGTHS */}

            <div
              className="compare-reveal"
              style={{ marginTop: '25px', animationDelay: '2.2s' }}
            >
              <h3 style={{ color: '#4ade80', marginBottom: '12px' }}>
                Your Strengths
              </h3>

              {analysis.strengths.length > 0 ? (
                analysis.strengths.map((item) => (
                  <p key={item} style={styles.muted}>
                    ✓ {item}
                  </p>
                ))
              ) : (
                <p style={styles.muted}>
                  Continue developing your foundational skills.
                </p>
              )}
            </div>

            {/* IMPROVEMENTS */}

            <div
              className="compare-reveal"
              style={{ marginTop: '25px', animationDelay: '2.4s' }}
            >
              <h3 style={{ color: '#fbbf24', marginBottom: '12px' }}>
                Areas to Improve
              </h3>

              {analysis.improvements.length > 0 ? (
                analysis.improvements.map((item, index) => (
                  <div
                    key={item.category}
                    style={{
                      ...styles.panel,
                      marginBottom: '10px',
                      background: '#0c1524',
                      animationDelay: `${2.5 + index * 0.15}s`,
                    }}
                  >
                    <strong>{item.category}</strong>

                    <p style={{ ...styles.muted, fontSize: '13px' }}>
                      Current: {item.currentScore}% ·
                      Target: {item.targetScore}% ·
                      Gap: {item.gap}%
                    </p>
                  </div>
                ))
              ) : (
                <p style={styles.muted}>
                  All assessed skill categories meet the current target.
                </p>
              )}
            </div>

            {/* ROADMAP */}

            <div
              className="compare-reveal"
              style={{ marginTop: '25px', animationDelay: '2.8s' }}
            >
              <h3 style={{ marginBottom: '14px' }}>
                Your Improvement Roadmap
              </h3>

              {analysis.roadmap.length > 0 ? (
                analysis.roadmap.map((item, index) => (
                  <div
                    key={item.priority}
                    style={{
                      display: 'flex',
                      gap: '14px',
                      marginBottom: '15px',
                      padding: '15px',
                      background: '#0c1524',
                      borderRadius: '9px',
                    }}
                  >
                    <div style={{
                      minWidth: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      background: '#12304a',
                      color: '#38bdf8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      {item.priority}
                    </div>

                    <div>
                      <strong>{item.skill}</strong>

                      <p style={{ ...styles.muted, fontSize: '13px' }}>
                        {item.action}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p style={styles.muted}>
                  No improvement priorities identified currently.
                </p>
              )}
            </div>

            <p
              className="compare-reveal"
              style={{
                ...styles.muted,
                fontSize: '12px',
                marginTop: '20px',
                borderTop: '1px solid #26364d',
                paddingTop: '15px',
                animationDelay: '3s',
              }}
            >
              {analysis.explanation}
            </p>

            <button
              onClick={fetchDecisionAnalysis}
              style={{
                marginTop: '15px',
                padding: '10px 16px',
                border: '1px solid #38bdf8',
                borderRadius: '7px',
                background: 'transparent',
                color: '#38bdf8',
                cursor: 'pointer',
              }}
            >
              Refresh Analysis
            </button>

          </>
        ) : null}

      </div>

      {/* PATHWAY COMPARISON */}

      <div
        className="compare-reveal"
        style={{
          ...styles.panel,
          marginBottom: '24px',
          animationDelay: '0.7s',
        }}
      >

        <h2 style={{ fontSize: '19px', marginBottom: '8px' }}>
          Select your pathways
        </h2>

        <p style={{ ...styles.muted, fontSize: '13px', marginBottom: '17px' }}>
          Choose up to three career pathways for comparison.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '10px',
        }}>
          {pathways.map((path, index) => {
            const active = selected.includes(path.id)

            return (
              <button
                key={path.id}
                className="compare-reveal"
                onClick={() => togglePathway(path.id)}
                style={{
                  textAlign: 'left',
                  padding: '15px',
                  borderRadius: '9px',
                  border: active ? '1px solid #38bdf8' : '1px solid #334155',
                  background: active ? '#12304a' : '#0c1524',
                  color: '#f1f5f9',
                  cursor: 'pointer',
                  animationDelay: `${0.9 + index * 0.15}s`,
                }}
              >
                <span style={{ color: active ? '#38bdf8' : '#94a3b8' }}>
                  {active ? '✓ Selected' : '+ Select'}
                </span>

                <h3 style={{ marginTop: '9px', fontSize: '15px' }}>
                  {path.name}
                </h3>

                <p style={{ ...styles.muted, fontSize: '12px', marginTop: '5px' }}>
                  {path.field}
                </p>
              </button>
            )
          })}
        </div>

        <p style={{ ...styles.muted, fontSize: '12px', marginTop: '15px' }}>
          {selected.length} of 3 pathways selected
        </p>

      </div>

      {selectedPathways.length > 0 ? (
        <>

          <h2
            className="compare-reveal"
            style={{
              fontSize: '21px',
              marginBottom: '15px',
              animationDelay: '0.2s',
            }}
          >
            Pathway Comparison
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${selectedPathways.length}, minmax(0, 1fr))`,
            gap: '14px',
            marginBottom: '22px',
          }}>
            {selectedPathways.map((path, index) => (
              <div
                key={path.id}
                className="compare-reveal"
                style={{
                  ...styles.panel,
                  animationDelay: `${0.4 + index * 0.2}s`,
                }}
              >
                <p style={styles.label}>{path.field.toUpperCase()}</p>

                <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>
                  {path.name}
                </h3>

                <p style={{ ...styles.muted, fontSize: '13px' }}>
                  {path.description}
                </p>
              </div>
            ))}
          </div>

          {[
            { title: 'Required Qualifications', key: 'qualification' },
            { title: 'Industry Opportunities', key: 'demand' },
            { title: 'Learning Complexity', key: 'learning' },
          ].map((row, index) => (
            <div
              key={row.key}
              className="compare-reveal"
              style={{
                ...styles.panel,
                marginBottom: '13px',
                animationDelay: `${0.7 + index * 0.25}s`,
              }}
            >
              <h3 style={{
                fontSize: '15px',
                marginBottom: '15px',
                color: '#38bdf8',
              }}>
                {row.title}
              </h3>

              <div style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${selectedPathways.length}, minmax(0, 1fr))`,
                gap: '14px',
              }}>
                {selectedPathways.map((path) => (
                  <p key={path.id} style={{ ...styles.muted, fontSize: '13px' }}>
                    <strong style={{ color: '#f1f5f9' }}>{path.name}</strong>
                    <br />
                    {path[row.key]}
                  </p>
                ))}
              </div>
            </div>
          ))}

          <div
            className="compare-reveal"
            style={{
              ...styles.panel,
              animationDelay: '1.5s',
            }}
          >
            <h3 style={{ fontSize: '18px', marginBottom: '18px' }}>
              Skills and Trade-offs
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${selectedPathways.length}, minmax(0, 1fr))`,
              gap: '18px',
            }}>
              {selectedPathways.map((path, index) => (
                <div
                  key={path.id}
                  className="compare-reveal"
                  style={{ animationDelay: `${1.7 + index * 0.2}s` }}
                >
                  <h4 style={{ marginBottom: '10px' }}>{path.name}</h4>

                  <p style={{ ...styles.label, color: '#4ade80' }}>
                    KEY SKILLS
                  </p>

                  {path.skills.map((skill) => (
                    <p key={skill} style={{
                      ...styles.muted,
                      fontSize: '13px',
                      marginBottom: '7px',
                    }}>
                      • {skill}
                    </p>
                  ))}

                  <p style={{
                    ...styles.label,
                    color: '#4ade80',
                    marginTop: '18px',
                  }}>
                    ADVANTAGES
                  </p>

                  {path.advantages.map((item) => (
                    <p key={item} style={{
                      ...styles.muted,
                      fontSize: '13px',
                      marginBottom: '7px',
                    }}>
                      + {item}
                    </p>
                  ))}

                  <p style={{
                    ...styles.label,
                    color: '#fbbf24',
                    marginTop: '18px',
                  }}>
                    CHALLENGES
                  </p>

                  {path.challenges.map((item) => (
                    <p key={item} style={{
                      ...styles.muted,
                      fontSize: '13px',
                      marginBottom: '7px',
                    }}>
                      − {item}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>

        </>
      ) : (
        <div
          className="compare-reveal"
          style={{ ...styles.panel, textAlign: 'center' }}
        >
          <p style={styles.muted}>
            Select at least one pathway to begin comparing.
          </p>
        </div>
      )}

    </section>
  )
}

export default Compare
