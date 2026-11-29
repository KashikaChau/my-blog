// Navbar.jsx
import { NavLink, useNavigate } from 'react-router';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/posts" end>Blog Posts</NavLink>
      <NavLink to="/posts/1">Featured Post</NavLink>
      <NavLink to="/contact">Contact</NavLink>

      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === 'light' ? 'Dark mode' : 'Light mode'}
      </button>

      {isAuthenticated ? (
        <>
          <span className="greeting">Hi, {user.name}</span>
          <button className="ghost" onClick={handleLogout}>Log out</button>
        </>
      ) : (
        <NavLink to="/login">Log in</NavLink>
      )}
    </nav>
  );
}
