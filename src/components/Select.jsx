import React from 'react';

export default function Select({ label, value, onChange, options }) {
  return (
    <div className="form__group">
      <label>{label}</label>
      <select value={value} onChange={onChange}>
        <option value="">선택</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}