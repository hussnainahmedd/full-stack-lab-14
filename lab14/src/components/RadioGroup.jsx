export default function RadioGroup({ legend, name, options, value, onChange, onBlur, error }) {
  return (
    <fieldset className={error ? 'field has-error' : 'field'}>
      <legend>{legend}</legend>
      <div className="radio-row">
        {options.map((option) => (
          <label key={option} className="inline">
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={onChange}
              onBlur={onBlur}
              aria-invalid={error ? 'true' : 'false'}
            />
            {option}
          </label>
        ))}
      </div>
      {error ? <p className="error" role="alert">{error}</p> : null}
    </fieldset>
  );
}
