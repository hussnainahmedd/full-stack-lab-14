import { useForm } from '../hooks/useForm';
import { CITIES, GROUPS, validateContact } from '../utils/contactForm';
import Field from './Field';
import RadioGroup from './RadioGroup';

export default function ContactForm({ initialValues, submitLabel, onSubmit }) {
  const form = useForm(initialValues, validateContact);
  const { values, getError, handleChange, handleBlur } = form;
  const bind = { onChange: handleChange, onBlur: handleBlur };

  return (
    <form className="form" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <Field label="Name" error={getError('name')}>
        {(props) => <input {...props} name="name" value={values.name} autoComplete="name" {...bind} />}
      </Field>

      <Field label="Email" error={getError('email')}>
        {(props) => <input {...props} name="email" type="email" value={values.email} autoComplete="email" {...bind} />}
      </Field>

      <Field label="Phone" error={getError('phone')} hint="Format: 03XX-XXXXXXX">
        {(props) => <input {...props} name="phone" value={values.phone} placeholder="0300-1234567" autoComplete="tel" {...bind} />}
      </Field>

      <Field label="City" error={getError('city')}>
        {(props) => (
          <select {...props} name="city" value={values.city} {...bind}>
            <option value="">-- Select city --</option>
            {CITIES.map((city) => <option key={city} value={city}>{city}</option>)}
          </select>
        )}
      </Field>

      <RadioGroup
        legend="Group"
        name="group"
        options={GROUPS}
        value={values.group}
        error={getError('group')}
        onChange={handleChange}
        onBlur={handleBlur}
      />

      <label className="inline checkbox">
        <input type="checkbox" name="favorite" checked={values.favorite} onChange={handleChange} />
        Mark as favourite
      </label>

      <Field label="Notes" error={getError('notes')} hint={`${values.notes.length}/200 characters`}>
        {(props) => <textarea {...props} name="notes" rows="4" value={values.notes} {...bind} />}
      </Field>

      <div className="actions">
        <button type="submit" className="btn primary">{submitLabel}</button>
        <button type="button" className="btn" onClick={() => form.reset()}>Reset</button>
      </div>
    </form>
  );
}
