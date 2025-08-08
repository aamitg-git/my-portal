// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Ollama Integration for Content Refresh
class ContentRefresher {
    constructor() {
        this.ollamaEndpoint = 'http://localhost:11434/api/generate';
        this.model = 'llama2'; // Default model, can be changed
        this.setupRefreshButton();
    }

    setupRefreshButton() {
        const refreshBtn = document.getElementById('refresh-content');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => this.refreshContent());
        }
    }

    async checkOllamaConnection() {
        try {
            const response = await fetch('http://localhost:11434/api/tags');
            return response.ok;
        } catch (error) {
            console.log('Ollama not available:', error);
            return false;
        }
    }

    async getAvailableModels() {
        try {
            const response = await fetch('http://localhost:11434/api/tags');
            if (response.ok) {
                const data = await response.json();
                return data.models || [];
            }
        } catch (error) {
            console.error('Error fetching models:', error);
        }
        return [];
    }

    async generateContent(prompt) {
        try {
            const response = await fetch(this.ollamaEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: this.model,
                    prompt: prompt,
                    stream: false,
                    options: {
                        temperature: 0.7,
                        max_tokens: 500
                    }
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return data.response;
        } catch (error) {
            console.error('Error generating content:', error);
            throw error;
        }
    }

    async refreshContent() {
        const refreshBtn = document.getElementById('refresh-content');
        const originalText = refreshBtn.innerHTML;
        
        // Show loading state
        refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Refreshing...';
        refreshBtn.disabled = true;

        try {
            // Check if Ollama is available
            const isOllamaAvailable = await this.checkOllamaConnection();
            
            if (!isOllamaAvailable) {
                this.showNotification('Ollama is not running. Please start Ollama service.', 'warning');
                return;
            }

            // Get available models
            const models = await this.getAvailableModels();
            if (models.length > 0) {
                this.model = models[0].name; // Use the first available model
            }

            // Generate new professional summary
            const summaryPrompt = `Based on Amit D. Godase's profile as a Cloud & Platform Engineering Leader with 15+ years of experience in DevOps, AWS, and AI tooling, write a fresh, professional summary for his personal website. Keep it concise, impactful, and highlight his expertise in cloud infrastructure, team leadership, and modern technologies. Make it sound natural and engaging for potential employers or collaborators.`;
            
            const newSummary = await this.generateContent(summaryPrompt);
            
            // Update the about section
            const aboutContent = document.querySelector('.about-content');
            if (aboutContent && newSummary) {
                aboutContent.innerHTML = `<p>${newSummary.trim()}</p>`;
                this.showNotification('Content refreshed successfully!', 'success');
            }

            // Optionally refresh hero description
            const heroDescPrompt = `Create a compelling one-line professional tagline for Amit D. Godase, a Cloud & Platform Engineering Leader specializing in AI Tooling, CI/CD, and Developer Experience. Make it LinkedIn-ready and impactful.`;
            
            const newTagline = await this.generateContent(heroDescPrompt);
            const heroDesc = document.querySelector('.hero-description');
            if (heroDesc && newTagline) {
                heroDesc.textContent = newTagline.trim();
            }

        } catch (error) {
            console.error('Error refreshing content:', error);
            this.showNotification('Failed to refresh content. Please check Ollama connection.', 'error');
        } finally {
            // Restore button state
            refreshBtn.innerHTML = originalText;
            refreshBtn.disabled = false;
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 90px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : '#ef4444'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 1001;
            animation: slideIn 0.3s ease;
            max-width: 300px;
        `;

        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            .notification-content {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 1rem;
            }
            .notification-close {
                background: none;
                border: none;
                color: white;
                font-size: 1.2rem;
                cursor: pointer;
                padding: 0;
                line-height: 1;
            }
        `;
        document.head.appendChild(style);

        // Add to page
        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);

        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => notification.remove());
    }
}

// Initialize content refresher when page loads
document.addEventListener('DOMContentLoaded', function() {
    new ContentRefresher();
});

// Add some interactive effects
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.2s ease';
    });
    
    tag.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Typing effect for hero title (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Uncomment to enable typing effect
// document.addEventListener('DOMContentLoaded', function() {
//     const heroTitle = document.querySelector('.hero-title');
//     if (heroTitle) {
//         const originalText = heroTitle.textContent;
//         typeWriter(heroTitle, originalText, 80);
//     }
// });

// Contact form enhancement (if needed later)
function initContactForm() {
    // This can be expanded to include a contact form with email functionality
    console.log('Contact form functionality can be added here');
}

// Performance optimization: Lazy load images if any are added
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize all features
document.addEventListener('DOMContentLoaded', function() {
    initLazyLoading();
    initContactForm();
    
    // Add smooth reveal animation to timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
        item.classList.add('fade-in-up');
    });
});

// Add CSS for fade-in animation
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    .fade-in-up {
        animation: fadeInUp 0.6s ease forwards;
        opacity: 0;
        transform: translateY(30px);
    }
`;
document.head.appendChild(animationStyles);
