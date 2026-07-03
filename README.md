# Acme Product Co. - Professional Inventory Platform

A modern, production-ready React application for managing and displaying product inventory with admin dashboard and authentication.

## Features

- **Product Catalog** - Beautiful product grid with detailed information
- **Admin Dashboard** - Full CRUD operations for product management
- **Authentication** - Secure login with password protection
- **Responsive Design** - Mobile-first approach, works on all devices
- **Professional UI** - Modern, clean interface with smooth interactions
- **Business Ready** - Error handling, loading states, and input validation

## Tech Stack

- **React 19.2.7** - Modern frontend framework
- **React Router 7.18.1** - Client-side routing
- **CSS3** - Responsive, professional styling
- **Testing Library** - Comprehensive test setup

## Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/alabdu74/my-first-react-app.git
cd my-first-react-app

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local
```

### Development

```bash
# Start development server
npm start

# Run tests
npm test

# Build for production
npm run build
```

### Configuration

Create a `.env.local` file in the project root:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:8081/api

# Authentication
REACT_APP_ADMIN_PASSWORD=your-secure-password-here

# Site Branding
REACT_APP_SITE_TITLE=Acme Product Co.
REACT_APP_SITE_TAGLINE=Professional inventory storefront for business buyers.
```

## Deployment

### Production Build

```bash
npm run build
```

Creates an optimized production build in the `build/` directory.

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

### Docker Deployment

```bash
docker build -t acme-products .
docker run -p 3000:3000 acme-products
```

## Security Best Practices

⚠️ **Important for Production:**

1. **Never commit `.env.local`** - Use environment variables in deployment
2. **Change default admin password** - Set strong password in production
3. **Use HTTPS** - Ensure all communications are encrypted
4. **Backend authentication** - Implement proper JWT/OAuth on backend
5. **CORS configuration** - Configure API CORS properly for your domain
6. **Input validation** - All inputs are validated on frontend and backend

## Project Structure

```
src/
├── components/       # Reusable React components
├── pages/           # Page components
├── assets/          # Images, logos, icons
├── api.js           # API integration layer
├── auth.js          # Authentication utilities
├── index.js         # React entry point
├── index.css        # Global styles
└── style.css        # Main stylesheet

public/
├── index.html       # HTML template
├── favicon.ico      # Browser tab icon
└── manifest.json    # PWA manifest

```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Runs app in dev mode on http://localhost:3000 |
| `npm test` | Launches test runner |
| `npm run build` | Creates optimized production build |
| `npm run eject` | ⚠️ One-way operation - exposes webpack config |

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## API Reference

### Products Endpoint

**Base URL:** `http://localhost:8081/api`

#### Get All Products
```
GET /products
```

#### Create Product
```
POST /products
Content-Type: application/json

{
  "name": "Product Name",
  "description": "Product description",
  "price": 99.99,
  "stockQuantity": 10
}
```

#### Update Product
```
PUT /products/:id
Content-Type: application/json

{
  "name": "Updated Name",
  "description": "Updated description",
  "price": 99.99,
  "stockQuantity": 10
}
```

#### Delete Product
```
DELETE /products/:id
```

## Performance Metrics

The app includes Web Vitals monitoring. Check console for metrics:

```javascript
// Logs Core Web Vitals to console
import reportWebVitals from './reportWebVitals';
reportWebVitals(console.log);
```

## Contributing

1. Create feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open Pull Request

## Troubleshooting

### API Connection Issues
- Ensure backend server is running on `http://localhost:8081`
- Check `REACT_APP_API_URL` in `.env.local`
- Verify CORS headers from backend

### Login Issues
- Verify admin password in `.env.local`
- Check browser localStorage for `isAdmin` key
- Clear cache and try again

### Build Failures
- Delete `node_modules/` and `package-lock.json`
- Run `npm install` again
- Ensure Node.js version 16+

## License

Proprietary - All rights reserved © 2024 Acme Product Co.

## Support

For issues and feature requests, please open a GitHub issue.

---

**Version:** 1.0.0  
**Last Updated:** July 2024  
**Maintained by:** Development Team