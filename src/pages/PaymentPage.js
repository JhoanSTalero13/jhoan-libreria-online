import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function PaymentPage() {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const { clearCart } = useCart();

  // Recibimos los datos de la compra (directa o por carrito)
  const { compraDirecta, item, items, total } = location.state || {};

  // Si no hay datos, redirigimos al carrito
  if (!item && !items) {
    navigate('/carrito');
    return null;
  }

  // Determinamos los ítems a comprar y el total
  const purchaseItems = compraDirecta ? [item] : items;
  const purchaseTotal = total;

  // Manejadores de campos
  const handleCardNumberChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
    setCardNumber(value);
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/[^\d/]/g, '').slice(0, 5);
    if (value.length === 2 && !value.includes('/')) {
      value = value + '/';
    }
    setExpiry(value);
  };

  const handleCvvChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 3);
    setCvv(value);
  };

  const validateForm = () => {
    const newErrors = {};

    // Número de tarjeta
    if (cardNumber.length !== 10) {
      newErrors.cardNumber = 'El número de tarjeta debe tener 10 dígitos.';
    }

    // Fecha de vencimiento
    const expiryPattern = /^\d{2}\/\d{2}$/;
    if (!expiryPattern.test(expiry)) {
      newErrors.expiry = 'Formato inválido. Use MM/AA.';
    } else {
      const [monthStr, yearStr] = expiry.split('/');
      const month = parseInt(monthStr, 10);
      const year = parseInt('20' + yearStr, 10); // asumimos siglo 20xx

      // Límites: desde junio 2026 hasta enero 2030
      const minDate = new Date(2026, 5, 1);   // 1 de junio de 2026
      const maxDate = new Date(2030, 0, 31);  // 31 de enero de 2030

      // La tarjeta vence el último día del mes de expiración.
      // Usamos el primer día del mes para la comparación.
      const expiryDate = new Date(year, month - 1, 1);

      if (expiryDate < minDate) {
        newErrors.expiry = 'La fecha no puede ser anterior a 06/2026.';
      } else if (expiryDate > maxDate) {
        newErrors.expiry = 'La fecha no puede ser posterior a 01/2030.';
      }
    }

    // CVV
    if (cvv.length !== 3) {
      newErrors.cvv = 'El CVV debe tener 3 dígitos.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const purchaseData = {
      items: purchaseItems,
      total: purchaseTotal,
      cardNumber: cardNumber.slice(-4),
      timestamp: Date.now()
    };

    // Si la compra venía del carrito, lo vaciamos
    if (!compraDirecta) {
      clearCart();
    }

    navigate('/confirmacion', { state: { purchaseData } });
  };

  return (
    <div className="container">
      <div className="hero">
        <h2>Pago</h2>
        <p>Total a pagar: <strong>${purchaseTotal.toFixed(2)}</strong></p>
        <form onSubmit={handlePayment} className="payment-form">
          <div className="form-group">
            <label>Número de tarjeta (10 dígitos)</label>
            <input
              type="password"
              inputMode="numeric"
              value={cardNumber}
              onChange={handleCardNumberChange}
              placeholder="1234567890"
              className="styled-select"
              maxLength={10}
            />
            {errors.cardNumber && <span className="error">{errors.cardNumber}</span>}
          </div>

          <div className="form-group" style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <label>Vencimiento (MM/AA)</label>
              <input
                type="text"
                inputMode="numeric"
                value={expiry}
                onChange={handleExpiryChange}
                placeholder="MM/AA"
                className="styled-select"
                maxLength={5}
              />
              {errors.expiry && <span className="error">{errors.expiry}</span>}
            </div>
            <div style={{ flex: 1 }}>
              <label>CVV</label>
              <input
                type="password"
                inputMode="numeric"
                value={cvv}
                onChange={handleCvvChange}
                placeholder="•••"
                className="styled-select"
                maxLength={3}
                autoComplete="off"
              />
              {errors.cvv && <span className="error">{errors.cvv}</span>}
            </div>
          </div>

          <button type="submit" className="btn-comprar">
            Pagar ahora
          </button>
        </form>
      </div>
    </div>
  );
}

export default PaymentPage;