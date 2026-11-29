import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext';
import CommentForm from './CommentForm';
import Loading from './Loading';

const API = 'https://jsonplaceholder.typicode.com';

export default function Comments({ postId }) {
  const { user, isAuthenticated } = useAuth();
  const { pathname } = useLocation();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    fetch(`${API}/posts/${postId}/comments`)
      .then((response) => {
        if (!response.ok) throw new Error('Could not load comments.');
        return response.json();
      })
      .then((data) => setComments(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [postId]);

    const addComment = async ({ name, text }) => {
    const response = await fetch(`${API}/posts/${postId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ postId: Number(postId), name, body: text }),
    });
    if (!response.ok) {
      throw new Error('Could not post your comment. Please try again.');
    }
    const savedComment = await response.json();
    setComments((prev) => [...prev, savedComment]);
  };

  return (
    <section>
      <h2>Comments</h2>

      {loading && <Loading label="Loading comments..." />}
      {error && <p className="error" role="alert">{error}</p>}

      {!loading && !error && comments.length === 0 && (
        <p>No comments yet. Be the first to comment!</p>
      )}

      <ul className="comment-list">
        {comments.map((comment, index) => (
          <li key={`${comment.id}-${index}`} className="comment">
            <strong>{comment.name}</strong>
            <p>{comment.body}</p>
          </li>
        ))}
      </ul>

      {/* Only logged-in users can comment */}
      {isAuthenticated ? (
        <CommentForm name={user.name} onSubmit={addComment} />
      ) : (
        <p className="notice">
          Please <Link to="/login" state={{ from: pathname }}>log in</Link> to
          leave a comment.
        </p>
      )}
    </section>
  );
}