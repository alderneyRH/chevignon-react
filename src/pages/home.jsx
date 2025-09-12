import React, {useEffect, useRef} from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Contenido from "../components/Contenido";
import { seccionCategorias, seccionNovedades, sectionColecciones, seccionExplora } from "../components/Secciones";
import Promociones from '../components/Promociones'
import Envios from '../components/Envios'


import life from "../assets/images/home/life.png"
import logoPatoChevignon from "../assets/images/logos/logoPatoChevignon.png";
import vaquero from "../assets/images/home/vaquero.jpg";
import vaquera from "../assets/images/home/vaquera.jpg";
import cuero from "../assets/images/home/cuero.jpg";


function Home() {
   const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const fondos = [vaquero, vaquera, cuero];
    let indice = 0;

    const intervalId = setInterval(() => {
      indice = (indice + 1) % fondos.length;
      // Fade suave sin desaparecer contenido
      hero.style.opacity = 0.8;
      setTimeout(() => {
        hero.style.backgroundImage = `url('${fondos[indice]}')`;
        hero.style.opacity = 1;
      }, 0); // delay para que el fade sea fluido
    }, 5000); // cambia cada 5 segundos

    // Cleanup function para limpiar el interval cuando el componente se desmonte
    return () => clearInterval(intervalId);
  }, []);
  return (
    <div>
      <Header />
      <main className="w-full flex flex-col items-center  bg-gray-200">
        <Contenido />
        <section
          id="hero-section"
          ref={heroRef}
          className="relative max-w-full h-screen flex items-center justify-center px-4 bg-cover bg-center bg-no-repeat transition-all duration-1000"
          style={{
            backgroundImage: `url(${life})`,
            transition: "background-image 1s ease-in-out",
          }}
        >
          <div className="max-w-[70%] h-full mx-auto flex flex-col items-center justify-center gap-8">
            {/* Logo responsive */}
            <div id="hero-logo" className="w-full sm:w-3/4 lg:w-[65%]">
              <img
                src={logoPatoChevignon}
                alt="Logo Chevignon"
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Botones de navegación */}
            <div
              id="botones-inicio"
              className="flex flex-col items-center gap-6 w-full"
            >
              <a href="/productos.html" className="w-full h-12">
                <button className="bg-[var(--color-header)] text-[var(--color-texto-inverso)] tracking-[2px] transition duration-200 ease-in-out hover:scale-105 h-full w-full px-4 text-center text-2xl">
                  Hombres
                </button>
              </a>
              <a href="/productos.html" className="w-full h-12">
                <button className="bg-[var(--color-header)] text-[var(--color-texto-inverso)] tracking-[2px] transition duration-200 ease-in-out hover:scale-105 h-full w-full px-4 text-center text-2xl">
                  Mujeres
                </button>
              </a>
              <a href="/productos.html" className="w-full h-12">
                <button className="bg-[var(--color-header)] text-[var(--color-texto-inverso)] tracking-[2px] transition duration-200 ease-in-out hover:scale-105 h-full w-full px-4 text-center text-2xl">
                  Niños
                </button>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Promociones />
      <div>{seccionCategorias()}</div>
     <div>{seccionNovedades()}</div>
     <div>{sectionColecciones()}</div>
     <div>{seccionExplora()}</div>
      <Envios />
      <Footer />
    </div>
  );
}

export default Home;
