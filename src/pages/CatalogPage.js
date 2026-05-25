import { useState } from 'react';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import useBookSearch from '../hooks/useBookSearch';

function CatalogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredBooks = useBookSearch(searchTerm);

  return (
    <div className="container">
      <div className="hero" style={{ padding: '2rem 2rem 1rem' }}>
        <h2 style={{ marginBottom: '0.5rem' }}>Catálogo de Libros</h2>
        <p>Explora nuestra colección y encuentra tu próxima lectura.</p>
        <SearchBar onSearch={setSearchTerm} />
      </div>

      <div className="posts-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map(book => <BookCard key={book.id} book={book} />)
        ) : (
          <p style={{ gridColumn: '1/-1', textAlign: 'center', color: '#718096' }}>
            No se encontraron libros con ese criterio.
          </p>
        )}
      </div>
    </div>
  );
}

export default CatalogPage;