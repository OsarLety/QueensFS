import React from "react";
import "./About.css";

const About: React.FC = () => {
  return (
    <div className="about-page">
      <div className="container">
        {/* Imagen principal / Hero - SIN TÍTULO "Acerca de Nosotros" */}
        <section className="hero-about">
          <img
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80"
            alt="Equipo de moda elegante"
            className="hero-image"
          />
          <div className="hero-overlay">
            <h2>Fashion Star</h2>
            <p>Elegancia, estilo y pasión por la moda</p>
          </div>
        </section>

        {/* Misión */}
        <section className="mission">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Nuestra Misión</h2>
              <p>
                En Fashion Star creemos que la moda es una forma de expresión
                personal. Nos dedicamos a ofrecer piezas únicas, de calidad
                superior y con diseño atemporal que se adaptan a diferentes
                estilos y momentos de la vida.
              </p>
            </div>
            <div className="mission-image">
              <img
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80"
                alt="Mujer con vestido elegante"
              />
            </div>
          </div>
        </section>

        {/* Valores */}
        <section className="values">
          <h2>Nuestros Valores</h2>
          <div className="values-grid">
            {/* Elegancia */}
            <div className="value-item">
              <img
                src="https://thumbs.dreamstime.com/b/woman-sunny-sea-beach-white-fluttering-dress-fashion-model-back-rear-view-silk-cloth-waving-wind-flying-179715038.jpg"
                alt="Elegancia - Mujer con vestido sofisticado en la playa"
                loading="lazy"
              />
              <h3>Elegancia</h3>
              <p>Diseños refinados y sofisticados</p>
            </div>

            {/* Calidad */}
            <div className="value-item">
              <img
                src="https://bradic.eu/cdn/shop/articles/Luxury_Fabrics_Decoded_a51b9fe4-1181-4608-a900-7e1730762ab3.jpg?v=1751807230&width=1100"
                alt="Calidad - Telas de lujo premium"
                loading="lazy"
              />
              <h3>Calidad</h3>
              <p>Materiales premium y confección cuidada</p>
            </div>

            {/* Autenticidad */}
            <div className="value-item">
              <img
                src="https://karinagrimaldi.com/cdn/shop/articles/16_Types_of_Clothing_Styles_for_Women.jpg?v=1733156828"
                alt="Autenticidad - Mujeres con estilos personales únicos"
                loading="lazy"
              />
              <h3>Autenticidad</h3>
              <p>Piezas que reflejan tu personalidad</p>
            </div>
          </div>
        </section>

        {/* Equipo */}
        <section className="team">
          <h2>¿Quiénes somos?</h2>
          <p>
            Somos un equipo apasionado por la moda, comprometido con ofrecerte
            la mejor experiencia de compra y piezas que te hagan sentir única
            cada día.
          </p>
          <div className="team-image">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
              alt="Equipo trabajando con pasión"
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
