import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import logoImg from '../images/el rincon.png';

function Navbar() {
  const { items } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="container">
        <NavLink to="/" className="logo">
  <img src={logoImg} alt="El Rincon Literario" style={{ height: '80px', width:'160px'}} />
</NavLink>
        <ul className="nav-links">
          <li><NavLink to="/" end>Inicio</NavLink></li>
          <li><NavLink to="/catalogo">Catálogo</NavLink></li>
          {/* <li><NavLink to="/comprar">Comprar</NavLink></li> */}   {/* ← oculto */}
          <li><NavLink to="/carrito">🛒 Carrito {itemCount > 0 && `(${itemCount})`}</NavLink></li>
          <li><NavLink to="/about">Acerca de</NavLink></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;