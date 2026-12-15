import { Link } from 'react-router-dom';

export default function NotFoundPage({ message = 'The page you are looking for does not exist.' }) {
  return (
    <section className="narrow center">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p className="muted">{message}</p>
      <Link className="btn primary" to="/contacts">Go to contacts</Link>
    </section>
  );
}
