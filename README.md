# Live Portfolio Website

A modern, responsive portfolio website that automatically updates when you make changes to your GitHub repository. Built with HTML, CSS, and JavaScript with live GitHub integration.

## Features

- 🚀 **Live GitHub Integration** - Automatically fetches and displays your GitHub profile and projects
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🎨 **Modern Design** - Beautiful, professional UI with smooth animations
- ⚡ **Real-time Updates** - Checks for GitHub changes every 30 seconds
- 🔧 **Easy Configuration** - Simple setup with your personal information
- 📧 **Contact Form** - Ready-to-use contact form
- 🌐 **SEO Optimized** - Clean, semantic HTML structure

## Quick Setup

1. **Clone or download this repository**
2. **Update your personal information** in `script.js`:
   ```javascript
   const CONFIG = {
       githubUsername: 'your-github-username', // Replace with your GitHub username
       personalInfo: {
           name: 'Your Name',
           title: 'Your Title',
           email: 'your.email@example.com',
           // ... other personal details
       }
   };
   ```
3. **Deploy to your preferred hosting platform** (see deployment options below)

## Deployment Options

### Option 1: GitHub Pages (Free)
1. Push your code to a GitHub repository
2. Go to repository Settings → Pages
3. Select source as "Deploy from a branch"
4. Choose "main" branch and "/ (root)" folder
5. Your site will be live at `https://yourusername.github.io/repository-name`

### Option 2: Netlify (Free)
1. Drag and drop your project folder to [Netlify](https://netlify.com)
2. Or connect your GitHub repository for automatic deployments
3. Your site will be live with a custom domain

### Option 3: Vercel (Free)
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory
3. Follow the prompts to deploy

### Option 4: Firebase Hosting (Free)
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Run `firebase init hosting`
3. Run `firebase deploy`

## Configuration

### Personal Information
Update the `CONFIG` object in `script.js` with your details:

```javascript
const CONFIG = {
    githubUsername: 'your-github-username',
    personalInfo: {
        name: 'Your Name',
        title: 'Your Professional Title',
        email: 'your.email@example.com',
        phone: '+1 (555) 123-4567',
        location: 'Your City, Country',
        bio: 'Your professional bio...',
        socialLinks: {
            github: 'https://github.com/your-username',
            linkedin: 'https://linkedin.com/in/your-profile',
            twitter: 'https://twitter.com/your-handle'
        }
    }
};
```

### Update Frequency
Change how often the site checks for GitHub updates:

```javascript
updateInterval: 30000, // 30 seconds (in milliseconds)
```

### Maximum Projects
Control how many projects to display:

```javascript
maxProjects: 6 // Maximum number of projects to show
```

## Customization

### Colors
The website uses CSS custom properties for easy color customization. Main colors are defined in `styles.css`:

- Primary: `#4f46e5` (Indigo)
- Secondary: `#7c3aed` (Purple)
- Accent: `#fbbf24` (Yellow)

### Sections
You can easily add, remove, or modify sections by editing the HTML structure in `index.html`.

### Styling
All styles are in `styles.css` with clear comments and organized sections.

## How Live Updates Work

1. **GitHub API Integration**: The website fetches your GitHub profile and repository data
2. **Automatic Refresh**: Checks for updates every 30 seconds (configurable)
3. **Real-time Notifications**: Shows update indicators when new changes are detected
4. **Smart Caching**: Only updates when actual changes are detected

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance

- Optimized images and assets
- Minimal JavaScript footprint
- CSS animations for smooth interactions
- Responsive images and layouts

## Contributing

Feel free to fork this project and customize it for your needs. If you have improvements, please submit a pull request!

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you have any questions or need help with setup, please open an issue on GitHub.

---

**Made with ❤️ for developers who want a beautiful, live-updating portfolio**
