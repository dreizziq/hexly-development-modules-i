import { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

type Character = { name:string; house:string; role:string; color:string; emoji:string };

const characters: Character[] = [
  { name: 'Harry Potter', house: 'Gryffindor', role: 'The Boy Who Lived', color: '#7c2431', emoji: '⚡' },
  { name: 'Hermione Granger', house: 'Gryffindor', role: 'Brightest witch of her age', color: '#9b6d32', emoji: '📚' },
  { name: 'Ron Weasley', house: 'Gryffindor', role: 'Loyal friend', color: '#b34732', emoji: '♟' },
  { name: 'Luna Lovegood', house: 'Ravenclaw', role: 'Dreamer and seeker', color: '#315b77', emoji: '🌙' },
  { name: 'Draco Malfoy', house: 'Slytherin', role: 'Slytherin student', color: '#335948', emoji: '🐍' },
  { name: 'Cedric Diggory', house: 'Hufflepuff', role: 'Triwizard champion', color: '#92702c', emoji: '🏆' },
];

function App() {
  const [query, setQuery] = useState<string>('');
  const [house, setHouse] = useState<string>('All houses');
  const visible = useMemo(() => characters.filter((c) => (house === 'All houses' || c.house === house) && `${c.name} ${c.role}`.toLowerCase().includes(query.toLowerCase())), [house, query]);
  return <main><header><span className="eyebrow">THE WIZARDING WORLD</span><h1>Characters</h1><p>Meet the witches and wizards of Hogwarts</p><div className="controls"><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search characters"/><select value={house} onChange={(e) => setHouse(e.target.value)}><option>All houses</option>{['Gryffindor','Ravenclaw','Slytherin','Hufflepuff'].map((x) => <option key={x}>{x}</option>)}</select></div></header><section className="grid">{visible.map((c) => <article className="card" key={c.name} style={{'--house':c.color}}><div className="portrait">{c.emoji}</div><span>{c.house}</span><h2>{c.name}</h2><p>{c.role}</p></article>)}</section></main>;
}

createRoot(document.getElementById('root')!).render(<App/>);
