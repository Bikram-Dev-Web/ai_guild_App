const CATEGORIES = ['', 'technology', 'science', 'business', 'health', 'sports'];

export function Filters({ query, category, setQuery, setCategory, onSearch }) {
  return (
    <form onSubmit={onSearch} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search headlines"
        style={{ flex: 1, padding: 8 }}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: 8 }}>
        {CATEGORIES.map((item) => (
          <option key={item || 'all'} value={item}>
            {item || 'all'}
          </option>
        ))}
      </select>
      <button type="submit">Search</button>
    </form>
  );
}
