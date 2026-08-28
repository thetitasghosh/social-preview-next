"use client";

import React from "react";

export default function NumberInput({ label, value, onChange, min = 0 }) {
  return (
    <div className="input-field">
      {label && <label>{label}</label>}
      <input 
        type="number" 
        value={value} 
        min={min}
        onChange={(e) => onChange(Number(e.target.value))} 
      />
    </div>
  );
}
