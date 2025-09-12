import React, { useEffect, useState } from 'react'
import chaqueta1 from '../assets/images/ropa-hombres/chaquetas/chaqueta1.webp'
import jean1  from '../assets/images/ropa-mujeres/jeans/jean1.webp'
import zapatos2 from '../assets/images/ropa-hombres/zapatos/zapato2.webp'
import camiseta2 from '../assets/images/ropa-mujeres/camisetas/camiseta2.webp'
import Coleccion1 from '../assets/images/promociones/Coleccion1.webp'
import chaqueta1w from  '../assets/images/ropa-mujeres/chaquetas/chaqueta1w.webp'
import chaqueta1n from '../assets/images/ropa-niños/chaquetas/chaqueta1n.webp'
import pantalon1 from  '../assets/images/ropa-hombres/pantalones/pantalon1.webp'
import pantalon2 from '../assets/images/ropa-hombres/pantalones/pantalon2.webp'
import chaqueta2 from '../assets/images/ropa-mujeres/chaquetas/chaqueta2.webp'
import jean2 from '../assets/images/ropa-mujeres/jeans/jean2.webp'
import camiseta1 from '../assets/images/ropa-niños/camisetas/camiseta1.webp'
import pantalon3 from '../assets/images/ropa-niños/jeans/pantalon3.webp'
import camisa1 from '../assets/images/ropa-hombres/camisas/camisa1.webp'
import camiseta3 from '../assets/images/ropa-mujeres/camisetas/camiseta3.webp'
import vestido2 from '../assets/images/ropa-mujeres/vestidos/vestido2.webp'
import Coleccion2 from '../assets/images/promociones/Coleccion2.webp'
import Coleccion3 from '../assets/images/promociones/Coleccion3.jpg'
import chaqueta3 from '../assets/images/ropa-hombres/chaquetas/chaqueta3.webp'

const productSlides = [
  [
    {
      image: chaqueta1,
      name: "Chaqueta de Hombre",
      price: "$209.900",
    },
    {
      image: chaqueta1w,
      name: "Chaqueta de Mujer",
      price: "$209.900",
    },
    {
      image: chaqueta1n,
      name: "Chaqueta Acolchada Para Niño",
      price: "$209.900",
    },
    {
      image: pantalon1,
      name: "Jean Super Slim",
      price: "$329.900",
    },
  ],
  [
    {
      image: pantalon2,
      name: "Jean de Hombre Straight Fit",
      price: "$329.900",
    },
    {
      image: chaqueta2,
      name: "Chaqueta de Mujer",
      price: "$209.900",
    },
    {
      image: jean2,
      name: "Jean de Mujer",
      price: "$199.900",
    },
    {
      image: camiseta1,
      name: "Camisa Para Niño",
      price: "$198.900",
    },
  ],
  [
    {
      image: pantalon3,
      name: "Jean Para Niño",
      price: "$179.900",
    },
    {
      image: camisa1,
      name: "Camisa de Hombre",
      price: "$179.900",
    },
    {
      image: camiseta3,
      name: "Camisa de Mujer",
      price: "$179.900",
    },
    {
      image: vestido2,
      name: "Vestido",
      price: "$179.900",
    },
  ],
];
export function seccionNovedades(){
    const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = productSlides.length;

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalSlides) % totalSlides);
  };

  // Auto-play del carousel (opcional)
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);
  return (
            <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-12 gap-6 items-center">
        {/* Descripción */}
        <div className="col-span-12 md:col-span-3 space-y-4">
          <h2 className="text-4xl font-bold text-[#1a1a1a]">ESSENTIALS</h2>
          <p className="text-[#1a1a1a]">
            Prendas con cortes y estilos atemporales, para todos los días.
          </p>
          <button className="font-semibold px-6 py-3 bg-[#1a1a1a] text-white shadow-md hover:scale-105 hover:shadow-lg transition tracking-[2px]">
            Ver Más
          </button>
        </div>

        {/* Carousel */}
        <div className="col-span-12 md:col-span-9 overflow-hidden relative">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {productSlides.map((slide, slideIndex) => (
              <div
                key={slideIndex}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-w-full"
              >
                {slide.map((product, productIndex) => (
                  <div
                    key={productIndex}
                    className="text-center bg-[#f5f5f5] rounded-lg overflow-hidden shadow-sm flex flex-col w-full h-full"
                  >
                    <div className="w-full h-[70%] sm:h-72 md:h-80 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:shadow-lg transition duration-300 hover:scale-105"
                        onError={(e) => {
                          e.target.src =
                            "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDMwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNTAgMTAwQzEzOC45NSAxMDAgMTMwIDEwOC45NSAxMzAgMTIwVjE4MEMxMzAgMTkxLjA1IDEzOC45NSAyMDAgMTUwIDIwMEMxNjEuMDUgMjAwIDE3MCAyMDAuMDUgMTcwIDE4MFYxMjBDMTcwIDEwOC45NSAxNjEuMDUgMTAwIDE1MCAxMDBaIiBmaWxsPSIjOUI5QjlCIi8+Cjwvc3ZnPgo=";
                        }}
                      />
                    </div>
                    <div className="p-4 flex-grow flex flex-col justify-center h-[30%]">
                      <p className="mt-2 text-sm md:text-base text-gray-800 font-medium">
                        {product.name}
                      </p>
                      <span className="font-bold text-lg mt-1 text-[#1a1a1a]">
                        {product.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Botones de navegación */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 px-3 py-2 rounded-full text-7xl text-[#1a1a1a] transition hover:bg-opacity-20 hover:bg-gray-500"
            aria-label="Anterior"
          >
            ‹
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 text-7xl px-3 py-2 rounded-full text-[#1a1a1a] transition hover:bg-opacity-20 hover:bg-gray-500"
            aria-label="Siguiente"
          >
            ›
          </button>
        </div>
      </div>
    </section>
    )
}

export function seccionCategorias(){
    return(
 <section id="categories-section" className="seccion-categorias">
  <div className="contenido-categorias w-full mx-auto">
    <h1 className="text-[var(--fs-h1)] font-bold font-bebas text-center mb-6">
      Categorías
    </h1>
    
    <div
      id="categories-grid"
      className="seccion-grid-categorias grid grid-cols-2 grid-rows-2 sm:grid-cols-2 sm:grid-rows-2 lg:grid-cols-4 lg:grid-rows-1 gap-6 h-full p-4"
    >
      {/* Categoría 1 - Chaquetas */}
      <div id="category-card-1">
        <div className="item-categorias relative w-full h-full rounded-[5px] hover:shadow-[-5px_5px_5px_-5px_var(--color-header)] transition duration-300">
          <img
            src={chaqueta1}
            alt="Chaquetas"
            className="w-full h-full object-cover rounded-[4px]"
          />
          <div className="texto-item-categorias absolute top-0 left-0 p-[8px_12px] opacity-100 flex items-center justify-center z-10">
            <h2 className="mt-0 text-white text-sm sm:text-base font-bold m-0 uppercase tracking-wider">
              Chaquetas
            </h2>
          </div>
        </div>
      </div>

      {/* Categoría 2 - Jeans */}
      <div id="category-card-2">
        <div className="item-categorias relative w-full h-full rounded-[5px] hover:shadow-[-5px_5px_5px_-5px_var(--color-header)] transition duration-300">
          <img
            src={jean1}
            alt="Jeans"
            className="w-full h-full object-cover rounded-[4px]"
          />
          <div className="texto-item-categorias absolute top-0 left-0 p-[8px_12px] opacity-100 flex items-center justify-center z-10">
            <h2 className="mt-0 text-white text-sm sm:text-base font-bold m-0 uppercase tracking-wider">
              Jeans
            </h2>
          </div>
        </div>
      </div>

      {/* Categoría 3 - Zapatos */}
      <div id="category-card-3">
        <div className="item-categorias relative w-full h-full rounded-[5px] hover:shadow-[-5px_5px_5px_-5px_var(--color-header)] transition duration-300">
          <img
            src={zapatos2}
            alt="Zapatos"
            className="w-full h-full object-cover rounded-[4px]"
          />
          <div className="texto-item-categorias absolute top-0 left-0 p-[8px_12px] opacity-100 flex items-center justify-center z-10">
            <h2 className= "mt-0 text-white text-sm sm:text-base font-bold m-0 uppercase tracking-wider">
              Zapatos
            </h2>
          </div>
        </div>
      </div>

      {/* Categoría 4 - Niños */}
      <div id="category-card-4">
        <div className="item-categorias relative w-full h-full rounded-[5px] hover:shadow-[-5px_5px_5px_-5px_var(--color-header)] transition duration-300">
          <img
            src={camiseta2}
            alt="Niños"
            className="w-full h-full object-cover"
          />
          <div className="texto-item-categorias absolute top-2 left-2 bg-black/50 px-3 py-1 rounded">
            <h2 className="mt-0 text-white text-sm sm:text-base font-bold m-0 uppercase tracking-wider">
              Niños
            </h2>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
    )
}

const colecciones = [
  {
    id: 1,
    image: Coleccion1,
    alt: "Jornal Spring",
    title: "JORNAL SPRING",
    description: "Descubre la frescura de la nueva temporada con estilos que combinan comodidad y tendencia."
  },
  {
    id: 2,
    image: Coleccion2,
    alt: "Original Trademark",
    title: "TRADEMARK",
    description: "La esencia de Chevignon en piezas icónicas que nunca pasan de moda."
  },
  {
    id: 3,
    image: Coleccion3,
    alt: "Legend Label",
    title: "LEGEND LABEL",
    description: "Piezas exclusivas que marcan la diferencia con detalles únicos y calidad premium."
  }
];

export function  sectionColecciones () {
  return (
     <section 
      id="collections-section" 
      className="w-full mx-auto px-4 py-8"
    >
      <div className="w-full mx-auto">
        <h1 
          className="text-center mb-6 font-bold"
          style={{ 
            fontSize: 'var(--fs-h1)',
            fontFamily: '"Bebas Neue", sans-serif'
          }}
        >
          Nuestras Colecciones
        </h1>

        <div 
          id="colecciones-grid" 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 h-full"
        >
          {colecciones.map((coleccion) => (
            <div 
              key={coleccion.id}
              id={`collection-card-${coleccion.id}`}
              className="rounded-lg overflow-hidden flex flex-col w-full h-full hover:shadow-xl transition-shadow duration-300"
              style={{ backgroundColor: 'var(--color-iconos)' }}
            >
              {/* Imagen */}
              <div className="w-full h-[70%] sm:h-72 md:h-80 overflow-hidden">
                <img
                  src={coleccion.image}
                  alt={coleccion.alt}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMDAgMTAwQzE4OC45NSAxMDAgMTgwIDEwOC45NSAxODAgMTIwVjE4MEMxODAgMTkxLjA1IDE4OC45NSAyMDAgMjAwIDIwMEMyMTEuMDUgMjAwIDIyMCAyMDAuMDUgMjIwIDE4MFYxMjBDMjIwIDEwOC45NSAyMTEuMDUgMTAwIDIwMCAxMDBaIiBmaWxsPSIjOUI5QjlCIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMjUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOUI5QjlCIiBmb250LXNpemU9IjE0Ij5JbWFnZW4gbm8gZGlzcG9uaWJsZTwvdGV4dD4KPC9zdmc+Cg==';
                  }}
                />
              </div>
              
              {/* Texto */}
              <div className="p-4 flex-grow flex flex-col justify-center h-[30%]">
                <h2 className="m-0 text-lg font-bold mb-2">
                  {coleccion.title}
                </h2>
                <p className="text-sm leading-relaxed">
                  {coleccion.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const slides = [
  {
    id: 1,
    images: [
      {
        src: chaqueta3,
        alt: "Chaqueta de hombre",
        className: "w-1/2"
      },
      {
        src: "/assets/images/ropa-mujeres/vestidos/vestido3.webp",
        alt: "Vestido de mujer",
        className: "w-1/2"
      }
    ],
    layout: "flex flex-shrink-0 w-full gap-8"
  },
  {
    id: 2,
    images: [
      {
        src: "/assets/images/ropa-niños/chaquetas/chaqueta2.webp",
        alt: "Chaqueta de niño",
        className: "w-1/3"
      },
      {
        src: "/assets/images/ropa-niños/jeans/pantalon3.webp",
        alt: "Pantalón de niño",
        className: "w-1/3"
      },
      {
        src: "/assets/images/ropa-mujeres/jeans/jean2.webp",
        alt: "Jean de mujer",
        className: "w-1/3"
      }
    ],
    layout: "flex flex-shrink-0 w-full gap-4"
  }
];

export  function seccionExplora (){
    const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = slides.length;

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalSlides) % totalSlides);
  };


  return (
     <section className="max-w-7xl mx-auto py-12 px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      {/* Texto */}
      <div>
        <h2 
          className="font-bold mb-4 text-3xl md:text-4xl"
          style={{ color: 'var(--color-texto)' }}
        >
          EXPLORA
        </h2>
        <p 
          className="mb-6 text-lg"
          style={{ color: 'var(--color-texto)' }}
        >
          Descubre las nuevas ediciones y colecciones de Fall-Winter '24
        </p>
        <button 
          className="font-semibold px-6 py-3 shadow-md hover:scale-105 hover:shadow-lg transition tracking-[2px]"
          style={{
            backgroundColor: 'var(--color-header)',
            color: 'var(--color-texto-inverso)'
          }}
        >
          Ver más
        </button>
      </div>

      {/* Carousel */}
      <div className="relative overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ 
            transform: `translateX(-${currentIndex * 100}%)` 
          }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className={slide.layout}>
              {slide.images.map((image, imageIndex) => (
                <img
                  key={imageIndex}
                  src={image.src}
                  alt={image.alt}
                  className={`${image.className} object-cover rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300`}
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNTAgMTUwQzEzOC45NSAxNTAgMTMwIDE1OC45NSAxMzAgMTcwVjIzMEMxMzAgMjQxLjA1IDEzOC45NSAyNTAgMTUwIDI1MEMxNjEuMDUgMjUwIDE7MCAyNTAuMDUgMTcwIDIzMFYxNzBDMTcwIDE1OC45NSAxNjEuMDUgMTUwIDE1MCAxNTBaIiBmaWxsPSIjOUI5QjlCIi8+Cjx0ZXh0IHg9IjE1MCIgeT0iMzAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOUI5QjlCIiBmb250LXNpemU9IjEyIj5JbWFnZW4gbm8gZGlzcG9uaWJsZTwvdGV4dD4KPC9zdmc+Cg==';
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Controles */}
        <button
          onClick={prevSlide}
          className="absolute left-0 top-1/2 -translate-y-1/2 text-7xl px-3 py-2 rounded-full transition duration-300 hover:bg-black hover:bg-opacity-10"
          style={{ color: 'var(--color-header)' }}
          aria-label="Anterior"
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-0 top-1/2 -translate-y-1/2 text-7xl px-3 py-2 rounded-full transition duration-300 hover:bg-black hover:bg-opacity-10"
          style={{ color: 'var(--color-header)' }}
          aria-label="Siguiente"
        >
          ›
        </button>
      </div>
    </section>
  )
}