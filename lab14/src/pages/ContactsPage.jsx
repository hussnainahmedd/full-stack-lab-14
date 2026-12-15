import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectAllContacts } from '../features/contacts/contactsSlice';
import { GROUPS } from '../utils/contactForm';
import ContactCard from '../components/ContactCard';

export default function ContactsPage() {
  const contacts = useSelector(selectAllContacts);
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const group = params.get('group') ?? '';
  const favouritesOnly = params.get('favorites') === '1';
  const sort = params.get('sort') ?? 'name';

  function update(name, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true });
  }

  const visible = useMemo(() => {
    const term = q.trim().toLowerCase();
    return contacts
      .filter((contact) => !term || contact.name.toLowerCase().includes(term) || contact.email.toLowerCase().includes(term))
      .filter((contact) => !group || contact.group === group)
      .filter((contact) => !favouritesOnly || contact.favorite)
      .slice()
      .sort((a, b) => (sort === 'city' ? a.city.localeCompare(b.city) || a.name.localeCompare(b.name) : a.name.localeCompare(b.name)));
  }, [contacts, q, group, favouritesOnly, sort]);

  return (
    <section>
      <h1>Contacts</h1>
      <div className="filters">
        <label>
          Search
          <input type="search" value={q} onChange={(event) => update('q', event.target.value)} placeholder="Name or email" />
        </label>
        <label>
          Group
          <select value={group} onChange={(event) => update('group', event.target.value)}>
            <option value="">All groups</option>
            {GROUPS.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label>
          Sort by
          <select value={sort} onChange={(event) => update('sort', event.target.value === 'name' ? '' : event.target.value)}>
            <option value="name">Name</option>
            <option value="city">City</option>
          </select>
        </label>
        <label className="inline">
          <input type="checkbox" checked={favouritesOnly} onChange={(event) => update('favorites', event.target.checked ? '1' : '')} />
          Favourites only
        </label>
        <button type="button" className="btn small" onClick={() => setParams({})}>Clear</button>
      </div>

      <p className="muted" aria-live="polite">{visible.length} contact(s) found</p>
      {visible.length === 0 ? (
        <p className="empty">No contacts match your filters.</p>
      ) : (
        <div className="grid">
          {visible.map((contact) => <ContactCard key={contact.id} contact={contact} />)}
        </div>
      )}
    </section>
  );
}
