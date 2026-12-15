import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import ContactForm from '../components/ContactForm';
import { contactUpdated, selectContactById } from '../features/contacts/contactsSlice';
import { contactToFormValues, formValuesToContact } from '../utils/contactForm';
import NotFoundPage from './NotFoundPage';

export default function EditContactPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const contact = useSelector((state) => selectContactById(state, id));

  if (!contact) return <NotFoundPage message={`Contact not found: no contact with id "${id}".`} />;

  function handleSubmit(values) {
    dispatch(contactUpdated({ id: contact.id, changes: formValuesToContact(values) }));
    navigate(`/contacts/${contact.id}`);
  }

  return (
    <section className="narrow">
      <h1>Edit contact</h1>
      <ContactForm
        key={contact.id}
        initialValues={contactToFormValues(contact)}
        submitLabel="Save changes"
        onSubmit={handleSubmit}
      />
    </section>
  );
}
