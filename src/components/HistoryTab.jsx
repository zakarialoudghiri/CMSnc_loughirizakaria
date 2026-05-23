import React, { useState } from 'react';
import { CRIT_LABELS, CRIT_CLASSES, CRIT_ICONS } from '../data/constants';

export default function HistoryTab({ history, onReload, onDelete, historyLoading }) {
  const [deletingId, setDeletingId] = useState(null);

  if (historyLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text3)', fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.1em' }}>
        Chargement…
      </div>
    );
  }

  if (!history.length) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text3)', fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.1em' }}>
        Aucune NC analysée
      </div>
    );
  }

  const handleDelete = async (e, firestoreId) => {
    e.stopPropagation();
    if (!firestoreId) return;
    setDeletingId(firestoreId);
    onDelete(firestoreId);
  };

  return (
    <div>
      {history.map((item, i) => {
        const key = item.firestoreId || i;

        if (item.syntaxError) {
          return (
            <div className="history-item" key={key} onClick={() => onReload(i)}
              style={{ borderColor: 'rgba(255,68,68,0.25)', position: 'relative' }}>
              <div className="history-header">
                <span className="history-type" style={{ color: 'var(--red)' }}>⚠ SYNTAX ERROR</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span className="history-time">{item.time}</span>
                  {item.firestoreId && (
                    <button
                      className="history-delete-btn"
                      onClick={(e) => handleDelete(e, item.firestoreId)}
                      disabled={deletingId === item.firestoreId}
                      title="Supprimer"
                    >
                      {deletingId === item.firestoreId ? '…' : '✕'}
                    </button>
                  )}
                </div>
              </div>
              <div className="history-text">{item.text}</div>
            </div>
          );
        }

        if (!item.kb) return null;

        return (
          <div className="history-item" key={key} onClick={() => onReload(i)}>
            <div className="history-header">
              <span className="history-type">{item.kb.category.split(' > ')[1] || item.kb.lot}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span className="history-time">{item.time}</span>
                {item.firestoreId && (
                  <button
                    className="history-delete-btn"
                    onClick={(e) => handleDelete(e, item.firestoreId)}
                    disabled={deletingId === item.firestoreId}
                    title="Supprimer"
                  >
                    {deletingId === item.firestoreId ? '…' : '✕'}
                  </button>
                )}
              </div>
            </div>
            <div className="history-text">{item.text}</div>
            <span className={`history-badge ${CRIT_CLASSES[item.kb.criticality]}`}
              style={{ fontFamily: 'var(--mono)', fontSize: '9px' }}>
              {CRIT_ICONS[item.kb.criticality]} {CRIT_LABELS[item.kb.criticality]}
            </span>
            {item.resolved && (
              <span style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--green)', marginLeft: '6px' }}>✓ LEVÉE</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
