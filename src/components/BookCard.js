import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function BookCard({ book }) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(book);
  };

  return (
    <article className="post-card">
      <img src={book.portada} alt={book.titulo} className="post-image" />
      <div className="post-content">
        <div className="post-date">{book.autor}</div>
        <h2 className="post-title">{book.titulo}</h2>
        <p className="post-excerpt">{book.sinopsis}</p>          {/* Descripción */}
        <p className="post-price"><strong>${book.precio.toFixed(2)}</strong></p>  {/* Precio */}
        <div className="card-actions">
          <Link to={`/libro/${book.id}`} className="read-more">
            Ver más
          </Link>
          <button onClick={handleAddToCart} className="btn-cart">
            🛒 Agregar al carrito
          </button>
        </div>
      </div>
    </article>
  );
}

export default BookCard;