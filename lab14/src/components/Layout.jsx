import { Link, NavLink, Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout, selectUser } from '../features/auth/authSlice';
import { selectFavouriteCount } from '../features/contacts/contactsSlice';

const navClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Layout() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const favouriteCount = useSelector(selectFavouriteCount);

  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand">Contact Manager</Link>
        <nav aria-label="Main">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/contacts" end className={navClass}>Contacts</NavLink>
          <NavLink to="/contacts/new" className={navClass}>Add contact</NavLink>
          <NavLink to="/contacts?favorites=1" className={navClass}>
            Favourites <span className="badge">{favouriteCount}</span>
          </NavLink>
        </nav>
        <div className="user-area">
          {user ? (
            <>
              <span>Hi, {user.name}</span>
              <button type="button" className="btn small" onClick={() => dispatch(logout())}>Logout</button>
            </>
          ) : (
            <NavLink to="/login" className={navClass}>Login</NavLink>
          )}
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
      <footer className="footer">CS-301L Lab 14 · Redux, Forms and React Router</footer>
    </>
  );
}
