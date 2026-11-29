// pages/BlogPostsPage.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import Loading from '../components/Loading';

export default function BlogPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        if (!response.ok) throw new Error('Could not load posts.');
        return response.json();
      })
      .then((data) => setPosts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading label="Loading posts..." />;
  if (error) return <p className="error" role="alert">{error}</p>;

  return (
    <section>
      <h1>Blog Posts</h1>
      <ul className="post-list">
        {posts.map((post) => (
          <li key={post.id} className="card">
            <h2>
              <Link to={`/posts/${post.id}`}>{post.title}</Link>
            </h2>
            <p>{post.body.slice(0, 100)}...</p>
            <Link to={`/posts/${post.id}`}>Read more &rarr;</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}