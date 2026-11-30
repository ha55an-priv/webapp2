import { Helmet } from "react-helmet-async";
import uyuni from '../assets/uyuni.jpg';
import { Link } from "react-router-dom";

function Destino() {
  return (
    <main>
      <Helmet>
        <title>Salar de Uyuni | Viajes y destinos turísticos TravelBol</title>
        <meta name="description" content="Conoce el Salar de Uyuni en Bolivia, su efecto espejo y el paquete turístico con transporte, hospedaje y guía." />
        <meta name="keywords" content="Salar de Uyuni, Bolivia, turismo, viajes" />
        <meta name="author" content="TravelBol" />
        <meta property="og:title" content="Salar de Uyuni | Viajes y destinos turísticos TravelBol" />
        <meta property="og:description" content="Conoce el Salar de Uyuni en Bolivia, su efecto espejo y el paquete turístico con transporte, hospedaje y guía." />
        <meta property="og:image" content={new URL(uyuni, window.location.origin).href} />
        <meta property="og:type" content="website" />
      </Helmet>

      <h1>Salar de Uyuni</h1>

      <img
        src={uyuni}
        alt="Paisaje del Salar de Uyuni en Bolivia"
        width={360}
        height={140}
      />

      <p>
        El Salar de Uyuni es el desierto de sal más grande
        del mundo y uno de los principales atractivos
        turísticos de Bolivia.
      </p>

      <p>
        Durante la temporada de lluvias se produce
        un espectacular efecto espejo que atrae
        visitantes de todo el mundo.
      </p>

      <p>
        Incluye transporte, hospedaje y guía turístico.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>

    </main>
  );
}

export default Destino;