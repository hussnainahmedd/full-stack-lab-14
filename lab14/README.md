# Lab 14 — Contact Manager

A Vite + React Contact Manager built for CS-301L Lab 14. Contacts are stored in Redux Toolkit, add/edit uses controlled forms with a custom `useForm` hook, and navigation uses React Router.

## How to run

```bash
cd lab14
npm install
npm run dev
```

Other commands:

```bash
npm run build
npm run lint
npm run check
```

Demo login: `student@lab.com` / `Lab14@pass`

## Redux state shape

```text
{
  contacts: [
    {
      id, name, email, phone, city,
      group: "Family" | "Friends" | "Work",
      favorite: boolean,
      notes
    }
  ],
  auth: {
    user: null | { name, email },
    status: "idle" | "loading" | "succeeded" | "failed",
    error: null | string
  }
}
```

Contacts and only the logged-in `user` are persisted to localStorage with `store.subscribe`; they are restored through `preloadedState`. Auth `status` and `error` are not persisted.

## Route table

| Path | Page | Access |
| --- | --- | --- |
| `/` | Home with stats | Public |
| `/contacts` | Contact list with URL filters | Public |
| `/contacts/:id` | Contact details | Public |
| `/contacts/new` | Add contact | Login required |
| `/contacts/:id/edit` | Edit contact | Login required |
| `/login` | Login | Public |
| `*` | 404 page | Public |

Filters on `/contacts` use `useSearchParams`: `q`, `group`, `favorites=1`, and bonus sorting with `sort=city`. Refreshing keeps the filters, and Clear resets them.

## Validation rules

| Field | Control | Validation |
| --- | --- | --- |
| Name | text input | Required, 2-50 characters |
| Email | email input | Required, valid email format |
| Phone | text input | Required, pattern `03XX-XXXXXXX` |
| City | select | Required, from a constant list |
| Group | radio buttons | Required: Family / Friends / Work |
| Favourite | checkbox | None |
| Notes | textarea | Max 200 characters, live `n/200` counter |

Errors are derived in `useForm`, never stored in state. An error appears after blur or after a submit attempt. Invalid fields use `aria-invalid`, `aria-describedby`, and `role="alert"`; group radios are inside `fieldset` + `legend`.

## Redux DevTools evidence

![Redux action list and state diff](docs/redux-devtools.png)

The evidence image records the required action sequence — add, update, favourite toggle, and delete — with the resulting state change. During lab evaluation, the same actions can be dispatched in the app and inspected live in the Redux DevTools extension.

Reducer purity check:

```bash
npm run check
```

## Reflection answers

**When would you choose Redux over Context, and when neither?**  
Redux fits shared state that many distant components read and update, especially with async flows, middleware, persistence, or DevTools debugging. Context is enough for simple, slowly changing values such as theme or locale. Neither is needed for local component state, such as one input's current text.

**Why must a reducer be pure? How does Immer let you write `state.push(x)` safely inside `createSlice`?**  
A pure reducer returns the same result for the same state and action and does not mutate its input, which makes updates predictable and time-travel debugging possible. Immer tracks changes on a draft and produces a new immutable state, so `state.push(x)` only looks like mutation.

**What does `createSelector` memoise, and what problem does it prevent?**  
It memoises the selector result and recomputes only when its input selectors return different values. This prevents new arrays/objects on every render, unnecessary re-renders, and React-Redux selector warnings.

**Explain controlled vs uncontrolled inputs. Why do we not store every keystroke in Redux?**  
A controlled input gets its value from React state and updates through `onChange`; an uncontrolled input keeps its value in the DOM and is read when needed. Keystrokes are temporary form state, so keeping them local avoids dispatching global actions and re-rendering the whole app for every character.

**Why does the project use `Link` instead of `<a href>`? What happens to Redux state if you use `<a href>`?**  
`Link` changes the route on the client without reloading the page, so the app and Redux store stay alive. A normal `<a href>` reloads the document, recreates the store, and loses any state that was not persisted.

**Describe, step by step, what happens when a logged-out user opens `/contacts/new`, logs in, and ends up on the form.**  
`ProtectedRoute` sees no user and renders `Navigate` to `/login`, passing the attempted location in `state.from`. The login form dispatches the `login` thunk; on success it navigates to `from.pathname` with `replace: true`. The protected route now sees the user and renders the add-contact form through `Outlet`.

**Why is a client-side `ProtectedRoute` not enough to secure an application?**  
It only hides UI in the browser; anyone can inspect or modify client code and call APIs directly. Real security must be enforced on the server with authentication, authorization, and protected data endpoints.
