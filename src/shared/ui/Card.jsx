import './Card.css';

export function Card({ className = '', children }) {
  return <article className={`card ${className}`}>{children}</article>;
}
