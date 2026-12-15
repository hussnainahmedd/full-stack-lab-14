import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { contactRemoved, favoriteToggled, selectContactById } from '../features/contacts/contactsSlice';
import NotFoundPage from './NotFoundPage';

export default function ContactDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const contact = useSelector((state) => selectContactById(state, id));

  if (!contact) return <NotFoundPage message={`Contact not found: no contact with id "${id}".`} />;

  function handleDelete() {
    if (window.confirm(`Delete ${contact.name}?`)) {
      dispatch(contactRemoved(contact.id));
      navigate('/contacts');
    }
  }

  return (
    <article className="details-card">
      <p><Link to="/contacts">← Back to contacts</Link></p>
      <div className="details-head">
        <h1>{contact.name}</h1>
        <button type="button" className="btn" onClick={() => dispatch(favoriteToggled(contact.id))}>
          {contact.favorite ? '★ Favourite' : '☆ Add to favourites'}
        </button>
      </div>
      <dl className="details">
        <dt>Email</dt><dd>{contact.email}</dd>
        <dt>Phone</dt><dd>{contact.phone}</dd>
        <dt>City</dt><dd>{contact.city}</dd>
        <dt>Group</dt><dd>{contact.group}</dd>
        <dt>Favourite</dt><dd>{contact.favorite ? 'Yes' : 'No'}</dd>
        <dt>Notes</dt><dd>{contact.notes || '—'}</dd>
      </dl>
      <div className="actions">
        <Link className="btn primary" to={`/contacts/${contact.id}/edit`}>Edit contact</Link>
        <button type="button" className="btn danger" onClick={handleDelete}>Delete</button>
      </div>
    </article>
  );
}
