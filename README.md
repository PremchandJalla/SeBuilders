# SEBuilders - Healthcare & Veterinary Construction

A modern React application for SEBuilders, showcasing healthcare and veterinary construction services with an intelligent quote generation system.

## 🚀 Live Demo

Visit the live application: [https://premchandjalla.github.io/SeBuilders](https://premchandjalla.github.io/SeBuilders)

## 📋 Features

- **Interactive Quote Generator**: Get instant project estimates using AI-powered calculations
- **Phone Verification System**: Secure lead verification with SMS OTP
- **Project Portfolio**: Showcase of completed healthcare and veterinary construction projects
- **Service Pages**: Detailed information about construction services
- **Contact System**: Multiple ways to get in touch with the team
- **Responsive Design**: Mobile-first design that works on all devices

## 🛠️ Technology Stack

- **Frontend**: React 19.2.0
- **Routing**: React Router DOM 7.9.4
- **Icons**: React Icons 5.5.0
- **Styling**: Custom CSS with modern design principles
- **Build Tool**: Create React App
- **Deployment**: GitHub Pages with automated CI/CD

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.js       # Navigation header
│   ├── Footer.js       # Site footer
│   ├── Hero.js         # Hero section
│   ├── Services.js     # Services overview
│   ├── Portfolio.js    # Project portfolio
│   ├── Chatbot.js      # AI chatbot component
│   └── ...
├── pages/              # Main application pages
│   ├── Home.js         # Landing page
│   ├── About.js        # About us page
│   ├── Services.js     # Services page
│   ├── Projects.js     # Projects showcase
│   ├── Quote.js        # Quote generator (main feature)
│   └── Contact.js      # Contact page
├── data/               # Static data
│   └── projects.js     # Project portfolio data
└── ...
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/PremchandJalla/SeBuilders.git
cd SeBuilders
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## 📦 Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run deploy` - Deploys to GitHub Pages

## 🚀 Deployment

This project is automatically deployed to GitHub Pages using GitHub Actions. Every push to the main branch triggers a new deployment.

### Manual Deployment

To manually deploy to GitHub Pages:

```bash
npm run deploy
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory for environment-specific configurations:

```env
REACT_APP_API_URL=your_api_url_here
REACT_APP_PHONE_API_KEY=your_phone_verification_api_key
```

### GitHub Pages Setup

The project is configured for GitHub Pages deployment with:
- `homepage` field in `package.json`
- GitHub Actions workflow in `.github/workflows/deploy.yml`
- Automated builds and deployments on push

## 🎨 Customization

### Adding New Projects

Edit `src/data/projects.js` to add new portfolio items:

```javascript
{
  id: 'new-project',
  title: 'Project Name',
  category: 'Healthcare Construction',
  image: '/path/to/image.jpg',
  description: 'Project description...',
  // ... other fields
}
```

### Styling

Custom styles are located in component-specific CSS files. The project uses:
- CSS custom properties for theming
- Flexbox and CSS Grid for layouts
- Mobile-first responsive design

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary to SEBuilders.

## 📞 Contact

**SEBuilders Team**
- Website: [https://premchandjalla.github.io/SeBuilders](https://premchandjalla.github.io/SeBuilders)
- Email: contact@sebuilders.com
- Phone: (555) 123-4567

## 🏆 Acknowledgments

- Built with React and modern web technologies
- Deployed using GitHub Pages
- Designed for healthcare and veterinary construction industry
