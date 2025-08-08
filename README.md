# Amit D. Godase - Personal Website

A professional personal website showcasing experience, skills, and contact information. Perfect for LinkedIn profiles and professional networking.

## Features

- **Modern Design**: Clean, professional layout with smooth animations
- **Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Content Refresh**: Integrated with Ollama for AI-powered content updates
- **Fast Loading**: Optimized for performance and SEO
- **Professional Sections**: Hero, About, Experience, Skills, and Contact

## Local Development

1. **Start the server**:
   ```bash
   python3 server.py
   ```

2. **Open in browser**: http://localhost:8000

## Content Refresh Feature

The website includes integration with Ollama for refreshing content:

1. **Install Ollama**: Download from https://ollama.ai
2. **Start Ollama**: `ollama serve`
3. **Pull a model**: `ollama pull llama2`
4. **Use refresh button**: Click the refresh button in the navigation

## Deployment Options

### Free Hosting Services

1. **Netlify** (Recommended)
   - Drag and drop deployment
   - Custom domains
   - Automatic HTTPS
   - Deploy: https://app.netlify.com/drop

2. **Vercel**
   - GitHub integration
   - Serverless functions
   - Deploy: https://vercel.com

3. **GitHub Pages**
   - Free with GitHub account
   - Custom domains available
   - Deploy via repository

4. **Surge.sh**
   - Command line deployment
   - Custom domains
   - Install: `npm install -g surge`

### Quick Netlify Deployment

1. Zip the website files (excluding server.py)
2. Go to https://app.netlify.com/drop
3. Drag and drop the zip file
4. Your site will be live instantly!

## Files Structure

```
my-profile-website/
├── index.html          # Main HTML file
├── styles.css          # Styling
├── script.js           # JavaScript functionality
├── server.py           # Local development server
├── netlify.toml        # Netlify configuration
└── README.md           # This file
```

## Customization

- **Content**: Edit the HTML in `index.html`
- **Styling**: Modify `styles.css`
- **Functionality**: Update `script.js`
- **Ollama Model**: Change model in `script.js` ContentRefresher class

## Contact

For any questions or updates, reach out via the contact section on the website.

---

Built with ❤️ for professional networking and career growth.
