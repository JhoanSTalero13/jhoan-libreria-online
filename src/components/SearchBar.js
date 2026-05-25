import { useState } from 'react';

function SearchBar({ onSearch }) {
  const [termino, setTermino] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(termino);
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        placeholder="Buscar por título, autor o género..."
        value={termino}
        onChange={(e) => setTermino(e.target.value)}
      />
      <button type="submit" className="search-btn">
        🔍 Buscar
      </button>
    </form>
  );
}

export default SearchBar;