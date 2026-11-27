import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Camera,
  Clock3,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShoppingBag,
  ThumbsUp,
  X,
} from 'lucide-react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { restaurant } from '../data/restaurant';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer';

const copyrightYear = new Date().getFullYear();

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Our story', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export default function Layout() {
  const location = useLocation();
  const { count, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="app-shell">
      <header className={`header ${isHome ? 'header--overlay' : 'header--solid'} ${scrolled ? 'header--scrolled' : ''}`}>
        <div className="header__inner container">
          <Link to="/" className="brand" aria-label={`${restaurant.name} home`}>
            SAVOR<span>.</span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header__actions">
            <button className="cart-trigger" type="button" onClick={openCart} aria-label={`Open cart, ${count} items`}>
              <ShoppingBag size={19} />
              {count > 0 && <span>{count}</span>}
            </button>
            <Link to="/reservations" className="header__reserve">
              Book a table <ArrowUpRight size={15} />
            </Link>
          </div>
          <button
            className="mobile-toggle"
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-menu">
          <nav aria-label="Mobile navigation">
            {navigation.map((item, index) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setMobileOpen(false)}>
                <span>0{index + 1}</span> {item.label}
              </NavLink>
            ))}
            <NavLink to="/reservations" onClick={() => setMobileOpen(false)}>
              <span>06</span> Reservations
            </NavLink>
          </nav>
          <p>{restaurant.address}</p>
        </div>
      )}

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer__grid">
          <div className="footer__brand">
            <Link to="/" className="brand brand--footer">
              SAVOR<span>.</span>
            </Link>
            <p>{restaurant.tagline}</p>
            <div className="footer__socials">
              <a href={restaurant.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                <Camera size={18} />
              </a>
              <a href={restaurant.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
                <ThumbsUp size={18} />
              </a>
            </div>
          </div>
          <div>
            <p className="footer__label">Explore</p>
            {navigation.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
            <Link to="/reservations">Reservations</Link>
          </div>
          <div>
            <p className="footer__label">Visit us</p>
            <p className="footer__detail">
              <MapPin size={16} /> {restaurant.address}
            </p>
            <p className="footer__detail">
              <Clock3 size={16} /> {restaurant.hours}
            </p>
          </div>
          <div>
            <p className="footer__label">Say hello</p>
            <a className="footer__detail" href={`tel:${restaurant.phone.replace(/\s/g, '')}`}>
              <Phone size={16} /> {restaurant.phone}
            </a>
            <a className="footer__detail" href={`mailto:${restaurant.email}`}>
              <Mail size={16} /> {restaurant.email}
            </a>
          </div>
        </div>
        <div className="container footer__bottom">
          <span>© {copyrightYear} Savor. Crafted with care.</span>
          <span>Restaurant portfolio concept</span>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}
