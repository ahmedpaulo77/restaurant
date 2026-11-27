import { ArrowUpRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice, type Dish } from '../data/restaurant';
import { useCart } from '../context/CartContext';

export default function MenuCard({ dish }: { dish: Dish }) {
  const { addItem } = useCart();

  return (
    <article className="menu-card">
      <Link to={`/menu/${dish.id}`} className="menu-card__image" aria-label={`View ${dish.name}`}>
        <img src={dish.image} alt={dish.name} loading="lazy" />
        {dish.tag && <span className="menu-card__tag">{dish.tag}</span>}
        <span className="menu-card__view">
          View dish <ArrowUpRight size={15} />
        </span>
      </Link>
      <div className="menu-card__body">
        <div>
          <p className="menu-card__category">{dish.category}</p>
          <h3>
            <Link to={`/menu/${dish.id}`}>{dish.name}</Link>
          </h3>
        </div>
        <span className="menu-card__price">{formatPrice(dish.price)}</span>
      </div>
      <p className="menu-card__description">{dish.description}</p>
      <button className="menu-card__add" type="button" onClick={() => addItem(dish.id)}>
        <Plus size={16} /> Add to order
      </button>
    </article>
  );
}
