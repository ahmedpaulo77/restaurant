import { lazy, Suspense } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, MoveUpRight, Rotate3D, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { dishes } from '../data/restaurant';
import MenuCard from '../components/MenuCard';
import { asset } from '../utils/asset';

const HeroScene = lazy(() => import('../components/HeroScene'));

export default function HomePage() {
  const featured = ['savor-burger', 'truffle-pasta', 'grilled-salmon']
    .map((id) => dishes.find((dish) => dish.id === id))
    .filter((dish) => dish !== undefined);

  return (
    <>
      <section className="home-hero">
        <div className="home-hero__glow" />
        <div className="container home-hero__inner">
          <div className="home-hero__copy">
            <p className="eyebrow eyebrow--light"><span /> Modern kitchen · Cairo</p>
            <h1>Good food.<br /><em>Great moments.</em></h1>
            <p className="home-hero__lead">
              Seasonal plates, honest ingredients, and a table that always feels like home.
            </p>
            <div className="home-hero__actions">
              <Link to="/menu" className="btn btn--cream">Explore the menu <ArrowUpRight size={18} /></Link>
              <Link to="/reservations" className="btn btn--ghost-light">Book a table <ArrowRight size={18} /></Link>
            </div>
            <div className="home-hero__meta">
              <span><Sparkles size={15} /> Fresh daily</span>
              <span>Open until midnight</span>
            </div>
          </div>
          <div className="home-hero__visual">
            <div className="hero-orbit hero-orbit--one" />
            <div className="hero-orbit hero-orbit--two" />
            <Suspense fallback={<img className="hero-fallback" src={asset('images/burger.jpg')} alt="Savor burger" />}>
              <HeroScene />
            </Suspense>
            <div className="hero-dish-label">
              <span>01</span>
              <div><strong>The Savor Burger</strong><small>Our signature, reimagined</small></div>
            </div>
            <div className="hero-rotate-hint"><Rotate3D size={16} /> Drag to rotate</div>
          </div>
        </div>
        <a className="hero-scroll" href="#featured" aria-label="Scroll to featured dishes">
          <span>Scroll to discover</span><ArrowDown size={16} />
        </a>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {['Seasonal ingredients', 'Made from scratch', 'Local favorites', 'Good company', 'Seasonal ingredients', 'Made from scratch', 'Local favorites', 'Good company'].map((item, index) => (
            <span key={`${item}-${index}`}>{item}<i>✦</i></span>
          ))}
        </div>
      </div>

      <section className="section container" id="featured">
        <div className="section-heading">
          <div>
            <p className="eyebrow">From our kitchen</p>
            <h2>Meet your new <em>favorites.</em></h2>
          </div>
          <Link to="/menu" className="text-link">View the full menu <MoveUpRight size={18} /></Link>
        </div>
        <div className="menu-grid menu-grid--featured">
          {featured.map((dish) => <MenuCard key={dish.id} dish={dish} />)}
        </div>
      </section>

      <section className="story-preview">
        <div className="container story-preview__grid">
          <div className="story-preview__image">
            <img src={asset('images/interior.jpg')} alt="Warm contemporary interior of Savor restaurant" loading="lazy" />
            <span className="image-badge">A seat for every story</span>
          </div>
          <div className="story-preview__copy">
            <p className="eyebrow">More than a meal</p>
            <h2>A place to slow down<br />and <em>stay a little longer.</em></h2>
            <p>
              We believe the best meals are the ones shared. That is why every plate starts with seasonal produce,
              every recipe has a story, and every guest is treated like an old friend.
            </p>
            <div className="story-preview__stats">
              <div><strong>12+</strong><span>Local partners</span></div>
              <div><strong>48h</strong><span>Slow-fermented dough</span></div>
              <div><strong>100%</strong><span>Made in-house</span></div>
            </div>
            <Link to="/about" className="btn btn--dark">Our story <ArrowUpRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section container reservation-banner">
        <div>
          <p className="eyebrow eyebrow--light">Your table is ready</p>
          <h2>Come hungry.<br /><em>Leave happy.</em></h2>
        </div>
        <div className="reservation-banner__action">
          <p>Date night, family dinner, or just because. We saved you a seat.</p>
          <Link to="/reservations" className="btn btn--cream">Reserve your table <ArrowUpRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
