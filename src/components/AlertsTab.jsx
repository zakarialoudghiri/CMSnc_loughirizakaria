import React from 'react';

export default function AlertsTab({ alerts }) {
  if (!alerts.length) {
    return (
      <div style={{
        textAlign: 'center', padding: '48px 0',
        color: 'var(--text3)', fontFamily: 'var(--mono)',
        fontSize: '11px', letterSpacing: '.1em',
      }}>
        Aucune alerte déclenchée
      </div>
    );
  }

  return (
    <div>
      {alerts.map((alert) => (
        <div key={alert.id} style={{
          background: 'rgba(255,68,68,0.05)',
          border: '1px solid rgba(255,68,68,0.25)',
          borderRadius: '10px', padding: '14px 16px',
          marginBottom: '10px',
        }}>
          {/* Header row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{
              fontFamily: 'var(--mono)', fontSize: '10px',
              color: 'var(--red)', letterSpacing: '.14em',
              textTransform: 'uppercase', fontWeight: '800',
            }}>
              ⚠ Alerte Concentration NC
            </span>
            <span style={{
              fontFamily: 'var(--mono)', fontSize: '10px',
              color: 'var(--text3)', letterSpacing: '.08em',
            }}>
              {alert.date} — {alert.time}
            </span>
          </div>

          {/* Category rows */}
          {alert.types.map(({ cat, count }) => (
            <div key={cat} style={{
              display: 'flex', alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(255,68,68,0.07)',
              border: '1px solid rgba(255,68,68,0.18)',
              borderRadius: '8px', padding: '10px 14px',
              marginBottom: '6px',
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{
                  fontFamily: 'var(--mono)', fontSize: '9px',
                  color: 'var(--text3)', letterSpacing: '.12em', textTransform: 'uppercase',
                }}>
                  {cat.split(' > ')[0]}
                </span>
                <span style={{
                  fontFamily: 'var(--sans)', fontSize: '13px',
                  color: 'var(--text)', fontWeight: '700',
                }}>
                  {cat.split(' > ').slice(1).join(' > ') || cat}
                </span>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: '12px' }}>
                <div style={{
                  fontFamily: 'var(--mono)', fontSize: '26px',
                  fontWeight: '800', color: 'var(--red)', lineHeight: '1',
                }}>
                  {count}
                </div>
                <div style={{
                  fontFamily: 'var(--mono)', fontSize: '9px',
                  color: 'rgba(255,68,68,0.65)', letterSpacing: '.1em',
                }}>
                  NC
                </div>
              </div>
            </div>
          ))}

          {/* Footer note */}
          <div style={{
            fontFamily: 'var(--mono)', fontSize: '10px',
            color: 'rgba(255,110,110,0.75)', letterSpacing: '.07em',
            marginTop: '6px', textAlign: 'center',
          }}>
            Action corrective immédiate requise — Notifier le responsable qualité
          </div>
        </div>
      ))}
    </div>
  );
}
