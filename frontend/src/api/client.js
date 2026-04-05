const API_BASE = 'http://localhost:4000/api';

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(err.message || 'Request failed');
  }

  return response.json();
}

export const api = {
  login: (payload) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  register: (payload) => apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  getNews: ({ query = '', category = '' }) =>
    apiRequest(`/news?query=${encodeURIComponent(query)}&category=${encodeURIComponent(category)}`),
  summarize: (article) => apiRequest('/summaries', { method: 'POST', body: JSON.stringify({ article }) }),
  saveArticle: (article) => apiRequest('/library/articles', { method: 'POST', body: JSON.stringify({ article }) }),
  getLibrary: () => apiRequest('/library/articles')
};
