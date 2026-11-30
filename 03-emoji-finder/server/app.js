import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
const emojis = [
  { code: '100', emoji: '💯', name: '100', keywords: ['hundred', 'points', 'symbol', 'wow', 'win', 'perfect', 'parties'] },
  { code: '1234', emoji: '🔢', name: '1234', keywords: ['input', 'symbol', 'numbers'] },
  { code: 'smile', emoji: '😀', name: 'Grinning face', keywords: ['face', 'smile', 'happy'] },
  { code: 'heart', emoji: '❤️', name: 'Red heart', keywords: ['love', 'heart', 'like'] },
  { code: 'fire', emoji: '🔥', name: 'Fire', keywords: ['hot', 'flame', 'fire'] },
  { code: 'star', emoji: '⭐', name: 'Star', keywords: ['star', 'favorite', 'night'] },
  { code: 'rocket', emoji: '🚀', name: 'Rocket', keywords: ['space', 'launch', 'fast'] },
  { code: 'coffee', emoji: '☕', name: 'Hot beverage', keywords: ['coffee', 'drink', 'cafe'] },
];

app.get('/api/emojis', (req, res) => {
  const term = String(req.query.search ?? '').toLowerCase();
  res.json(emojis.filter((item) => `${item.name} ${item.keywords.join(' ')}`.toLowerCase().includes(term)));
});
app.listen(4001, () => console.log('Emoji API: http://localhost:4001'));
