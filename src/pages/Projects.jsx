
import { useState } from 'react'
import { Copy } from 'lucide-react'
import ProjectTable from '../components/ProjectTable'
import { categories } from '../data'

export function Projects({ projects, query, clear }) {
  const found = projects.filter((p) =>
    p.name.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <>
      <h3>
        {found.length} projects{' '}
        {query && <button className="btn ghost" onClick={clear}>Clear search</button>}
      </h3>
      <ProjectTable projects={found} />
    </>
  )
}

export function Project({ project }) {
  if (!project) {
    return (
      <div className="card empty">
        <p>Project not found.</p>
        <a href="#projects">Back to My Projects</a>
      </div>
    )
  }

  const analysis = project.analysis
  const finalBrief = project.finalBrief
  const answers = project.answers || {}

  return (
    <>
      <a href="#projects">Back to My Projects</a>

      <h3>
        {project.name}{' '}
        <small className="tag">
          {finalBrief ? 'Final brief ready' : analysis ? 'AI analyzed' : 'Sample data'}
        </small>
      </h3>

      <div className="card request">
        <b>Original Client Request</b>
        <p>{project.request}</p>
      </div>

      {analysis && (
        <>
          <h3>Initial AI Analysis</h3>
          <div className="grid two">
            <div className="card group confirmed">
              <b>Confirmed Requirements</b>
              <ul>
                {analysis.confirmedRequirements.map((item, i) => (
                  <li key={i}>
                    <b>{item.requirement}</b>
                    <p>Source: "{item.sourceQuote}"</p>
                    <p>{item.interpretation}</p>
                    {item.unresolvedDetails.map((detail, j) => (
                      <p key={j}>Unresolved: {detail}</p>
                    ))}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card group unclear">
              <b>Unclear Statements</b>
              <ul>
                {analysis.unclearStatements.map((item, i) => (
                  <li key={i}>
                    <b>{item.text}</b>
                    <p>{item.whyUnclear}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card group missing">
              <b>Missing Decisions</b>
              <ul>
                {analysis.missingDecisions.map((item, i) => (
                  <li key={i}>
                    <b>{item.decision}</b>
                    <p>{item.whyNeeded}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card group assumed">
              <b>Unverified Assumptions</b>
              <ul>
                {analysis.assumptions.map((item, i) => (
                  <li key={i}>
                    <b>{item.possibility}</b>
                    <p>{item.reason}</p>
                    <small>Confirmed: No</small>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card group">
              <b>Clarification Questions</b>
              <ul>
                {analysis.clarificationQuestions.map((item, i) => (
                  <li key={i}>
                    <b>[{item.priority}] {item.question}</b>
                    <p>Related to: {item.relatedTo}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}

      {analysis && (
        <div className="card">
          <h3>Client Answers</h3>
          {analysis.clarificationQuestions.map((item, i) => (
            <div key={i}>
              <b>{i + 1}. {item.question}</b>
              <p>{answers[i]?.trim() || 'Not answered'}</p>
            </div>
          ))}
        </div>
      )}

      {finalBrief && (
        <>
          <h3>Final Project Brief</h3>
          <div className="grid two">
            <div className="card">
              <b>Final Requirements</b>
              <ul>{finalBrief.finalRequirements.map((x, i) => <li key={i}>{x}</li>)}</ul>
            </div>

            <div className="card">
              <b>Scope Inclusions</b>
              <ul>{finalBrief.scopeInclusions.map((x, i) => <li key={i}>{x}</li>)}</ul>
            </div>

            <div className="card">
              <b>Scope Exclusions</b>
              <ul>{finalBrief.scopeExclusions.map((x, i) => <li key={i}>{x}</li>)}</ul>
            </div>

            <div className="card">
              <b>Deliverables</b>
              <ul>{finalBrief.deliverables.map((x, i) => <li key={i}>{x}</li>)}</ul>
            </div>

            <div className="card">
              <b>Acceptance Criteria</b>
              <ul>{finalBrief.acceptanceCriteria.map((x, i) => <li key={i}>{x}</li>)}</ul>
            </div>

            <div className="card">
              <b>Remaining Questions</b>
              <ul>{finalBrief.remainingQuestions.map((x, i) => <li key={i}>{x}</li>)}</ul>
            </div>

            <div className="card">
              <b>Unverified Assumptions</b>
              <ul>{finalBrief.unverifiedAssumptions.map((x, i) => <li key={i}>{x}</li>)}</ul>
            </div>
          </div>
        </>
      )}

      {!analysis && project.confirmed && (
        <div className="grid two">
          {categories.map(([key, label]) => (
            <div className={`card group ${key}`} key={key}>
              <b>{label}</b>
              <ul>
                {(project[key] || []).map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {!analysis && !project.confirmed && (
        <div className="card">
          <p>This project has not been analyzed yet.</p>
        </div>
      )}
    </>
  )
}

export function Briefs({ projects }) {
  const [message, setMessage] = useState('')

  async function copy(p) {
    const a = p.analysis
    const f = p.finalBrief
    const answers = p.answers || {}

    const sections = [
      p.name,
      '\nORIGINAL CLIENT REQUEST\n' + p.request
    ]

    if (a) {
      sections.push(
        '\nCONFIRMED REQUIREMENTS\n' +
        a.confirmedRequirements.map(x => `- ${x.requirement}\n Source: ${x.sourceQuote}`).join('\n'),
        '\nUNCLEAR STATEMENTS\n' +
        a.unclearStatements.map(x => `- ${x.text}: ${x.whyUnclear}`).join('\n'),
        '\nMISSING DECISIONS\n' +
        a.missingDecisions.map(x => `- ${x.decision}: ${x.whyNeeded}`).join('\n'),
        '\nCLARIFICATION QUESTIONS AND CLIENT ANSWERS\n' +
        a.clarificationQuestions.map((x, i) =>
          `Q: ${x.question}\nAnswer: ${answers[i]?.trim() || 'Not answered'}`
        ).join('\n\n')
      )
    }

    if (f) {
      sections.push(
        '\nFINAL REQUIREMENTS\n' + f.finalRequirements.map(x => `- ${x}`).join('\n'),
        '\nSCOPE INCLUSIONS\n' + f.scopeInclusions.map(x => `- ${x}`).join('\n'),
        '\nSCOPE EXCLUSIONS\n' + f.scopeExclusions.map(x => `- ${x}`).join('\n'),
        '\nDELIVERABLES\n' + f.deliverables.map(x => `- ${x}`).join('\n'),
        '\nACCEPTANCE CRITERIA\n' + f.acceptanceCriteria.map(x => `- ${x}`).join('\n'),
        '\nREMAINING QUESTIONS\n' + f.remainingQuestions.map(x => `- ${x}`).join('\n'),
        '\nUNVERIFIED ASSUMPTIONS\n' + f.unverifiedAssumptions.map(x => `- ${x}`).join('\n')
      )
    }

    try {
      await navigator.clipboard.writeText(sections.join('\n'))
      setMessage(`Copied the complete ${p.name} brief.`)
    } catch {
      setMessage('Copy failed. Open the brief and copy manually.')
    }
  }

  const saved = projects.filter(p =>
    p.status === 'Brief ready' || p.status === 'Final brief ready'
  )

  return (
    <>
      <h3>Saved Briefs</h3>
      <p role="status">{message}</p>

      {saved.length === 0 && <p>No saved briefs yet.</p>}

      <div className="grid three">
        {saved.map(p => (
          <div className="card brief" key={p.id}>
            <b>{p.name}</b>
            <small>{p.date}</small>
            <small>{p.finalBrief ? 'Final brief with client answers' : 'AI analyzed brief'}</small>
            <div className="actions">
              <a className="btn" href={`#project/${p.id}`}>Open</a>
              <button className="btn ghost" onClick={() => copy(p)}>
                <Copy size={15} /> Copy
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
