import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice, restaurant } from '../data/restaurant';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { lines, count, subtotal, isOpen, closeCart, removeItem, updateQuantity, clearCart } = useCart();
  const [checkout, setCheckout] = useState(false);
  const [orderReference, setOrderReference] = useState('');

  const closeDrawer = useCallback(() => {
    setCheckout(false);
    setOrderReference('');
    closeCart();
  }, [closeCart]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [closeDrawer, isOpen]);

  const submitOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOrderReference(`SV-${Date.now().toString().slice(-6)}`);
    clearCart();
  };

  if (!isOpen) return null;

  return (
    <div className="cart-overlay" role="presentation" onMouseDown={closeDrawer}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="cart-drawer__header">
          <div>
            <p className="eyebrow">Your order</p>
            <h2 id="cart-title">The good stuff ({count})</h2>
          </div>
          <button className="icon-button" type="button" onClick={closeDrawer} aria-label="Close cart">
            <X size={22} />
          </button>
        </div>

        {orderReference ? (
          <div className="order-success">
            <span className="order-success__icon">
              <Check size={30} />
            </span>
            <h3>Order request ready.</h3>
            <p>Reference: <strong>{orderReference}</strong></p>
            <p className="muted">This is a portfolio checkout. Connect an ordering service to receive real orders.</p>
            <button className="btn btn--primary" type="button" onClick={closeDrawer}>
              Back to Savor <ArrowRight size={17} />
            </button>
          </div>
        ) : lines.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={42} strokeWidth={1.2} />
            <h3>Your table is waiting.</h3>
            <p>Add something delicious from our menu.</p>
            <Link to="/menu" className="btn btn--primary" onClick={closeDrawer}>
              Explore the menu <ArrowRight size={17} />
            </Link>
          </div>
        ) : !checkout ? (
          <>
            <div className="cart-lines">
              {lines.map(({ dish, quantity }) => (
                <article className="cart-line" key={dish.id}>
                  <img src={dish.image} alt={dish.name} />
                  <div className="cart-line__body">
                    <div className="cart-line__title">
                      <h3>{dish.name}</h3>
                      <button type="button" onClick={() => removeItem(dish.id)} aria-label={`Remove ${dish.name}`}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <span>{formatPrice(dish.price)}</span>
                    <div className="quantity-control">
                      <button type="button" onClick={() => updateQuantity(dish.id, quantity - 1)} aria-label="Decrease quantity">
                        <Minus size={14} />
                      </button>
                      <span>{quantity}</span>
                      <button type="button" onClick={() => updateQuantity(dish.id, quantity + 1)} aria-label="Increase quantity">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="cart-summary">
              <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
              <div><span>Delivery</span><strong>{formatPrice(restaurant.deliveryFee)}</strong></div>
              <div className="cart-summary__total"><span>Total</span><strong>{formatPrice(subtotal + restaurant.deliveryFee)}</strong></div>
              <button className="btn btn--primary btn--full" type="button" onClick={() => setCheckout(true)}>
                Continue to checkout <ArrowRight size={17} />
              </button>
              <p className="cart-note">Demo ordering flow · No payment is collected.</p>
            </div>
          </>
        ) : (
          <form className="checkout-form" onSubmit={submitOrder}>
            <button className="text-button" type="button" onClick={() => setCheckout(false)}>
              ← Back to your order
            </button>
            <div>
              <p className="eyebrow">Delivery details</p>
              <h3>Where should we bring it?</h3>
            </div>
            <label>
              Full name
              <input name="name" autoComplete="name" required placeholder="Your name" />
            </label>
            <label>
              Phone number
              <input name="phone" autoComplete="tel" required inputMode="tel" placeholder="01x xxx xxxx" />
            </label>
            <label>
              Delivery address
              <textarea name="address" autoComplete="street-address" required rows={3} placeholder="Street, building, floor" />
            </label>
            <label>
              Order note <span>(optional)</span>
              <textarea name="note" rows={2} placeholder="Allergies or delivery notes" />
            </label>
            <div className="checkout-form__total">
              <span>Total</span>
              <strong>{formatPrice(subtotal + restaurant.deliveryFee)}</strong>
            </div>
            <button className="btn btn--primary btn--full" type="submit">
              Place demo order <ArrowRight size={17} />
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}
