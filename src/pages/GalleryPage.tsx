import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { asset } from '../utils/asset';

const gallery = [
  { src: asset('images/interior.jpg'), alt: 'Savor dining room', label: 'The space', className: 'gallery-item--wide' },
  { src: asset('images/burger.jpg'), alt: 'Savor signature burger', label: 'Signature plates' },
  { src: asset('images/pizza.jpg'), alt: 'Wood-fired margherita pizza', label: 'From the oven' },
  { src: asset('images/chef.jpg'), alt: 'Chef at work in the kitchen', label: 'Behind the scenes' },
  { src: asset('images/pasta.jpg'), alt: 'Truffle tagliatelle', label: 'Handmade daily', className: 'gallery-item--tall' },
  { src: asset('images/salmon.jpg'), alt: 'Citrus grilled salmon', label: 'Seasonal favorites' },
  { src: asset('images/dessert.jpg'), alt: 'Chocolate fondant dessert', label: 'Something sweet' },
  { src: asset('images/salad.jpg'), alt: 'Fresh garden bowl', label: 'Fresh and bright' },
];

export default function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') setActiveIndex((index) => index === null ? null : (index + 1) % gallery.length);
      if (event.key === 'ArrowLeft') setActiveIndex((index) => index === null ? null : (index - 1 + gallery.length) % gallery.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex]);

  const move = (direction: number) => {
    setActiveIndex((index) => index === null ? null : (index + direction + gallery.length) % gallery.length);
  };

  return (
    <div className="page gallery-page">
      <section className="page-hero page-hero--gallery">
        <div className="container">
          <p className="eyebrow">A taste of Savor</p>
          <h1>Come for the food.<br /><em>Stay for the feeling.</em></h1>
          <p>A few moments from our kitchen, our dining room, and everything in between.</p>
        </div>
      </section>

      <section className="section container gallery-grid">
        {gallery.map((image, index) => (
          <button className={`gallery-item ${image.className ?? ''}`} key={image.src} type="button" onClick={() => setActiveIndex(index)}>
            <img src={image.src} alt={image.alt} loading="lazy" />
            <span className="gallery-item__overlay">
              <span>{image.label}</span><ArrowUpRight size={20} />
            </span>
          </button>
        ))}
      </section>

      <section className="section container gallery-cta">
        <div><p className="eyebrow">See it in person</p><h2>Your new favorite corner<br />of the city.</h2></div>
        <Link to="/reservations" className="btn btn--dark">Book a table <ArrowUpRight size={18} /></Link>
      </section>

      {activeIndex !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={gallery[activeIndex].alt}>
          <button className="lightbox__close" type="button" onClick={() => setActiveIndex(null)} aria-label="Close image"><X size={24} /></button>
          <button className="lightbox__arrow lightbox__arrow--left" type="button" onClick={() => move(-1)} aria-label="Previous image"><ChevronLeft size={28} /></button>
          <img src={gallery[activeIndex].src} alt={gallery[activeIndex].alt} />
          <button className="lightbox__arrow lightbox__arrow--right" type="button" onClick={() => move(1)} aria-label="Next image"><ChevronRight size={28} /></button>
          <div className="lightbox__caption"><span>{gallery[activeIndex].label}</span><span>{activeIndex + 1} / {gallery.length}</span></div>
        </div>
      )}
    </div>
  );
}
