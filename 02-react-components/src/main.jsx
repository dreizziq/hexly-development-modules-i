import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function Greeting() {
  return <><h1>Привет, мир!</h1><p>Это мой первый React-компонент</p></>;
}

function TaskList() {
  return <ul>{['Позавтракать', 'Проверить почту', 'Сделать зарядку', 'Выпить стакан воды'].map((task) => <li key={task}>{task}</li>)}</ul>;
}

function ActionButton() {
  return <section><button>Нажми меня</button><p>Кнопка пока не нажата</p></section>;
}

function ProfileCard() {
  return <article className="card"><h2>Анна Иванова</h2><h3>Веб-разработчик</h3><p>Люблю писать чистый код и изучать новые технологии</p><ul><li>HTML</li><li>CSS</li><li>React</li></ul></article>;
}

function ImageGallery() {
  return <div className="gallery">{['photo-1500530855697-b586d89ba3ee', 'photo-1470770841072-f978cf4d019e', 'photo-1441974231531-c6227db76b6e'].map((id, i) => <img key={id} src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=360&q=80`} alt={`Пейзаж ${i + 1}`} />)}</div>;
}

function App() {
  return <main><Greeting/><h2>Список дел</h2><TaskList/><ActionButton/><ProfileCard/><h2>Галерея</h2><ImageGallery/></main>;
}

createRoot(document.getElementById('root')).render(<App/>);
