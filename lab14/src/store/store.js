import { configureStore } from '@reduxjs/toolkit';
import contactsReducer from '../features/contacts/contactsSlice';
import authReducer from '../features/auth/authSlice';
import { loadState, saveState } from './persist';

export function makeStore(preloadedState) {
  return configureStore({
    reducer: { contacts: contactsReducer, auth: authReducer },
    preloadedState,
  });
}

export const store = makeStore(loadState());

store.subscribe(() => saveState(store.getState()));
