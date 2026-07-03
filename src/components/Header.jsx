import { NavLink } from 'react-router-dom';
import './components.css';
import Logo from '../assets/logo.svg';

const title = process.env.REACT_APP_SITE_TITLE || 'Acme Product Co.';
const tagline = process.env.REACT_APP_SITE_TAGLINE || 'Professional inventory storefront for business buyers.';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <div className="brand-row">
          <img src={Logo} alt={`${title} logo`} className="brand-logo" />
          <div>
            <div className="brand-title">{title}</div>
            <div className="brand-subtitle">{tagline}</div>
          </div>
        </div>

        <nav className="header-nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Products
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
