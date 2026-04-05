import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { HomePage } from './pages/HomePage';
import { LibraryPage } from './pages/LibraryPage';
import { LoginPage } from './pages/LoginPage';

function AppInner() {
  const { user, logout } = useAuth();
  const [tab, setTab] = useState('home');

  if (!user) {
    return <LoginPage />;
  }

  return (
    <main style={{ maxWidth: 1024, margin: '0 auto', padding: 16 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h1>NovaNews</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => setTab('home')}>Home</button>
          <button onClick={() => setTab('library')}>My Library</button>
          <button onClick={logout}>Logout</button>
        </div>
      </header>
      {tab === 'home' ? <HomePage /> : <LibraryPage />}
    </main>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}
