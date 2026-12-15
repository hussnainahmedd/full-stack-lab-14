import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ContactForm from '../components/ContactForm';
import { contactAdded } from '../features/contacts/contactsSlice';
import { emptyContact, formValuesToContact } from '../utils/contactForm';

export default function AddContactPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(values) {
    const action = dispatch(contactAdded(formValuesToContact(values)));
    navigate(`/contacts/${action.payload.id}`);
  }

  return (
    <section className="narrow">
      <h1>Add contact</h1>
      <ContactForm initialValues={emptyContact} submitLabel="Add contact" onSubmit={handleSubmit} />
    </section>
  );
}
