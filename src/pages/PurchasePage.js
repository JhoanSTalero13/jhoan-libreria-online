import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import mockBooks from '../data/mockBooks';

function PurchasePage() {
  const [selectedBookId, setSelectedBookId] = useState('');
  const [cantidad, setCantidad] = useState(1);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const bookIdFromState = location.state?.bookId;
    if (bookIdFromState) {
      setSelectedBookId(bookIdFromState.toString());
    }
  }, [location.state]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const libro = mockBooks.find(b => b.id === parseInt(selectedBookId));
    if (libro) {
      sessionStorage.setItem('compra', JSON.stringify({ libro, cantidad }));
      navigate('/confirmacion');
    }
  };

  return (
    <div className="container">
      <div className="hero" style={{ padding: '2rem 2rem 1.5rem' }}>
        <h2 style={{ marginBottom: '0.5rem' }}>Aquí puede pagar sus libros</h2>
        <p>Selecciona el libro y la cantidad de libros a comprar.</p>

        <form onSubmit={handleSubmit} className="purchase-form">
          <select
            value={selectedBookId}
            onChange={e => setSelectedBookId(e.target.value)}
            required
          >
            <option value="">-- Selecciona un libro --</option>
            {mockBooks.map(book => (
              <option key={book.id} value={book.id}>{book.titulo}</option>
            ))}
          </select>

          <input
            type="number"
            min="1"
            value={cantidad}
            onChange={e => setCantidad(parseInt(e.target.value))}
            required
          />

          <button type="submit" className="read-more">
            Confirmar compra
          </button>
        </form>
      </div>
    </div>
  );
}

export default PurchasePage;