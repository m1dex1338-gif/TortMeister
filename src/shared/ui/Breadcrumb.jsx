import './Breadcrumb.css';

export function Breadcrumb({ href, parent, current }) {
  return (
    <nav className="breadcrumb" aria-label="Шлях до сторінки">
      <a href={href}>{parent}</a> / <span aria-current="page">{current}</span>
    </nav>
  );
}
