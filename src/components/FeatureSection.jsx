/**
 * FeatureSection - Highlights key features of the platform
 * @component
 */
function FeatureSection() {
  const features = [
    {
      icon: '📦',
      title: 'Complete Inventory',
      description: 'View all products with detailed specifications and availability',
    },
    {
      icon: '💰',
      title: 'Transparent Pricing',
      description: 'Clear, upfront pricing for all items with no hidden fees',
    },
    {
      icon: '🔒',
      title: 'Secure Ordering',
      description: 'Your business data is protected with enterprise-grade security',
    },
    {
      icon: '⚡',
      title: 'Quick Updates',
      description: 'Real-time inventory updates for accurate stock information',
    },
  ];

  return (
    <section className="features-section">
      <div className="container">
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureSection;