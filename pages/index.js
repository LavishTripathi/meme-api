import { useState } from 'react';

export default function Home() {
  const [memes, setMemes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchMemes() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/memes');
      const data = await res.json();
      if (res.ok) {
        setMemes(data.memes);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to fetch memes');
    }
    setLoading(false);
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '40px', maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>Meme Fetcher</h1>
      <p style={{ color: '#666', marginBottom: '24px' }}>Click the button to fetch random memes from the internet.</p>

      <button
        onClick={fetchMemes}
        disabled={loading}
        style={{
          padding: '12px 24px',
          fontSize: '16px',
          background: loading ? '#ccc' : '#0070f3',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: loading ? 'not-allowed' : 'pointer',
        }}
      >
        {loading ? 'Loading...' : 'Fetch Memes'}
      </button>

      {error && <p style={{ color: 'red', marginTop: '16px' }}>{error}</p>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px', marginTop: '30px' }}>
        {memes.map((meme, index) => (
          <div key={index} style={{ background: '#f5f5f5', borderRadius: '10px', padding: '16px', textAlign: 'center' }}>
            <img
              src={meme.url}
              alt={meme.title}
              style={{ width: '100%', maxHeight: '300px', objectFit: 'contain', borderRadius: '6px' }}
            />
            <p style={{ fontWeight: 'bold', marginTop: '10px', fontSize: '14px' }}>{meme.title}</p>
            <p style={{ fontSize: '12px', color: '#888' }}>r/{meme.subreddit} • u/{meme.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
