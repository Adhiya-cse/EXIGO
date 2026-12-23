import { useState } from 'react'
export default function Settings({ name, setName, clearDrafts, count }) {
  const [value, setValue] = useState(name)
  const [message, setMessage] = useState('')
  return (
    <form className="card form" onSubmit={(e) => { e.preventDefault(); setName(value.trim() || 'Demo User'); setMessage('Profile saved.') }}>
      <label>Display name<input value={value} onChange={(e) => setValue(e.target.value)} /></label>
      <div className="actions">
        <button className="btn">Save profile</button>
        <button type="button" className="btn ghost" disabled={!count} onClick={() => { clearDrafts(); setMessage('Drafts deleted.') }}>Delete {count} saved drafts</button>
      </div>
      <p role="status">{message}</p>
    </form>
  )
}
