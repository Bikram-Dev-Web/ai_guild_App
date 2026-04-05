import { useState } from 'react';
import { api } from '../api/client';
import { Filters } from '../components/Filters';
import { NewsCard } from '../components/NewsCard';

export function HomePage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState('');

  async function loadNews(e) {
    e?.preventDefault();
    try {
      setError('');
      const result = await api.getNews({ query, category });
      setArticles(result.articles || []);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSummarize(article) {
    return api.summarize(article);
  }

  async function handleSave(article) {
    try {
      await api.saveArticle(article);
      alert('Article saved');
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <section>
      <h2>Top Headlines</h2>
      <Filters
        query={query}
        category={category}
        setQuery={setQuery}
        setCategory={setCategory}
        onSearch={loadNews}
      />
      <button onClick={loadNews} style={{ marginBottom: 16 }}>
        Refresh Headlines
      </button>
      {error ? <p style={{ color: 'crimson' }}>{error}</p> : null}
      <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))' }}>
        {articles.map((article) => (
          <NewsCard
            key={article.url}
            article={article}
            onSummarize={handleSummarize}
            onSave={handleSave}
          />
        ))}
      </div>
    </section>
  );
}
