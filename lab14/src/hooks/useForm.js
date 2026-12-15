import { useMemo, useState } from 'react';

export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const errors = useMemo(() => validate(values), [values, validate]);

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    setValues((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((previous) => ({ ...previous, [name]: true }));
  }

  function getError(name) {
    return touched[name] ? errors[name] : undefined;
  }

  function handleSubmit(onValid) {
    return (event) => {
      event.preventDefault();
      setTouched(Object.fromEntries(Object.keys(values).map((key) => [key, true])));
      if (Object.keys(validate(values)).length === 0) onValid(values);
    };
  }

  function reset(nextValues = initialValues) {
    setValues(nextValues);
    setTouched({});
  }

  return { values, errors, touched, getError, handleChange, handleBlur, handleSubmit, reset };
}
