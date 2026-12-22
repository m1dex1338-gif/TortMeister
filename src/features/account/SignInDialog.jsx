import { useRef } from 'react';
import { Button } from '../../shared/ui/Button';
import './SignInDialog.css';

export function SignInDialog() {
  const dialog = useRef(null);

  return (
    <>
      <Button variant="secondary" onClick={() => dialog.current.showModal()}>Увійти</Button>
      <dialog className="sign-in" ref={dialog} aria-labelledby="sign-in-title">
        <div className="sign-in__content">
          <h2 id="sign-in-title">Увійти</h2>
          <p>Вхід у профіль ще недоступний у цій версії. Каталог і галерею можна переглядати без облікового запису.</p>
          <form method="dialog">
            <Button variant="secondary" type="submit">Закрити</Button>
          </form>
        </div>
      </dialog>
    </>
  );
}
