import './Input.css';

export function Input({ label, icon, ...props }) {
  return (
    <label className="input">
      {label}
      <span className="input__box">
        <input {...props} />
        {icon}
      </span>
    </label>
  );
}
