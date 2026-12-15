import { useEffect } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { clearError, login, selectAuthError, selectAuthStatus, selectUser } from '../features/auth/authSlice';
import { useForm } from '../hooks/useForm';
import Field from '../components/Field';

function validateLogin(values) {
  const errors = {};
  if (!values.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email address';
  if (!values.password) errors.password = 'Password is required';
  return errors;
}

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector(selectUser);
  const status = useSelector(selectAuthStatus);
  const error = useSelector(selectAuthError);
  const from = location.state?.from?.pathname ?? '/contacts';
  const form = useForm({ email: '', password: '' }, validateLogin);

  useEffect(() => () => { dispatch(clearError()); }, [dispatch]);

  if (user) return <Navigate to={from} replace />;

  async function handleValid(values) {
    try {
      await dispatch(login({ email: values.email.trim(), password: values.password })).unwrap();
      navigate(from, { replace: true });
    } catch {
      return undefined;
    }
  }

  const { values, getError, handleChange, handleBlur } = form;

  return (
    <section className="narrow">
      <h1>Login</h1>
      {location.state?.from ? <p className="notice">Please log in to open <code>{location.state.from.pathname}</code>.</p> : null}
      <p className="muted">Demo account: student@lab.com / Lab14@pass</p>
      <form className="form" onSubmit={form.handleSubmit(handleValid)} noValidate>
        <Field label="Email" error={getError('email')}>
          {(props) => <input {...props} name="email" type="email" value={values.email} autoComplete="email" onChange={handleChange} onBlur={handleBlur} />}
        </Field>
        <Field label="Password" error={getError('password')}>
          {(props) => <input {...props} name="password" type="password" value={values.password} autoComplete="current-password" onChange={handleChange} onBlur={handleBlur} />}
        </Field>
        {error ? <p className="error" role="alert">{error}</p> : null}
        <button type="submit" className="btn primary" disabled={status === 'loading'}>
          {status === 'loading' ? 'Signing in...' : 'Login'}
        </button>
      </form>
    </section>
  );
}
