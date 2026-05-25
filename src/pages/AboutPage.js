function AboutPage() {
  return (
 <div className="container">
        <div className="hero" style={{ padding: '2rem', textAlign: 'left', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '2rem' }}>
          {/* Columna de texto */}
          <div style={{ flex: 2, minWidth: '250px' }}>
            <h2 style={{ marginBottom: '0.5rem' }}>Bienvenidos a Rincón Literario</h2>
            <p style={{ color: '#3d0808', marginBottom: '1.2rem' }}>
              Un buen libro siempre encuentra su camino hacia la persona adecuada. En Rincón Literario,
              hemos creado un espacio digital inspirado en las antiguas bibliotecas, donde el aroma a
              papel y la magia de las grandes historias cobran vida.
            </p>
            <p style={{ color: '#3d0808', marginBottom: '1.5rem' }}>
              Sírvete una taza de café, ponte cómodo y explora nuestro rincón. Tu próxima historia
              favorita te está esperando.
            </p>
          </div>
        <div style={{ flex: 1, minWidth: '200px', textAlign: 'center' }}>
            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              alt="Rincón Literario"
              style={{ width: '100%', maxWidth: '300px', borderRadius: '16px', boxShadow: '0 8px 20px rgba(0,0,0,0.2)' }}
            />
          </div>
      
 </div>


 
      {/* Sección de contacto */}
      <div className="hero" style={{ textAlign: 'left', padding: '2rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>Contacto</h3>
        <form className="purchase-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label>Nombre</label>
            <input type="text" className="styled-select" placeholder="Tu nombre" />
          </div>
          <div className="form-group">
            <label>Correo electrónico</label>
            <input type="email" className="styled-select" placeholder="tu@email.com" />
          </div>
          <div className="form-group">
            <label>Número de teléfono</label>
            <input type="tel" className="styled-select" placeholder="123456789" />
          </div>
          <button type="submit" className="btn-comprar" style={{ marginTop: '1rem' }}>
            Enviar mensaje
          </button>
        </form>
      </div>

      {/* Sección de suscripción */}
      <div className="hero" style={{ textAlign: 'left', padding: '2rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>Suscríbete a nuestro boletín</h3>
        <form className="purchase-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label>Nombre</label>
            <input type="text" className="styled-select" placeholder="Tu nombre" />
          </div>
          <div className="form-group">
            <label>Correo electrónico</label>
            <input type="email" className="styled-select" placeholder="tu@email.com" />
          </div>
          <div className="form-group">
            <label>Número de teléfono</label>
            <input type="tel" className="styled-select" placeholder="123456789" />
          </div>
          <div className="form-group">
            <label>Fecha de nacimiento</label>
            <input type="date" className="styled-select" />
          </div>
          <button type="submit" className="btn-comprar" style={{ marginTop: '1rem' }}>
            Suscribirme
          </button>
        </form>
      </div>
    </div>
  );
}

export default AboutPage;