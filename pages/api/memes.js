// API Route: GET /api/memes
// Fetches memes from a public meme API and returns them as JSON

export default async function handler(req, res) {
  try {
    // Fetch 10 memes from the public Meme API (https://meme-api.com)
    const response = await fetch('https://meme-api.com/gimme/10');
    const data = await response.json();

    // Return the memes to the frontend
    res.status(200).json({
      count: data.count,
      memes: data.memes.map((meme) => ({
        title: meme.title,
        url: meme.url,
        subreddit: meme.subreddit,
        author: meme.author,
      })),
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch memes: ' + error.message });
  }
}
