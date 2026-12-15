import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCities, selectStats } from '../features/contacts/contactsSlice';

export default function HomePage() {
  const stats = useSelector(selectStats);
  const cities = useSelector(selectCities);

  return (
    <section>
      <p className="eyebrow">Redux · Forms · React Router</p>
      <h1>Contact Manager</h1>
      <p className="lead">Contacts live in Redux, forms are controlled, and filters live in the URL.</p>

      <div className="stats">
        <div className="stat"><strong>{stats.total}</strong><span>Total contacts</span></div>
        <div className="stat"><strong>{stats.favourites}</strong><span>Favourites</span></div>
        <div className="stat"><strong>{stats.byGroup.Family}</strong><span>Family</span></div>
        <div className="stat"><strong>{stats.byGroup.Friends}</strong><span>Friends</span></div>
        <div className="stat"><strong>{stats.byGroup.Work}</strong><span>Work</span></div>
      </div>

      <p className="muted">Cities in your contacts: {cities.join(', ') || 'none yet'}.</p>
      <div className="actions">
        <Link className="btn primary" to="/contacts">Browse contacts</Link>
        <Link className="btn" to="/contacts/new">Add contact</Link>
      </div>
    </section>
  );
}
