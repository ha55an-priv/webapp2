import { Helmet } from "react-helmet-async";
import promocion from '../assets/promocion.jpg';
import { Link } from "react-router-dom";

function Promociones() {
  return (
    <main>
      <Helmet>
        <title>Promociones de viajes | Paquetes turísticos TravelBol</title>
        <meta name="description" content="Consulta las promociones de temporada para viajar a Uyuni, Cusco, Machu Picchu, Río de Janeiro y Cartagena de Indias." />
        <meta name="keywords" content="promociones, viajes, Uyuni, Cusco, Cartagena" />
        <meta name="author" content="TravelBol" />
        <meta property="og:title" content="Promociones de viajes | Paquetes turísticos TravelBol" />
        <meta property="og:description" content="Consulta las promociones de temporada para viajar a Uyuni, Cusco, Machu Picchu, Río de Janeiro y Cartagena de Indias." />
        <meta property="og:image" content={new URL(promocion, window.location.origin).href} />
        <meta property="og:type" content="website" />
      </Helmet>

      <h1>Promociones de Temporada</h1>

      <img
        src={promocion}
        alt="Imagen de promociones de viajes de temporada"
        width={1108}
        height={980}
      />

      <ul>

        <li>
          Uyuni 3 días y 2 noches
        </li>

        <li>
          Cusco y Machu Picchu
        </li>

        <li>
          Río de Janeiro
        </li>

        <li>
          Cartagena de Indias
        </li>

      </ul>

      <p>
        Promociones válidas hasta fin de mes.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>

    </main>
  );
}

export default Promociones;