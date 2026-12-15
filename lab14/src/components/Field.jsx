import { useId } from 'react';

export default function Field({ label, error, hint, children }) {
  const id = useId();
  const errorId = `${id}-error`;
  const control = children({
    id,
    'aria-invalid': error ? 'true' : 'false',
    'aria-describedby': error ? errorId : undefined,
  });

  return (
    <div className={error ? 'field has-error' : 'field'}>
      <label htmlFor={id}>{label}</label>
      {control}
      {hint ? <small className="hint">{hint}</small> : null}
      {error ? <p id={errorId} className="error" role="alert">{error}</p> : null}
    </div>
  );
}
