import { useEffect, useState } from 'react';
import { IconUpload } from '../../shared/icons/icons';
import { Button } from '../../shared/ui/Button';

const imageTypes = ['image/jpeg', 'image/png', 'image/webp'];

export function ReferenceUpload({ file, onChange }) {
  const [error, setError] = useState('');
  const [preview, setPreview] = useState('');

  useEffect(() => {
    if (!file) {
      setPreview('');
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function chooseFile(nextFile) {
    if (!nextFile) return;
    if (!imageTypes.includes(nextFile.type)) {
      setError('Оберіть фото у форматі JPG, PNG або WebP.');
      return;
    }
    setError('');
    onChange(nextFile);
  }

  return (
    <div className="reference">
      <label className="reference__drop">
        <input
          type="file"
          accept={imageTypes.join(',')}
          aria-label="Додати фото-референс"
          onChange={(event) => {
            chooseFile(event.target.files[0]);
            event.target.value = '';
          }}
        />
        {file && preview ? (
          <img
            src={preview}
            alt="Фото-референс"
            onError={() => {
              onChange(null);
              setError('Не вдалося відкрити фото. Виберіть інше зображення.');
            }}
          />
        ) : <IconUpload />}
        <span>{file ? file.name : 'Додайте фото-референс (перетягніть файл або натисніть)'}</span>
      </label>
      {file && <Button variant="secondary" onClick={() => { onChange(null); setError(''); }}>Видалити фото</Button>}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
