# MAPP - Modern Analytics & Product Platform

A beautiful, modern dashboard interface for product management, analytics, and e-commerce operations. Built with React, Vite, and Tailwind CSS.

## Features

- ?? **Comprehensive Dashboard** - Real-time stats and metrics at a glance
- ?? **Modern UI** - Clean, responsive design with Claude-inspired sidebar
- ?? **Product Management** - Track products, variants, and inventory
- ?? **Sales & Revenue Tracking** - Monitor performance and growth
- ?? **Analytics & Forecasting** - Sales forecasts and demand analysis
- ? **Quick Actions** - Fast access to common tasks
- ?? **Activity Feed** - Stay updated with recent changes

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Next-generation frontend tooling
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful, consistent icons
- **ESLint** - Code quality and consistency

## Project Structure

```
mapp/
??? src/
?   ??? components/
?   ?   ??? Dashboard.jsx    # Main dashboard component
?   ??? App.jsx               # Root application component
?   ??? main.jsx              # Application entry point
?   ??? index.css             # Global styles & Tailwind imports
??? public/                   # Static assets
??? index.html                # HTML template
??? package.json              # Dependencies and scripts
??? vite.config.js            # Vite configuration
??? tailwind.config.js        # Tailwind CSS configuration
??? postcss.config.js         # PostCSS configuration
??? .eslintrc.cjs             # ESLint configuration
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd mapp
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open automatically at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## Dashboard Features

### Sidebar Navigation

- **CORE Section**
  - Master Taxonomy
  - All Products
  - DCS Goals
  - Pricing & POR%
  - Inventory

- **MIRAKL Section**
  - All Products
  - POR %
  - Product Offers
  - ODE UI

- **Additional Features**
  - Sales Forecast
  - Price Analysis
  - Promotions

### Statistics Cards

Monitor key metrics:
- Products & Variants
- Total Sales & Revenue
- Demand & Growth trends

### Recent Activity

Track important events and changes in real-time.

### Quick Actions

One-click access to:
- Add Product
- View Reports
- Manage Pricing
- Sales Forecast

## Customization

### Updating User Information

Edit the user profile in `src/components/Dashboard.jsx`:

```jsx
<div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium text-xs">
  VR  // Your initials
</div>
<div className="flex-1 min-w-0">
  <p className="text-sm font-medium text-white truncate">Vignesh</p>
  <p className="text-xs text-gray-400 truncate">Ravichandran</p>
</div>
```

### Modifying Stats

Update the `stats` array in `Dashboard.jsx` to change displayed metrics.

### Styling

- Tailwind classes can be modified directly in components
- Global styles are in `src/index.css`
- Tailwind configuration: `tailwind.config.js`

## Building for Production

```bash
npm run build
```

The optimized files will be in the `dist/` directory, ready for deployment.

## Deployment

Deploy to popular platforms:

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

### GitHub Pages
```bash
npm run build
# Push the dist folder to gh-pages branch
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- UI inspiration from Claude AI interface
- Built with [Vite](https://vitejs.dev/) and [React](https://react.dev/)

---

Made with ?? for modern product management
