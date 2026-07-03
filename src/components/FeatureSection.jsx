import './components.css';

const features = [
  {
    title: 'Business-ready listings',
    description: 'Showcase clear pricing, stock, and description for every product so buyers can decide fast.',
  },
  {
    title: 'Simple inventory control',
    description: 'Manage products from one dashboard with create, edit, and remove capabilities.',
  },
  {
    title: 'Trusted buying experience',
    description: 'Provide a professional storefront that communicates quality and reliability.',
  },
];

export default function FeatureSection() {
  return (
    <section className="feature-section">
      {features.map((item) => (
        <div className="feature-card" key={item.title}>
          <div className="feature-mark">✓</div>
          <div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
