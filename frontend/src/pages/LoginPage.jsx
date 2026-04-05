import { useState } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    try {
      setError('');
      const payload = isRegister ? { email, password, name } : { email, password };
      const result = isRegister ? await api.register(payload) : await api.login(payload);
      login(result);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 360 }}>
      <h2>{isRegister ? 'Create account' : 'Login'}</h2>
      {isRegister ? (
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
      ) : null}
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" required />
      <input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        type="password"
        required
      />
      <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
      <button type="button" onClick={() => setIsRegister((x) => !x)}>
        {isRegister ? 'Already have account?' : 'Need an account?'}
      </button>
      {error ? <p style={{ color: 'crimson' }}>{error}</p> : null}
    </form>
  );
}
