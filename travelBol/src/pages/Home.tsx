import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import travel from '../assets/travel.jpg';

function Home() {
  return (
    <main>
      <Helmet>
        <title>TravelBol Agencia de Viajes</title>
        <meta name="description" content="Descubre destinos nacionales e internacionales, paquetes turísticos, hospedaje y asesoramiento para tus vacaciones con TravelBol." />
        <meta name="keywords" content="viajes, turismo, Bolivia, paquetes turísticos" />
        <meta name="author" content="TravelBol" />
        <meta property="og:title" content="TravelBol Agencia de Viajes" />
        <meta property="og:description" content="Descubre destinos nacionales e internacionales, paquetes turísticos, hospedaje y asesoramiento para tus vacaciones con TravelBol." />
        <meta property="og:image" content={new URL(travel, window.location.origin).href} />
        <meta property="og:type" content="website" />
      </Helmet>

      <h1>TravelBol</h1>
      <p style={{ fontSize: '1rem', color: 'var(--text-h)', marginBottom: 24 }}>
        David Hassan Lopez Olivares
      </p>

      <img
        src={travel}
        alt="Imagen principal de viajes y turismo de TravelBol"
        width={845}
        height={549}
      />

      <p>
        Descubre destinos turísticos nacionales e internacionales.
      </p>

      <p>
        Nuestra agencia ofrece paquetes turísticos,
        hospedaje y asesoramiento para tus vacaciones.
      </p>

      <Link to="/destino">
        Ver destino destacado
      </Link>

      <br />

      <Link to="/promociones">
        Ver promociones
      </Link>

    </main>
  );
}

export default Home;