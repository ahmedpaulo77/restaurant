import { ArrowUpRight, Heart, Leaf, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { asset } from '../utils/asset';

const values = [
  {
    icon: Leaf,
    title: 'Seasonal first',
    text: 'We cook with what is at its best, working closely with local growers and suppliers.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Made from scratch',
    text: 'Our sauces, breads, and desserts are prepared in-house every single day.',
  },
  {
    icon: Heart,
    title: 'Hospitality, always',
    text: 'Thoughtful service, honest recommendations, and a warm welcome for everyone.',
  },
];

export default function AboutPage() {
  return (
    <div className="page about-page">
      <section className="about-hero">
        <div className="container about-hero__grid">
          <div>
            <p className="eyebrow eyebrow--light">Our story</p>
            <h1>Built around<br /><em>the table.</em></h1>
            <p>Good food has a way of bringing people together. We built Savor to make that happen more often.</p>
            <Link to="/reservations" className="btn btn--cream">Join our table <ArrowUpRight size={18} /></Link>
          </div>
          <div className="about-hero__image">
            <img src={asset('images/interior.jpg')} alt="The dining room at Savor" />
          </div>
        </div>
      </section>

      <section className="section container about-intro">
        <div>
          <p className="eyebrow">How it started</p>
          <h2>One simple idea:<br /><em>feed people well.</em></h2>
        </div>
        <div className="about-intro__copy">
          <p>
            Savor began with a belief that a restaurant should feel like more than a stop between plans.
            It should be the place you return to, the table where stories are shared, and the kitchen that
            remembers how you like your coffee.
          </p>
          <p>
            Our menu moves with the seasons, but the feeling stays the same: generous plates, familiar flavors,
            and just enough surprise to make you want to come back.
          </p>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <div className="section-heading section-heading--center">
            <div><p className="eyebrow">What we care about</p><h2>The ingredients of <em>Savor.</em></h2></div>
          </div>
          <div className="values-grid">
            {values.map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <span><Icon size={26} strokeWidth={1.5} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container chef-section">
        <div className="chef-section__image">
          <img src={asset('images/chef.jpg')} alt="Chef preparing fresh ingredients in the Savor kitchen" loading="lazy" />
          <span className="image-badge">The heart of our kitchen</span>
        </div>
        <div>
          <p className="eyebrow">Meet the chef</p>
          <h2>Curiosity in every<br /><em>plate.</em></h2>
          <p>
            Chef Omar’s cooking is rooted in the food he grew up with and shaped by years of exploring new techniques.
            The result is a menu that feels both comforting and exciting.
          </p>
          <blockquote>“The best dish is the one that makes you want to share it.”</blockquote>
          <span className="chef-signature">Omar · Executive Chef</span>
        </div>
      </section>
    </div>
  );
}
