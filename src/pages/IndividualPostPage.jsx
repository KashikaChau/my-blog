import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import Comments from '../components/Comments';
import Loading from '../components/Loading';

const API = 'https://jsonplaceholder.typicode.com';

export default function IndividualPostPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadPost() {
      setLoading(true);
      setError('');
      try {
        const postResponse = await fetch(`${API}/posts/${postId}`);
        if (!postResponse.ok) throw new Error('Post not found.');
        const postData = await postResponse.json();

        const userResponse = await fetch(`${API}/users/${postData.userId}`);
        if (!userResponse.ok) throw new Error('Could not load the author.');
        const userData = await userResponse.json();

        setPost(postData);
        setUser(userData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadPost();
  }, [postId]);

  if (loading) return <Loading label="Loading post..." />;

  if (error) {
    return (
      <section>
        <h1>Something went wrong</h1>
        <p className="error" role="alert">{error}</p>
        <Link to="/posts">Back to all posts</Link>
      </section>
    );
  }

  return (
    <article>
      <Link to="/posts">&larr; All posts</Link>
      <h1>{post.title}</h1>
      <p className="date">
        By {user.name} &middot; {user.email}
      </p>

      {post.body.split('\n').map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}

      <Comments postId={postId} />
    </article>
  );
}