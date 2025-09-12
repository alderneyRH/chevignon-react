import promo1 from '../assets/images/promociones/promo1.webp'
import promo2 from '../assets/images/promociones/promo2.jpg' 
import promo3 from '../assets/images/promociones/promo3.jpg'


function Promociones() {
  return (
    <section className="overflow-hidden bg-[#adadad] my-0 py-3">
      <div className="overflow-hidden relative">
        <div
          className="w-max animate-scroll hover:animation-paused flex items-center gap-4"
        >
          <img
            className="h-40 inline-block"
            src={promo1}
            alt="promo"
          />

          <img
            className="h-40 inline-block"
            src={promo2}
            alt="promo"
          />

          <img
            className="h-40 inline-block"
            src={promo3}
            alt="promo"
          />

          <img
            className="h-40 inline-block"
            src={promo1}
            alt="promo"
          />

          <img
            className="h-40 inline-block"
            src={promo2}
            alt="promo"
          />

          <img
            className="h-40 inline-block"
            src={promo3}
            alt="promo"
          />
        </div>
      </div>
    </section>
  )
}

export default Promociones