import './Chip.css';

export function Chip({ selected, children, ...props }) {
  if (selected === undefined) return <span className="chip">{children}</span>;

  return (
    <button type="button" className="chip" aria-pressed={selected} {...props}>
      {children}
    </button>
  );
}
