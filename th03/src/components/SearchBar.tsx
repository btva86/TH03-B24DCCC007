import React from 'react';

const SearchBar: React.FC<{ value: string; onChange: (v: string) => void; }> = ({ value, onChange }) => {
  return (
    <input
      placeholder="Tìm theo tên..."
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{ padding: '6px 8px', flex: 1 }}
    />
  );
};

export default SearchBar;
