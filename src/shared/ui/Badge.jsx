import './Badge.css';

export function Badge({ tone = 'success', children }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}
