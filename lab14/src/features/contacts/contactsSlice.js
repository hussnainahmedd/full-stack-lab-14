import { createSelector, createSlice, nanoid } from '@reduxjs/toolkit';
import { seedContacts } from '../../data/seedContacts.js';

const contactsSlice = createSlice({
  name: 'contacts',
  initialState: seedContacts,
  reducers: {
    contactAdded: {
      prepare(contact) {
        return { payload: { ...contact, id: nanoid() } };
      },
      reducer(state, action) {
        state.push(action.payload);
      },
    },
    contactUpdated(state, action) {
      const { id, changes } = action.payload;
      const contact = state.find((item) => item.id === id);
      if (contact) Object.assign(contact, changes);
    },
    contactRemoved(state, action) {
      return state.filter((item) => item.id !== action.payload);
    },
    favoriteToggled(state, action) {
      const contact = state.find((item) => item.id === action.payload);
      if (contact) contact.favorite = !contact.favorite;
    },
  },
});

export const { contactAdded, contactUpdated, contactRemoved, favoriteToggled } = contactsSlice.actions;
export default contactsSlice.reducer;

export const selectAllContacts = (state) => state.contacts;
export const selectContactById = (state, id) => state.contacts.find((item) => item.id === id);

export const selectCities = createSelector([selectAllContacts], (contacts) =>
  [...new Set(contacts.map((item) => item.city))].sort(),
);

export const selectStats = createSelector([selectAllContacts], (contacts) => ({
  total: contacts.length,
  favourites: contacts.filter((item) => item.favorite).length,
  byGroup: {
    Family: contacts.filter((item) => item.group === 'Family').length,
    Friends: contacts.filter((item) => item.group === 'Friends').length,
    Work: contacts.filter((item) => item.group === 'Work').length,
  },
}));

export const selectFavouriteCount = createSelector(
  [selectAllContacts],
  (contacts) => contacts.filter((item) => item.favorite).length,
);
