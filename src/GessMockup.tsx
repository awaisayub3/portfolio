import GessDashboard from './GessDashboard'

// Browser-window mockup around the gESS login screen. `fill` stretches to the parent box (cards / stage).
export default function GessMockup({ fill = false }: { fill?: boolean }) {
  return (
    <div style={{ padding: fill ? '6%' : 'clamp(16px, 4vw, 56px)', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: fill ? '100%' : undefined, boxSizing: 'border-box', background: 'linear-gradient(135deg, #E6F4F1, #BFE3DC)', borderRadius: fill ? 0 : 12, border: fill ? undefined : '1px solid rgba(0,0,0,0.08)' }}>
      <div style={{ width: '100%', borderRadius: 8, overflow: 'hidden', background: '#fff', boxShadow: '0 30px 60px -20px rgba(0,60,52,0.45), 0 0 0 1px rgba(0,0,0,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: fill ? '6px 10px' : '10px 14px', background: '#ECEFF1', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'flex', gap: 5 }}>
            {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <span key={c} style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />)}
          </div>
          <div style={{ flex: 1, maxWidth: 320, margin: '0 auto', padding: '3px 10px', borderRadius: 6, background: '#fff', fontSize: 11, color: '#757575', textAlign: 'center', fontFamily: 'Inter, sans-serif', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>gess.company.com/dashboard</div>
          <div style={{ width: 34 }} />
        </div>
        <GessDashboard />
      </div>
    </div>
  )
}
