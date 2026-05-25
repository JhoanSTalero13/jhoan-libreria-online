import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <>
      {/* Bloque Hero de bienvenida */}
      <div className="container">
        <div className="hero" style={{ padding: '2rem 2rem 1rem' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>El Rincón Literario</h2>
          <p>En Rincón Literario transformamos el amor por los libros en una experiencia digital única. 
             Somos una librería en línea diseñada para quienes buscan un refugio en las letras, 
             ofreciendo desde los clásicos más entrañables hasta las historias que están marcando 
             el presente. Déjate guiar por la pluma y encuentra tu próxima lectura con nosotros.</p>
          <Link to="/catalogo" className="hero-btn" style={{ marginTop: '1.5rem' }}>
            Ver catálogo completo
          </Link>
        </div>
      </div>

      {/* Libros destacados y nuevos en un solo contenedor */}
      <div className="container">
        {/* Libros Destacados */}
        <h2 className="section-title" style={{ textAlign: 'center', color: '#fff', marginBottom: '1.5rem' }}>
          Libros destacados
        </h2>
        <div className="posts-grid">
          <article className="post-card">
            <img
              src="https://imagessl8.casadellibro.com/a/l/s7/08/9788497592208.webp"
              alt="Cien años de soledad"
              className="post-image"
            />
            <div className="post-content">
              <div className="post-date">Gabriel García Márquez</div>
              <h2 className="post-title">Cien años de soledad</h2>
              <p className="post-excerpt">
                La historia de la familia Buendía en el pueblo ficticio de Macondo.
              </p>
              <Link to="/libro/1" className="read-more">Ver más</Link>
            </div>
          </article>

          <article className="post-card">
            <img
              src="https://images.cdn1.buscalibre.com/fit-in/360x360/32/1a/321a29d52e4f6ef74c1efdf5c1d6cf8e.jpg"
              alt="1984"
              className="post-image"
            />
            <div className="post-content">
              <div className="post-date">George Orwell</div>
              <h2 className="post-title">1984</h2>
              <p className="post-excerpt">
                Un régimen totalitario controla la verdad y la vigilancia es extrema.
              </p>
              <Link to="/libro/2" className="read-more">Ver más</Link>
            </div>
          </article>

          <article className="post-card">
            <img
              src="https://images.cdn3.buscalibre.com/fit-in/360x360/6b/0f/6b0f44079383e343593cbf5430ceb6e4.jpg"
              alt="El principito"
              className="post-image"
            />
            <div className="post-content">
              <div className="post-date">Antoine de Saint-Exupéry</div>
              <h2 className="post-title">El principito</h2>
              <p className="post-excerpt">
                Un piloto encuentra a un pequeño príncipe de otro planeta.
              </p>
              <Link to="/libro/3" className="read-more">Ver más</Link>
            </div>
          </article>
        </div>

        {/* Libros Nuevos */}
        <h2 className="section-title" style={{ textAlign: 'center', color: '#fff', marginBottom: '1.5rem', marginTop: '3rem' }}>
          Libros Nuevos
        </h2>
        <div className="posts-grid">
          <article className="post-card">
            <img
              src="https://images.cdn3.buscalibre.com/fit-in/360x360/f3/57/f357f9bdf01d19cbd576a286947d2d9e.jpg"
              alt="Starship Troopers"
              className="post-image"
            />
            <div className="post-content">
              <div className="post-date">Robert A. Heinlein</div>
              <h2 className="post-title">Starship Troopers</h2>
              <p className="post-excerpt">
                Te quieres unir a la federación y combatir en el espacio.
              </p>
              <Link to="/libro/18" className="read-more">Ver más</Link>
            </div>
          </article>

          <article className="post-card">
            <img
              src="https://pdlibroscol.cdnstatics2.com/usuaris/libros/thumbs/47c62443-e010-4379-8da7-178a7e49a580/d_360_620/248439_portada_de-que-hablo-cuando-hablo-de-escribir_haruki-murakami_201701251238.webp"
              alt="De qué Hablo Cuando Hablo de Escribir"
              className="post-image"
            />
            <div className="post-content">
              <div className="post-date">Haruki Murakami</div>
              <h2 className="post-title">De qué Hablo Cuando Hablo de Escribir</h2>
              <p className="post-excerpt">
                A veces escribir es íntimo, por eso soy un escritor solitario y reservado.
              </p>
              <Link to="/libro/16" className="read-more">Ver más</Link>
            </div>
          </article>

          <article className="post-card">
            <img
              src="https://m.media-amazon.com/images/I/812AcWt+C2L._SY466_.jpg"
              alt="Narnia1"
              className="post-image"
            />
            <div className="post-content">
              <div className="post-date">C.S. Lewis</div>
              <h2 className="post-title">Las Crónicas de Narnia: El sobrino del mago</h2>
              <p className="post-excerpt">
                El inicio de la historia de la Bruja, el León y el Ropero.
              </p>
              <Link to="/libro/17" className="read-more">Ver más</Link>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}

export default HomePage;