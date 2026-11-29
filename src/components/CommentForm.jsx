import { useState } from 'react';

// Only rendered for logged-in users, so the name comes from the login
export default function CommentForm({ name, onSubmit }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!text.trim()) {
      setError('Please write a comment first.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await onSubmit({ name, text: text.trim() });
      setText('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h3>Leave a comment</h3>
      <p className="date">Commenting as {name}</p>
      <label>
        Comment
        <textarea
          rows="4"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" disabled={submitting}>
        {submitting ? 'Posting...' : 'Post comment'}
      </button>
    </form>
  );
}
