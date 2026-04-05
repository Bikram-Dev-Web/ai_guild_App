import { useState } from 'react';

export function NewsCard({ article, onSummarize, onSave }) {
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSummarize() {
    setLoading(true);
    try {
      const result = await onSummarize(article);
      setSummary(result.summary);
    } finally {
      setLoading(false);
    }
  }

  return (
    <article style={{ border: '1px solid #ddd', borderRadius: 10, padding: 12 }}>
      {article.imageUrl ? (
        <img src={article.imageUrl} alt={article.title} style={{ width: '100%', borderRadius: 8 }} />
      ) : null}
      <h3>{article.title}</h3>
      <p>{article.description}</p>
      <a href={article.url} target="_blank" rel="noreferrer">
        Open article
      </a>
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <button onClick={handleSummarize} disabled={loading}>
          {loading ? 'Summarizing...' : 'Summarize'}
        </button>
        <button onClick={() => onSave(article)}>Save</button>
      </div>
      {summary ? <p style={{ marginTop: 8 }}><strong>AI summary:</strong> {summary}</p> : null}
    </article>
  );
}
