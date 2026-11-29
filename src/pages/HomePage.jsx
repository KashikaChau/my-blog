import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { isAuthenticated, user } = useAuth();

  return (
    <section className="hero">
      <h1>
        {isAuthenticated ? `Welcome back, ${user.name}!` : 'Welcome to the Blog'}
      </h1>
      <p className="lead">
        A simple place to read short posts and join the conversation in the
        comments. Pick a post, read it, and tell us what you think.
      </p>

      <div className="actions">
        <Link to="/posts" className="btn">Explore Blog</Link>
        {!isAuthenticated && (
          <Link to="/login" className="btn btn-outline">Login</Link>
        )}
      </div>

      <ul className="points">
        <li><strong>Read</strong> posts from writers across the site.</li>
        <li><strong>Comment</strong> once you are logged in.</li>
        <li><strong>Switch</strong> to dark mode any time.</li>
      </ul>
    </section>
  );
}
