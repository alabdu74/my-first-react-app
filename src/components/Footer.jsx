import './components.css';

const title = process.env.REACT_APP_SITE_TITLE || 'Acme Product Co.';

export default function Footer() {
  return (
    <footer className="site-footer-compact">
      <div className="container footer-inner">
        <div>© {new Date().getFullYear()} {title}</div>
        <div className="small-note">Built for business owners</div>
      </div>
    </footer>
  );
}
