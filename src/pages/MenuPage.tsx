import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { categories, dishes, type DishCategory } from '../data/restaurant';
import MenuCard from '../components/MenuCard';

export default function MenuPage() {
  const [category, setCategory] = useState<DishCategory | 'All'>('All');
  const [query, setQuery] = useState('');

  const filteredDishes = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return dishes.filter((dish) => {
      const matchesCategory = category === 'All' || dish.category === category;
      const matchesQuery = !normalizedQuery || `${dish.name} ${dish.description} ${dish.ingredients.join(' ')}`
        .toLowerCase()
        .includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div className="page page--menu">
      <section className="page-hero page-hero--menu">
        <div className="container">
          <p className="eyebrow">Made fresh, every day</p>
          <h1>A little something<br /><em>for every craving.</em></h1>
          <p>From our signature burgers to slow-fermented pizzas and bright seasonal plates.</p>
        </div>
      </section>

      <section className="section container menu-section">
        <div className="menu-toolbar">
          <div className="category-tabs" role="tablist" aria-label="Menu categories">
            {(['All', ...categories] as const).map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={category === item}
                className={category === item ? 'active' : ''}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="menu-search">
            <Search size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the menu" aria-label="Search the menu" />
          </label>
        </div>
        <div className="menu-results-heading">
          <span>{filteredDishes.length} dishes</span>
          <span><SlidersHorizontal size={15} /> {category === 'All' ? 'All categories' : category}</span>
        </div>
        {filteredDishes.length > 0 ? (
          <div className="menu-grid">
            {filteredDishes.map((dish) => <MenuCard key={dish.id} dish={dish} />)}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No dishes found.</h2>
            <p>Try another search or explore a different category.</p>
            <button className="btn btn--dark" type="button" onClick={() => { setCategory('All'); setQuery(''); }}>
              Reset filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
