import { useState } from 'react'

const TO = 'awaisayub3@gmail.com'
const ENDPOINT = 'https://formspree.io/f/mnpdvepq'
type Status = 'idle' | 'sending' | 'sent' | 'error'
type Tab = 'message' | 'slot'

const SLOTS = ['Mon · 10:00', 'Mon · 15:00', 'Tue · 11:00', 'Wed · 16:00', 'Thu · 10:00', 'Fri · 14:00']
const INK = '#0c2623'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const field: React.CSSProperties = {
  width: '100%', boxSizing: 'border-box', background: '#fff', border: '1px solid #c5dfda', color: INK,
  fontFamily: "'Outfit', sans-serif", fontSize: 16, padding: '17px 20px', outline: 'none', borderRadius: 14,
  transition: 'border-color 0.2s, box-shadow 0.2s',
}
const focus = (e: React.FocusEvent<HTMLElement>) => { e.currentTarget.style.borderColor = 'var(--lime)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(var(--lime-rgb),0.18)' }
const blur = (e: React.FocusEvent<HTMLElement>) => { e.currentTarget.style.borderColor = '#c5dfda'; e.currentTarget.style.boxShadow = 'none' }

export default function ContactForm() {
  const [tab, setTab] = useState<Tab>('message')
  const [status, setStatus] = useState<Status>('idle')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [slot, setSlot] = useState('')
  const [sentAs, setSentAs] = useState<Tab>('message')

  const valid = name.trim().length > 1 && EMAIL_RE.test(email) && (tab === 'message' ? message.trim().length > 4 : !!slot)

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!valid || status === 'sending') return
    if (new FormData(e.currentTarget).get('website')) return
    setStatus('sending')
    try {
      const subject = tab === 'slot' ? `Call request from ${name} (${slot})` : `Portfolio enquiry from ${name}`
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(
          tab === 'slot'
            ? { name, email, subject, request_type: 'Call booking request', preferred_slot: slot, message: message || '(none)', _replyto: email }
            : { name, email, subject, request_type: 'Message', message, _replyto: email },
        ),
      })
      if (!res.ok) throw new Error()
      setSentAs(tab)
      setName(''); setEmail(''); setMessage(''); setSlot('')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const tabBtn = (id: Tab, label: string) => {
    const on = tab === id
    return (
      <button
        type="button" role="tab" aria-selected={on}
        onClick={() => { setTab(id); setStatus('idle') }}
        style={{
          cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: on ? 600 : 500,
          padding: '17px 26px', whiteSpace: 'nowrap', borderRadius: '16px 16px 0 0', marginBottom: -1,
          borderWidth: 1, borderStyle: 'solid',
          borderTopColor: on ? 'var(--border)' : 'transparent', borderLeftColor: on ? 'var(--border)' : 'transparent',
          borderRightColor: on ? 'var(--border)' : 'transparent', borderBottomColor: on ? 'var(--paper)' : 'transparent',
          boxShadow: on ? 'inset 0 3px 0 var(--lime)' : 'none',
          background: on ? 'var(--paper)' : 'transparent', color: on ? INK : 'var(--text-mute)',
          transition: 'background 0.25s, color 0.25s', position: 'relative', zIndex: on ? 2 : 1,
        }}
      >
        {label}
      </button>
    )
  }

  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, justifyContent: 'flex-start' }} role="tablist">
        {tabBtn('message', 'Send a message')}
        {tabBtn('slot', 'Book a slot')}
        <span className="r-reply" style={{ marginLeft: 'auto', fontFamily: "'Caveat', cursive", fontSize: 24, color: 'var(--text-sub)', paddingBottom: 14, paddingRight: 8, whiteSpace: 'nowrap' }}>
          I reply within a day
        </span>
      </div>

      <form onSubmit={submit} role="tabpanel" className="r-paper" data-tab={tab} style={{ position: 'relative', background: 'var(--paper)', color: INK, borderRadius: tab === 'message' ? '0 26px 26px 26px' : '26px 26px 26px 26px', padding: '34px 30px 30px', boxShadow: '0 30px 60px -30px rgba(0,0,0,0.45)' }}>
        <span aria-hidden className="r-paper-fold" />
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden style={{ position: 'absolute', left: '-9999px', opacity: 0 }} />

        <div style={{ display: 'grid', gap: 14 }}>
          <input aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" style={field} onFocus={focus} onBlur={blur} />
          <input aria-label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" autoComplete="email" style={field} onFocus={focus} onBlur={blur} />

          {tab === 'slot' && (
            <div role="radiogroup" aria-label="Preferred time" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(118px, 1fr))', gap: 10 }}>
              {SLOTS.map((s) => {
                const on = slot === s
                return (
                  <button key={s} type="button" role="radio" aria-checked={on} onClick={() => setSlot(s)}
                    style={{ cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 500, padding: '13px 10px', borderRadius: 12, border: `1px solid ${on ? 'var(--lime)' : '#c5dfda'}`, background: on ? 'var(--lime)' : '#fff', color: on ? 'var(--on-lime)' : INK, transition: 'all 0.2s' }}>
                    {s}
                  </button>
                )
              })}
            </div>
          )}

          <textarea aria-label={tab === 'slot' ? 'What would you like to discuss? (optional)' : 'Your message'} value={message} onChange={(e) => setMessage(e.target.value)} rows={tab === 'slot' ? 3 : 5}
            placeholder={tab === 'slot' ? 'What would you like to discuss? (optional)' : 'Your message'} style={{ ...field, resize: 'vertical' }} onFocus={focus} onBlur={blur} />
        </div>

        <button type="submit" disabled={!valid || status === 'sending'} style={{
          width: '100%', marginTop: 20, padding: '19px 24px', border: 'none', borderRadius: 14, fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 600,
          background: valid ? 'var(--lime)' : '#5a6f6b', color: valid ? 'var(--on-lime)' : '#fff', cursor: valid ? 'pointer' : 'not-allowed', transition: 'background 0.25s, transform 0.2s',
        }}>
          {status === 'sending' ? 'Sending…' : tab === 'slot' ? 'Request this slot' : 'Send it'}
        </button>

        <p role="status" style={{ margin: '14px 0 0', fontSize: 13, lineHeight: 1.5, minHeight: 20, color: status === 'error' ? '#c0392b' : status === 'sent' ? '#00675b' : '#6d675f' }}>
          {status === 'sent' && (sentAs === 'slot' ? 'Thank you for reaching out! Your message has been sent successfully.' : 'Thank you for reaching out! Your message has been sent successfully.')}
          {status === 'error' && (
            <>Something went wrong, please try again, or email <a href={`mailto:${TO}?subject=Portfolio%20enquiry`} style={{ color: 'inherit', fontWeight: 600, textDecoration: 'underline' }}>{TO}</a> directly.</>
          )}
          {(status === 'idle' || status === 'sending') && (valid ? 'Looks good — ready to send.' : tab === 'slot' ? 'Add your name, a valid email and pick a slot to continue.' : 'Add your name, a valid email, and your message to continue.')}
        </p>
      </form>
    </div>
  )
}
