import './Button.css';

export function Button({ variant = 'primary', className = '', type = 'button', href, ...props }) {
  const classes = `button button--${variant} ${className}`;
  if (href) return <a className={classes} href={href} {...props} />;
  return <button type={type} className={classes} {...props} />;
}
