import React from 'react';

const Pagination: React.FC<{ current: number; totalPages: number; onChange: (p: number) => void; }> = ({ current, totalPages, onChange }) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div style={{ marginTop: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
      <button onClick={() => onChange(Math.max(1, current - 1))} disabled={current === 1}>Previous</button>
      {pages.map(p => (
        <button key={p} onClick={() => onChange(p)} style={{ fontWeight: p === current ? 'bold' : 'normal' }}>{p}</button>
      ))}
      <button onClick={() => onChange(Math.min(totalPages, current + 1))} disabled={current === totalPages}>Next</button>
    </div>
  );
};

export default Pagination;
