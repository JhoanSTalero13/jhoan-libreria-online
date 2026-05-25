import { useParams, Link } from 'react-router-dom';
import mockBooks from '../data/mockBooks';
import { useCart } from '../context/CartContext';   // importamos el hook del carrito

function BookDetailPage() {
  const { id } = useParams();
  const book = mockBooks.find(b => b.id === parseInt(id));
  const { addItem } = useCart();   // función para agregar al carrito

  if (!book) {
    return (
      <div className="container">
        <div className="hero">
          <p>Libro no encontrado</p>
          <Link to="/catalogo" className="read-more">Volver al catálogo</Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(book);   // agrega el libro al carrito (con cantidad 1 inicialmente)
  };

  return (
    <div className="container">
      <div
        className="hero"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '2rem',
          alignItems: 'center',
        }}
      >
        <img
          src={book.portada}
          alt={book.titulo}
          style={{
            maxWidth: '250px',
            borderRadius: '12px',
            boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
          }}
        />
        <div style={{ flex: 1 }}>
          <h2>{book.titulo}</h2>
          <p className="post-date">
            {book.autor} &middot; {book.genero}
          </p>
          <p style={{ color: '#555', margin: '1rem 0' }}>{book.sinopsis}</p>
          <p className="post-price">${book.precio.toFixed(2)}</p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            {/* Botón principal: Agregar al carrito */}
            <button onClick={handleAddToCart} className="btn-cart">
              🛒 Agregar al carrito
            </button>

            {/* Enlace secundario: Volver al catálogo */}
            <Link
              to="/catalogo"
              className="read-more"
              style={{
                background: 'transparent',
                border: '2px solid #ea6666',
                color: '#ea6666',
              }}
            >
              ← Volver al catálogo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetailPage;