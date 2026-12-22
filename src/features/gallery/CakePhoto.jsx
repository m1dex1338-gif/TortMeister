import { useState } from 'react';
import { IconCake } from '../../shared/icons/icons';
import { Skeleton } from '../../shared/ui/Skeleton';
import './gallery.css';

export function CakePhoto({ cake, className = '' }) {
  const [status, setStatus] = useState('loading');

  return (
    <div className={`cake-photo ${className}`}>
      {status === 'loading' && <Skeleton className="cake-photo__skeleton" />}
      {status === 'error' ? (
        <span className="cake-photo__fallback"><IconCake /> Фото недоступне</span>
      ) : (
        <img
          src={cake.image}
          alt={cake.name}
          className="cake-photo__image"
          data-loaded={status === 'ready'}
          loading="lazy"
          decoding="async"
          onLoad={() => setStatus('ready')}
          onError={() => setStatus('error')}
        />
      )}
    </div>
  );
}
