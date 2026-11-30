import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

type EmojiItem = { code: string; emoji: string; name: string; keywords: string[] };

function App() {
  const [query, setQuery] = useState('');
  const [emojis, setEmojis] = useState<EmojiItem[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`http://localhost:4001/api/emojis?search=${encodeURIComponent(query)}`);
        if (!response.ok) throw new Error('Не удалось загрузить эмодзи');
        setEmojis(await response.json());
        setError('');
      } catch {
        setError('Сервер не отвечает. Запустите API командой npm run dev в папке server.');
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [query]);

  return <><header><h1>Emoji Finder</h1><p>Find emoji by keywords</p><input aria-label="Search emoji" placeholder="Search emoji by keyword" value={query} onChange={(e) => setQuery(e.target.value)} /></header><main>{error && <p className="error">{error}</p>}<section className="grid">{emojis.map((item) => <article className="card" key={item.code}><span>{item.emoji}</span><h2>{item.name}</h2><p>{item.keywords.join(', ')}</p></article>)}</section></main></>;
}

createRoot(document.getElementById('root')!).render(<App/>);
