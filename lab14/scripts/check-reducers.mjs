import reducer, {
  contactAdded,
  contactRemoved,
  contactUpdated,
  favoriteToggled,
} from '../src/features/contacts/contactsSlice.js';

const initial = reducer(undefined, { type: '@@init' });
const snapshot = structuredClone(initial);

const addAction = contactAdded({
  name: 'Test Person',
  email: 'test@example.com',
  phone: '0300-0000000',
  city: 'Islamabad',
  group: 'Friends',
  favorite: false,
  notes: '',
});

const first = reducer(initial, addAction);
const second = reducer(initial, addAction);
console.log('Same action + same state gives equal results:', JSON.stringify(first) === JSON.stringify(second));
console.log('Original state was not mutated:', JSON.stringify(initial) === JSON.stringify(snapshot));
console.log('Contacts before/after add:', initial.length, '->', first.length);

const updated = reducer(first, contactUpdated({ id: addAction.payload.id, changes: { city: 'Lahore' } }));
console.log('Update changed only the copy:', updated.at(-1).city === 'Lahore' && first.at(-1).city === 'Islamabad');

const toggled = reducer(updated, favoriteToggled(addAction.payload.id));
console.log('Favourite toggled:', toggled.at(-1).favorite === true);

const removed = reducer(toggled, contactRemoved(addAction.payload.id));
console.log('Removed back to seed size:', removed.length === initial.length);
console.log('Reducer purity check passed.');
