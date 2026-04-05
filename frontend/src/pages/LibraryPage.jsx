import { useEffect, useState } from 'react';
import { api } from '../api/client';

export function LibraryPage() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getLibrary()
      .then((result) => setItems(result.items || []))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section>
      <h2>My Library</h2>
      {error ? <p style={{ color: 'crimson' }}>{error}</p> : null}
      {items.map((item) => (
        <article key={item.article.id} style={{ padding: 8, borderBottom: '1px solid #eee' }}>
          <a href={item.article.url} target="_blank" rel="noreferrer">
            {item.article.title}
          </a>
          <p>{item.article.description}</p>
        </article>
      ))}
    </section>
  );
}
