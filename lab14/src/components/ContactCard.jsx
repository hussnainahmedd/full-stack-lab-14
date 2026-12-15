import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { favoriteToggled } from '../features/contacts/contactsSlice';

export default function ContactCard({ contact }) {
  const dispatch = useDispatch();
  const initials = contact.name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase();

  return (
    <article className="card">
      <div className="card-head">
        <span className="avatar" aria-hidden="true">{initials}</span>
        <div>
          <h2><Link to={`/contacts/${contact.id}`}>{contact.name}</Link></h2>
          <p>{contact.group} · {contact.city}</p>
        </div>
        <button
          type="button"
          className={contact.favorite ? 'star active' : 'star'}
          aria-label={contact.favorite ? `Remove ${contact.name} from favourites` : `Add ${contact.name} to favourites`}
          onClick={() => dispatch(favoriteToggled(contact.id))}
        >
          {contact.favorite ? '★' : '☆'}
        </button>
      </div>
      <p className="card-line">{contact.email}</p>
      <p className="card-line">{contact.phone}</p>
      <Link className="text-link" to={`/contacts/${contact.id}`}>View details</Link>
    </article>
  );
}
