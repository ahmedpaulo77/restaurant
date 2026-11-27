import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { dishes, formatPrice, getDish } from '../data/restaurant';
import { useCart } from '../context/CartContext';
import MenuCard from '../components/MenuCard';

export default function DishPage() {
  const { dishId } = useParams();
  const dish = getDish(dishId);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!dish) {
    return (
      <div className="page empty-state empty-state--page">
        <h1>That dish is off the menu.</h1>
        <p>Let us show you something else delicious.</p>
        <Link to="/menu" className="btn btn--dark">Back to menu <ArrowRight size={17} /></Link>
      </div>
    );
  }

  const related = dishes.filter((item) => item.id !== dish.id && item.category === dish.category).slice(0, 3);
  const fallbackRelated = related.length >= 3 ? related : dishes.filter((item) => item.id !== dish.id).slice(0, 3);

  return (
    <div className="page dish-page">
      <div className="container dish-breadcrumb">
        <Link to="/menu"><ArrowLeft size={16} /> Back to menu</Link>
        <span>{dish.category}</span>
      </div>
      <section className="container dish-detail">
        <div className="dish-detail__image">
          <img src={dish.image} alt={dish.name} />
          {dish.tag && <span className="dish-detail__tag">{dish.tag}</span>}
        </div>
        <div className="dish-detail__content">
          <p className="eyebrow">{dish.category}</p>
          <h1>{dish.name}</h1>
          <p className="dish-detail__description">{dish.longDescription}</p>
          <div className="dish-detail__price">{formatPrice(dish.price)}</div>
          <div className="dish-detail__order">
            <div className="quantity-control quantity-control--large">
              <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity">
                <Minus size={17} />
              </button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity((value) => value + 1)} aria-label="Increase quantity">
                <Plus size={17} />
              </button>
            </div>
            <button className="btn btn--primary" type="button" onClick={() => addItem(dish.id, quantity)}>
              <ShoppingBag size={18} /> Add to order · {formatPrice(dish.price * quantity)}
            </button>
          </div>
          <div className="dish-detail__info">
            <div>
              <h3>What’s inside</h3>
              <ul className="ingredient-list">
                {dish.ingredients.map((ingredient) => <li key={ingredient}><Check size={14} /> {ingredient}</li>)}
              </ul>
            </div>
            <div>
              <h3>Good to know</h3>
              <p className="allergens">Allergens: {dish.allergens.join(', ')}</p>
              <p className="muted">Please tell our team about any allergies before ordering.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div><p className="eyebrow">Keep exploring</p><h2>You might also <em>love.</em></h2></div>
          <Link to="/menu" className="text-link">Full menu <ArrowRight size={17} /></Link>
        </div>
        <div className="menu-grid menu-grid--featured">
          {fallbackRelated.map((item) => <MenuCard key={item.id} dish={item} />)}
        </div>
      </section>
    </div>
  );
}
