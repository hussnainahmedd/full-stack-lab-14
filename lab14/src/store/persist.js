const STORAGE_KEY = 'lab14-contacts-state';

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved.contacts)) return undefined;
    return {
      contacts: saved.contacts,
      auth: { user: saved.user ?? null, status: 'idle', error: null },
    };
  } catch {
    return undefined;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ contacts: state.contacts, user: state.auth.user }),
    );
  } catch {
    return undefined;
  }
}
