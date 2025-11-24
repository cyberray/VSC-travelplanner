# Windsurf Travel 🌊✈️

A modern, responsive travel booking and planning web application built with vanilla HTML, CSS, and JavaScript.

## Features

- **🔍 Smart Search**: Search for destinations with date selection and guest options
- **🏖️ Popular Destinations**: Browse 6+ stunning travel destinations worldwide
- **📦 Travel Packages**: Choose from curated travel packages (Beach Escape, City Explorer, Adventure Seeker)
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **🎨 Modern UI**: Clean, gradient-based design with smooth animations
- **📧 Newsletter**: Subscribe to get exclusive deals and travel tips
- **⚡ Fast & Lightweight**: No heavy frameworks, pure vanilla JavaScript

## Quick Start

### Prerequisites

- Node.js (v14 or higher) - Optional, only needed if using the dev server

### Installation

1. Clone or download this repository

2. Navigate to the project directory:
```bash
cd "c:\Users\ancie\Desktop\all folders\VSC windsurf travel"
```

3. Install dependencies (optional):
```bash
npm install
```

### Running the Application

#### Option 1: Using npm (Recommended)
```bash
npm start
```
This will start a local server at `http://localhost:3000`

#### Option 2: Direct File Access
Simply open `index.html` in your web browser

## Project Structure

```
windsurf-travel/
├── index.html          # Main HTML file
├── styles.css          # Stylesheet with responsive design
├── script.js           # JavaScript for interactivity
├── package.json        # Project configuration
├── .gitignore         # Git ignore file
└── README.md          # This file
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid, Flexbox, animations
- **JavaScript (ES6+)**: Interactive features and DOM manipulation
- **Google Fonts**: Poppins font family
- **Unsplash**: High-quality destination images

## Key Components

### Navigation
- Fixed navbar with smooth scrolling
- Mobile-responsive hamburger menu
- Logo with custom SVG icon

### Hero Section
- Full-screen hero with animated gradient background
- Search form with destination, dates, and guest selection
- Animated entrance effects

### Destinations Section
- Grid layout of destination cards
- Hover effects and click interactions
- Dynamic content loading

### Packages Section
- Three pre-configured travel packages
- Feature lists and pricing
- Book now functionality

### Features Section
- Highlights of the service (Global Destinations, Best Price, etc.)
- Icon-based feature cards

### Newsletter
- Email subscription form
- Gradient background design

### Footer
- Multi-column layout with links
- Social media integration
- Copyright information

## Customization

### Adding New Destinations

Edit the `destinations` array in `script.js`:

```javascript
const destinations = [
    {
        id: 7,
        name: "Your Destination",
        description: "Amazing place description",
        price: 999,
        image: "https://your-image-url.com"
    }
];
```

### Adding New Packages

Edit the `packages` array in `script.js`:

```javascript
const packages = [
    {
        id: 4,
        name: "Your Package",
        price: 1299,
        duration: "7 Days",
        features: [
            "Feature 1",
            "Feature 2"
        ]
    }
];
```

### Changing Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #00bcd4;
    --secondary-color: #0097a7;
    --accent-color: #ff6b6b;
    --dark-color: #1a1a2e;
}
```

## Features in Detail

### Search Functionality
- Date validation (prevents past dates)
- Guest selection (1-5+)
- Form submission with notification feedback
- Auto-scroll to destinations on search

### Interactive Elements
- Clickable destination cards
- Bookable packages
- Newsletter subscription
- Smooth scroll navigation
- Scroll-to-top button
- Toast notifications

### Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lazy loading for images
- Optimized animations
- Minimal dependencies
- Fast load times

## Future Enhancements

- [ ] Backend integration for real bookings
- [ ] User authentication
- [ ] Payment gateway integration
- [ ] Advanced search filters
- [ ] Reviews and ratings system
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Booking calendar integration

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For questions or support, please reach out through the contact form on the website.

---

**Enjoy exploring the world with Windsurf Travel! 🌍**
