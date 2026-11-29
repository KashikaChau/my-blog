import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login, logout, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const from = useLocation().state?.from || '/posts';
  const [form, setForm] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});

  // If the user is already authenticated, show a message and a logout button
  if (isAuthenticated) {
    return (
      <section>
        <h1>You are logged in</h1>
        <p>Signed in as {user.name} (@{user.username}).</p>
        <button onClick={logout}>Log out</button>
      </section>
    );
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.username.trim()) newErrors.username = 'Please enter your username.';
    if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }
    if (!newErrors.username && !newErrors.password) {
      if (!login(form.username.trim(), form.password)) {
        newErrors.form = 'Wrong username or password. Please try again.';
      }
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      navigate(from, { replace: true });
    }
  };

  return (
    <section>
      <h1>Login</h1>
      <p className="date">Demo account: username is "demo", password is "password123"</p>
      <form onSubmit={handleSubmit} className="form" noValidate>
        <label>
          Username
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            autoComplete="username"
          />
        </label>
        {errors.username && <p className="error" role="alert">{errors.username}</p>}

        <label>
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
          />
        </label>
        {errors.password && <p className="error" role="alert">{errors.password}</p>}
        {errors.form && <p className="error" role="alert">{errors.form}</p>}

        <button type="submit">Log in</button>
      </form>
    </section>
  );
}
