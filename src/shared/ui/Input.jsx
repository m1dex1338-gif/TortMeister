import { useId } from 'react';
import './Input.css';

export function Input({ label, icon, disabled, ...props }) {
  const id = useId();
  return (
    <div className="input">
      <label htmlFor={id}>{label}</label>
      <div className={`input__box ${disabled ? 'input__box--disabled' : ''}`}>
        <input id={id} disabled={disabled} {...props} />
        {icon}
      </div>
    </div>
  );
}
