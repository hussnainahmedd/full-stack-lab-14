export default function RadioGroup({ legend, name, options, value, onChange, onBlur, error }) {
  return (
    <fieldset className={`field${error ? ' has-error' : ''}`}>
      <legend>{legend}</legend>
      <div className="radio-row">
        {options.map((opt) => (
          <label key={opt} className="inline">
            <input type="radio" name={name} value={opt} checked={value === opt}
              onChange={onChange} onBlur={onBlur} />
            {opt}
          </label>
        ))}
      </div>
      {error ? <p className="error" role="alert">{error}</p> : null}
    </fieldset>
  );
}
