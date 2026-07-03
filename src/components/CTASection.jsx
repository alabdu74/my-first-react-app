import './components.css';

export default function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-copy">
        <p className="eyebrow">Ready to grow?</p>
        <h2>Turn your product catalog into a trusted business storefront.</h2>
        <p>We build clean listings with pricing, availability, and fast loading so your business looks sharp and professional.</p>
      </div>
      <a className="cta-button" href="mailto:sales@acmeproducts.com">
        Contact Sales
      </a>
    </section>
  );
}
