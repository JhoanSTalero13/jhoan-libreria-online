import { useLocation, Link } from 'react-router-dom';

function ConfirmationPage() {
  const location = useLocation();
  const purchase = location.state?.purchaseData;

  if (!purchase) {
    return (
      <div className="container">
        <div className="hero">
          <h2>No hay información de pago reciente</h2>
          <Link to="/catalogo">Ir al catálogo</Link>
        </div>
      </div>
    );
  }

  const { items, total, cardNumber } = purchase;

  return (
    <div className="container">
      <div className="hero">
        <h2>¡Compra realizada con éxito!</h2>
        <div style={{ textAlign: 'left', margin: '1.5rem 0' }}>
          <h3>Resumen de tu pedido:</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {items.map((item, idx) => (
              <li key={idx} style={{ marginBottom: '0.5rem' }}>
                <strong>{item.libro?.titulo || 'Libro desconocido'}</strong> – {item.cantidad} ud(s) × ${item.libro?.precio?.toFixed(2) || '0.00'}
              </li>
            ))}
          </ul>
          <p style={{ fontWeight: 'bold', marginTop: '1rem' }}>Total: ${total.toFixed(2)}</p>
          {cardNumber && <p>Tarjeta terminada en ****{cardNumber}</p>}
        </div>
        <Link to="/catalogo" className="read-more">Seguir comprando</Link>
      </div>
    </div>
  );
}

export default ConfirmationPage;