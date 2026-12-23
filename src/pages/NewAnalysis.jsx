
import { useState } from 'react'
import { Save, Info, Sparkles, LoaderCircle, FileCheck } from 'lucide-react'
import { sampleRequest } from '../data'

export default function NewAnalysis({ onSave }) {
  const [name, setName] = useState('')
  const [request, setRequest] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [finalizing, setFinalizing] = useState(false)
  const [analysis, setAnalysis] = useState(null)
  const [answers, setAnswers] = useState({})
  const [finalBrief, setFinalBrief] = useState(null)

  async function analyze(e) {
    e.preventDefault()
    setError('')
    setAnalysis(null)
    setFinalBrief(null)
    setAnswers({})

    if (!name.trim() || !request.trim()) {
      setError('Add a project name and client request.')
      return
    }

    if (request.trim().length < 20) {
      setError('Client request must contain at least 20 characters.')
      return
    }

    setLoading(true)

    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

      const response = await fetch(`${baseUrl}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ request: request.trim() })
      })

      const data = await response.json()

      if (!response.ok) throw new Error(data.error || 'Analysis failed.')

      setAnalysis(data.analysis)
    } catch (err) {
      setError(err.message || 'Unable to connect to EXIGO backend.')
    } finally {
      setLoading(false)
    }
  }

  async function generateFinalBrief() {
    setError('')
    setFinalizing(true)

    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

      const formattedAnswers = analysis.clarificationQuestions.map((item, i) => ({
        question: item.question,
        answer: answers[i]?.trim() || 'Not answered'
      }))

      const response = await fetch(`${baseUrl}/api/finalize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          request: request.trim(),
          analysis,
          answers: formattedAnswers
        })
      })

      const data = await response.json()

      if (!response.ok) throw new Error(data.error || 'Finalization failed.')

      setFinalBrief(data.finalBrief)
    } catch (err) {
      setError(err.message || 'Unable to generate final brief.')
    } finally {
      setFinalizing(false)
    }
  }

  function saveBrief() {
    if (!analysis) return

    const id = `project-${Date.now()}`

    onSave({
      id,
      name: name.trim(),
      request: request.trim(),
      status: finalBrief ? 'Final brief ready' : 'Brief ready',
      date: new Date().toLocaleDateString('en-GB'),
      confirmed: analysis.confirmedRequirements.map(x => x.requirement),
      unclear: analysis.unclearStatements.map(x => x.text),
      missing: analysis.missingDecisions.map(x => x.decision),
      assumed: analysis.assumptions.map(x => x.possibility),
      analysis,
      finalBrief,
      answers
    })

    window.location.hash = `project/${id}`
  }

  return (
    <div className="form">
      <form className="card form" onSubmit={analyze}>
        <p className="notice">
          <Info size={18} />
          EXIGO uses evidence-based Gemini AI analysis to clarify client requirements.
        </p>

        <label>
          Project name
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="e.g. Salon booking website"
          />
        </label>

        <label>
          Client request
          <textarea
            rows="10"
            value={request}
            onChange={e => setRequest(e.target.value)}
            placeholder="Paste the client's message here"
          />
        </label>

        {error && <p role="alert" className="error">{error}</p>}

        <div className="actions">
          <button className="btn" disabled={loading}>
            {loading
              ? <><LoaderCircle size={16} /> Analyzing...</>
              : <><Sparkles size={16} /> Analyze with AI</>}
          </button>

          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              setName('Sample salon request')
              setRequest(sampleRequest)
              setAnalysis(null)
              setFinalBrief(null)
              setAnswers({})
              setError('')
            }}
          >
            Use sample request
          </button>
        </div>
      </form>

      {analysis && (
        <div className="card">
          <h3><Sparkles size={18} /> AI Analysis Results</h3>

          <h4>Confirmed Requirements</h4>
          {analysis.confirmedRequirements.map((item, i) => (
            <div key={i}>
              <b>{item.requirement}</b>
              <p>Source: "{item.sourceQuote}"</p>
              <p>{item.interpretation}</p>
              {item.unresolvedDetails.map((x, j) => <p key={j}>Unresolved: {x}</p>)}
            </div>
          ))}

          <h4>Unclear Statements</h4>
          {analysis.unclearStatements.map((x, i) => (
            <p key={i}><b>{x.text}</b> — {x.whyUnclear}</p>
          ))}

          <h4>Missing Decisions</h4>
          {analysis.missingDecisions.map((x, i) => (
            <p key={i}><b>{x.decision}</b> — {x.whyNeeded}</p>
          ))}

          <h4>Unverified Assumptions</h4>
          {analysis.assumptions.map((x, i) => (
            <p key={i}>{x.possibility} — {x.reason}</p>
          ))}

          <h4>Clarification Questions</h4>
          {analysis.clarificationQuestions.map((x, i) => (
            <p key={i}>
              <b>[{x.priority}]</b> {x.question}
            </p>
          ))}

          <h4>Deliverables</h4>
          {analysis.deliverables.map((x, i) => <p key={i}>• {x}</p>)}

          <h4>Acceptance Criteria</h4>
          {analysis.acceptanceCriteria.map((x, i) => <p key={i}>• {x}</p>)}

          <hr />

          <h3><Info size={18} /> Client Clarification</h3>
          <p>Enter the client's answers to the questions below. Leave unanswered questions blank.</p>

          {analysis.clarificationQuestions.map((item, i) => (
            <label key={i}>
              <b>{i + 1}. {item.question}</b>
              <textarea
                rows="3"
                value={answers[i] || ''}
                onChange={e => setAnswers(prev => ({
                  ...prev,
                  [i]: e.target.value
                }))}
                placeholder="Enter client's answer..."
              />
            </label>
          ))}

          <button
            type="button"
            className="btn"
            onClick={generateFinalBrief}
            disabled={finalizing}
          >
            {finalizing
              ? <><LoaderCircle size={16} /> Generating...</>
              : <><FileCheck size={16} /> Generate Final Brief</>}
          </button>

          {finalBrief && (
            <div>
              <hr />
              <h3><FileCheck size={18} /> Final Project Brief</h3>

              <h4>Final Requirements</h4>
              {finalBrief.finalRequirements.map((x, i) => <p key={i}>• {x}</p>)}

              <h4>Scope Inclusions</h4>
              {finalBrief.scopeInclusions.map((x, i) => <p key={i}>• {x}</p>)}

              <h4>Scope Exclusions</h4>
              {finalBrief.scopeExclusions.map((x, i) => <p key={i}>• {x}</p>)}

              <h4>Deliverables</h4>
              {finalBrief.deliverables.map((x, i) => <p key={i}>• {x}</p>)}

              <h4>Acceptance Criteria</h4>
              {finalBrief.acceptanceCriteria.map((x, i) => <p key={i}>• {x}</p>)}

              <h4>Remaining Questions</h4>
              {finalBrief.remainingQuestions.map((x, i) => <p key={i}>• {x}</p>)}

              <h4>Unverified Assumptions</h4>
              {finalBrief.unverifiedAssumptions.map((x, i) => <p key={i}>• {x}</p>)}
            </div>
          )}

          <button type="button" className="btn" onClick={saveBrief}>
            <Save size={16} /> Save {finalBrief ? 'Final' : 'Analyzed'} Brief
          </button>
        </div>
      )}
    </div>
  )
}
