import './Button.css';

export function Button({ variant = 'primary', className = '', type = 'button', href, ...props }) {
  const classes = `button button--${variant} ${className}`;
  if (href) return <a className={classes} href={href} {...props} />;
  return <button type={type} className={classes} {...props} />;
}

export function CopyButton({ text, successMessage, onStatus, children }) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      onStatus(successMessage);
    } catch {
      onStatus('Виділіть текст і скопіюйте його вручну.');
    }
  }

  return <Button disabled={!text} onClick={copy}>{children}</Button>;
}
