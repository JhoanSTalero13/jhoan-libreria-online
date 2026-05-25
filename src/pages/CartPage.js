import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="hero">
          <h2>Tu carrito está vacío</h2>
          <Link to="/catalogo" className="read-more">Ir al catálogo</Link>
        </div>
      </div>
    );
  }

  const handlePagar = () => {
    // Convertimos los items del carrito a estructura { libro, cantidad }
    const compraItems = items.map(item => ({
      libro: item,
      cantidad: item.quantity
    }));
    // Navegamos a pago con la lista de items y total (compra por carrito)
    navigate('/pago', { state: { compraDirecta: false, items: compraItems, total } });
  };

  return (
    <div className="container">
      <div className="hero" style={{ padding: '2rem' }}>
        <h2>Carrito de Compras</h2>
        <div className="cart-items">
          {items.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.portada} alt={item.titulo} style={{ width: 80, height: 110, objectFit: 'cover', borderRadius: 8 }} />
              <div className="cart-item-details">
                <h4>{item.titulo}</h4>
                <p>{item.autor}</p>
                <p>${item.precio.toFixed(2)}</p>
              </div>
              <div className="cart-item-quantity">
                <select
                  value={item.quantity}
                  onChange={e => updateQuantity(item.id, parseInt(e.target.value))}
                  className="styled-select"
                >
                  {Array.from({ length: 50 }, (_, i) => i + 1).map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>
              <button onClick={() => removeItem(item.id)} className="btn-remove">🗑️</button>
            </div>
          ))}
        </div>
        <div className="cart-total">
          <h3>Total: ${total.toFixed(2)}</h3>
          <button onClick={() => clearCart()} className="btn-comprar" style={{ marginRight: '1rem', background: '#ccc' }}>Vaciar carrito</button>
          <button onClick={handlePagar} className="btn-comprar">Pagar</button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;