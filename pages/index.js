import { useState, useEffect } from 'react';

export default function Home() {
  const [memes, setMemes] = useState([]);
  const [savedMemes, setSavedMemes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  // Fetch saved memes on page load
  useEffect(() => {
    fetchSavedMemes();
  }, []);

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

  async function fetchSavedMemes() {
    try {
      const res = await fetch('/api/saved-memes');
      const data = await res.json();
      if (res.ok) {
        setSavedMemes(data.savedMemes);
      }
    } catch (err) {
      console.error('Failed to fetch saved memes');
    }
  }

  async function saveMeme(meme) {
    try {
      const res = await fetch('/api/saved-memes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(meme),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Meme saved!');
        fetchSavedMemes(); // refresh saved list
        setTimeout(() => setMessage(null), 2000);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to save meme');
    }
  }

  async function deleteMeme(id) {
    try {
      const res = await fetch('/api/saved-memes', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Meme deleted!');
        fetchSavedMemes(); // refresh saved list
        setTimeout(() => setMessage(null), 2000);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to delete meme');
    }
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
      {message && <p style={{ color: 'green', marginTop: '16px' }}>{message}</p>}

      {/* Fetched Memes Grid */}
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
            <button
              onClick={() => saveMeme(meme)}
              style={{
                marginTop: '10px',
                padding: '8px 16px',
                fontSize: '13px',
                background: '#10b981',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Save Meme
            </button>
          </div>
        ))}
      </div>

      {/* Saved Memes Section */}
      <hr style={{ margin: '50px 0 30px', border: 'none', borderTop: '2px solid #eee' }} />

      <h2 style={{ fontSize: '22px', marginBottom: '8px' }}>Saved Memes ({savedMemes.length})</h2>
      <p style={{ color: '#666', marginBottom: '20px' }}>Your saved collection (stored in-memory on the server).</p>

      {savedMemes.length === 0 && (
        <p style={{ color: '#aaa', fontStyle: 'italic' }}>No saved memes yet. Fetch some memes and click "Save Meme" to add them here.</p>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {savedMemes.map((meme) => (
          <div key={meme.id} style={{ background: '#f0fdf4', borderRadius: '10px', padding: '16px', textAlign: 'center', border: '1px solid #bbf7d0' }}>
            <img
              src={meme.url}
              alt={meme.title}
              style={{ width: '100%', maxHeight: '300px', objectFit: 'contain', borderRadius: '6px' }}
            />
            <p style={{ fontWeight: 'bold', marginTop: '10px', fontSize: '14px' }}>{meme.title}</p>
            <p style={{ fontSize: '12px', color: '#888' }}>r/{meme.subreddit} • u/{meme.author}</p>
            <button
              onClick={() => deleteMeme(meme.id)}
              style={{
                marginTop: '10px',
                padding: '8px 16px',
                fontSize: '13px',
                background: '#ef4444',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
