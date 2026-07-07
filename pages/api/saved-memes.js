// In-memory database - an array that stores saved memes
// NOTE: This resets when the server restarts (that's expected for in-memory)
let savedMemes = [];
let nextId = 1;

export default function handler(req, res) {
  const { method } = req;

  switch (method) {
    // GET /api/saved-memes — return all saved memes
    case 'GET':
      res.status(200).json({ savedMemes });
      break;

    // POST /api/saved-memes — save a new meme
    case 'POST': {
      const { title, url, subreddit, author } = req.body;

      if (!title || !url) {
        return res.status(400).json({ error: 'Title and URL are required' });
      }

      const newMeme = {
        id: nextId++,
        title,
        url,
        subreddit: subreddit || 'unknown',
        author: author || 'unknown',
        savedAt: new Date().toISOString(),
      };

      savedMemes.push(newMeme);
      res.status(201).json({ message: 'Meme saved!', meme: newMeme });
      break;
    }

    // DELETE /api/saved-memes — delete a saved meme by id
    case 'DELETE': {
      const { id } = req.body;

      if (!id) {
        return res.status(400).json({ error: 'ID is required' });
      }

      const index = savedMemes.findIndex((meme) => meme.id === id);

      if (index === -1) {
        return res.status(404).json({ error: 'Meme not found' });
      }

      savedMemes.splice(index, 1);
      res.status(200).json({ message: 'Meme deleted!' });
      break;
    }

    default:
      res.setHeader('Allow', ['GET', 'POST', 'DELETE']);
      res.status(405).json({ error: `Method ${method} not allowed` });
  }
}
