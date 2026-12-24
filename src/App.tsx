
import { useState, useEffect } from 'react'
import './App.css'

const applications = [
  {
    id: 1,
    company: 'NovaBridge Technologies',
    role: 'AI Engineering Intern',
    status: 'Awaiting response',
    applied: 'December 4, 2026',
    reviewed: true,
    assessment: true,
    days: 12,
  },
  {
    id: 2,
    company: 'SummitByte Labs',
    role: 'Software Engineering Intern',
    status: 'Under review',
    applied: 'December 15, 2026',
    reviewed: false,
    assessment: false,
    days: 3,
  },
  {
    id: 3,
    company: 'BluePeak Analytics',
    role: 'Data Analyst Intern',
    status: 'Awaiting response',
    applied: 'December 10, 2026',
    reviewed: true,
    assessment: false,
    days: 8,
  },
]


function readSavedIds(key: string, fallback: number[]): number[] {
  try {
    const saved = localStorage.getItem(key)

    if (!saved) return fallback

    const parsed = JSON.parse(saved)

    if (
      Array.isArray(parsed) &&
      parsed.every((id) => applications.some((app) => app.id === id))
    ) {
      return [...new Set<number>(parsed)]
    }

    return fallback
  } catch {
    return fallback
  }
}

function App() {
  const [selectedId, setSelectedId] = useState(1)

  const [reminders, setReminders] = useState<number[]>(() =>
    readSavedIds('nextstep-reminders', [])
  )

  const [completed, setCompleted] = useState<number[]>(() =>
    readSavedIds('nextstep-assessments', [1])
  )

  const [showMessage, setShowMessage] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(
        'nextstep-reminders',
        JSON.stringify(reminders)
      )

      localStorage.setItem(
        'nextstep-assessments',
        JSON.stringify(completed)
      )
    } catch (error) {
      console.warn('Browser storage unavailable:', error)
    }
  }, [reminders, completed])


  const selected =
    applications.find((app) => app.id === selectedId) ||
    applications[0]

  const assessmentDone = completed.includes(selected.id)
  const reminderSaved = reminders.includes(selected.id)

  function toggleReminder() {
    setReminders((previous) =>
      previous.includes(selected.id)
        ? previous.filter((id) => id !== selected.id)
        : [...previous, selected.id]
    )
  }

  function toggleAssessment() {
    setCompleted((previous) =>
      previous.includes(selected.id)
        ? previous.filter((id) => id !== selected.id)
        : [...previous, selected.id]
    )
  }

  const message = `Hello,

I wanted to follow up regarding my application for the ${
    selected.role
  } position at ${selected.company}.${
    assessmentDone
      ? ' I have also completed the technical assessment.'
      : ''
  }

I remain interested in the opportunity and would appreciate any available update regarding the next steps.

Thank you for your time.

Best regards,
Alex Morgan`

  return (
    <div className="app">
      <header className="topbar">
        <h2>NextStep</h2>
        <span>Student Career Workspace</span>
        <span className="prototype-label">
          Prototype with made-up data
        </span>
      </header>

      <main className="dashboard">
        <h1>My Applications</h1>
        <p>Track your progress and know what to do next.</p>

        <div className="stats">
          <div className="stat-card">
            <span>Applications</span>
            <h2>{applications.length}</h2>
          </div>

          <div className="stat-card">
            <span>Assessments completed</span>
            <h2>{completed.length}</h2>
          </div>

          <div className="stat-card">
            <span>Saved reminders</span>
            <h2>{reminders.length}</h2>
          </div>
        </div>

        <div className="workspace">
          <section className="application-list">
            <h2>Your applications</h2>

            {applications.map((application) => (
              <button
                key={application.id}
                className={`application-card ${
                  selectedId === application.id ? 'active' : ''
                }`}
                onClick={() => {
                  setSelectedId(application.id)
                  setShowMessage(false)
                }}
              >
                <strong>{application.role}</strong>
                <p>{application.company}</p>
                <span>{application.status}</span>
              </button>
            ))}
          </section>

          <section className="application-details">
            <h2>{selected.role}</h2>
            <p>{selected.company}</p>
            <span className="status">{selected.status}</span>

            <h3>Application journey</h3>

            <ul className="timeline">
              <li>✅ Application submitted — {selected.applied}</li>

              <li>
                {selected.reviewed ? '✅' : '🕒'} Employer review
              </li>

              <li>
                {assessmentDone ? '✅' : '○'} Technical assessment
                <small> — Student-reported</small>
              </li>

              <li>🕒 Awaiting employer update</li>
              <li>○ Interview — Not confirmed</li>
              <li>○ Hiring decision — Not confirmed</li>
            </ul>

            <button onClick={toggleAssessment}>
              {assessmentDone
                ? 'Undo assessment completion'
                : 'Mark assessment completed'}
            </button>

            <div className="recommendation">
              <h3>Recommended next step</h3>

              <p>
                {selected.days >= 7
                  ? `It has been ${selected.days} days since your last recorded update. Consider following up with the recruiter.`
                  : 'Continue monitoring your application for updates.'}
              </p>

              <button onClick={toggleReminder}>
                {reminderSaved
                  ? 'Remove follow-up reminder'
                  : 'Save follow-up reminder'}
              </button>

              <button
                onClick={() => setShowMessage(!showMessage)}
              >
                {showMessage
                  ? 'Hide message'
                  : 'Draft follow-up message'}
              </button>

              {reminderSaved && (
                <p>✅ Reminder added to your follow-up list.</p>
              )}

              {showMessage && (
                <div className="message">
                  <h3>Suggested recruiter message</h3>
                  <textarea
                    aria-label="Suggested recruiter message"
                    value={message}
                    readOnly
                    rows={10}
                  />
                  <p>
                    This is a simulated message. Nothing is sent
                    to an employer.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      <footer>
        NextStep — Unofficial student career prototype.
        All application information is fictional.
      </footer>
    </div>
  )
}

export default App
