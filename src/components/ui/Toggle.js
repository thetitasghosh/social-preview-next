"use client";

import React from "react";

export default function Toggle({ label, checked, onChange, id, className = "" }) {
  return (
    <div className={className}>
      <label className="custom-checkbox" htmlFor={id}>
        <input 
          type="checkbox" 
          id={id}
          checked={checked} 
          onChange={(e) => onChange(e.target.checked)} 
        />
        <span className="checkmark"></span>
        {label}
      </label>
    </div>
  );
}
