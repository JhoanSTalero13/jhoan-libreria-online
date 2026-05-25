import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import mockBooks from '../data/mockBooks';

function PurchaseForm() {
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
      // Creamos un "item" con la estructura { libro, cantidad }
      const item = { libro, cantidad };
      const total = libro.precio * cantidad;
      // Pasamos los datos a la página de pago (como compra directa)
      navigate('/pago', { state: { compraDirecta: true, item, total } });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="purchase-form">
      <div className="form-group">
        <label htmlFor="book-select">Libro</label>
        <select
          id="book-select"
          className="styled-select"
          value={selectedBookId}
          onChange={e => setSelectedBookId(e.target.value)}
          required
        >
          <option value="">-- Selecciona un libro --</option>
          {mockBooks.map(book => (
            <option key={book.id} value={book.id}>{book.titulo}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="quantity-select">Cantidad</label>
        <select
          id="quantity-select"
          className="styled-select"
          value={cantidad}
          onChange={e => setCantidad(parseInt(e.target.value))}
          required
        >
          {Array.from({ length: 50 }, (_, i) => i + 1).map(num => (
            <option key={num} value={num}>{num}</option>
          ))}
        </select>
      </div>

      <button type="submit" className="btn-comprar">
        Ir al pago
      </button>
    </form>
  );
}

export default PurchaseForm;