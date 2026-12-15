export const CITIES = ['Islamabad', 'Rawalpindi', 'Lahore', 'Karachi', 'Faisalabad', 'Peshawar', 'Quetta', 'Multan'];
export const GROUPS = ['Family', 'Friends', 'Work'];

export const emptyContact = {
  name: '',
  email: '',
  phone: '',
  city: '',
  group: '',
  favorite: false,
  notes: '',
};

export function validateContact(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();

  if (!name) errors.name = 'Name is required';
  else if (name.length < 2 || name.length > 50) errors.name = 'Name must be 2-50 characters';

  if (!email) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address';

  if (!phone) errors.phone = 'Phone is required';
  else if (!/^03\d{2}-\d{7}$/.test(phone)) errors.phone = 'Use the format 03XX-XXXXXXX';

  if (!values.city) errors.city = 'Please choose a city';
  if (!values.group) errors.group = 'Please choose a group';
  if (values.notes.length > 200) errors.notes = 'Notes must be at most 200 characters';

  return errors;
}

export function formValuesToContact(values) {
  return {
    name: values.name.trim(),
    email: values.email.trim().toLowerCase(),
    phone: values.phone.trim(),
    city: values.city,
    group: values.group,
    favorite: Boolean(values.favorite),
    notes: values.notes.trim(),
  };
}

export function contactToFormValues(contact) {
  return {
    name: contact.name,
    email: contact.email,
    phone: contact.phone,
    city: contact.city,
    group: contact.group,
    favorite: contact.favorite,
    notes: contact.notes ?? '',
  };
}
