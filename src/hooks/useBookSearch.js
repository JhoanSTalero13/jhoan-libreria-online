import { useState, useEffect } from 'react';
import mockBooks from '../data/mockBooks';

function useBookSearch(searchTerm) {
  const [filteredBooks, setFilteredBooks] = useState(mockBooks);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredBooks(mockBooks);
    } else {
      const lowerTerm = searchTerm.toLowerCase();
      const results = mockBooks.filter(
        book =>
          book.titulo.toLowerCase().includes(lowerTerm) ||
          book.autor.toLowerCase().includes(lowerTerm) ||
          book.genero.toLowerCase().includes(lowerTerm)
      );
      setFilteredBooks(results);
    }
  }, [searchTerm]);

  return filteredBooks;
}

export default useBookSearch;