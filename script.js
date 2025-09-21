// Database Utility Functions
async function fetchPost(postId) {
    try {
        const response = await fetch(`/.netlify/functions/getPost?postId=${postId}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching post:', error);
        return null;
    }
}

// Example usage:
// Display a blog post in the UI
async function displayPost(postId) {
    const postContainer = document.getElementById('blog-post-container');
    if (!postContainer) return null;

    try {
        // Show loading state
        postContainer.innerHTML = `
            <div class="loading-spinner">
                <div class="spinner"></div>
                <p>Loading post...</p>
            </div>`;

        const post = await fetchPost(postId);
        
        if (!post) throw new Error('Post not found');
        
        console.log('Post loaded:', post);
        
        // Format the post data
        const formattedDate = post.created_at ? new Date(post.created_at).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }) : '';
        
        // Create tags HTML if tags exist
        const tagsHtml = post.tags ? `
            <div class="post-tags">
                ${post.tags.split(',').map(tag => 
                    `<span class="post-tag">${tag.trim()}</span>`
                ).join('')}
            </div>` : '';
        
        // Create the post HTML
        postContainer.innerHTML = `
            <article class="blog-post">
                <div class="post-header">
                    <h1 class="post-title">${post.title || 'Untitled Post'}</h1>
                    ${formattedDate ? `<div class="post-meta">
                        <i class="far fa-calendar-alt"></i> ${formattedDate}
                    </div>` : ''}
                </div>
                
                ${post.image_url ? `
                    <div class="post-image-container">
                        <img src="${post.image_url}" alt="${post.title || ''}" class="post-image" loading="lazy">
                        ${post.image_caption ? `<div class="image-caption">${post.image_caption}</div>` : ''}
                    </div>
                ` : ''}
                
                <div class="post-content">
                    ${post.content || '<p>No content available.</p>'}
                </div>
                
                ${tagsHtml}
                
                <div class="post-actions">
                    <button onclick="window.scrollTo({top: 0, behavior: 'smooth'})" class="btn btn-outline">
                        <i class="fas fa-arrow-up"></i> Back to Top
                    </button>
                </div>
            </article>`;
        
        // Update the URL without reloading
        const newUrl = `${window.location.pathname}?postId=${postId}`;
        window.history.pushState({ postId }, `Post ${postId}`, newUrl);
        
        // Scroll to the post
        postContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        return post;
    } catch (error) {
        console.error('Error loading post:', error);
        
        // Show error message
        postContainer.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Error Loading Post</h3>
                <p>${error.message || 'Failed to load the requested post. Please try again later.'}</p>
                <div class="error-actions">
                    <button onclick="displayPost(${postId})" class="btn btn-primary">
                        <i class="fas fa-sync-alt"></i> Try Again
                    </button>
                    <a href="${window.location.pathname}" class="btn btn-outline">
                        <i class="fas fa-arrow-left"></i> Back to Blog
                    </a>
                </div>
            </div>`;
        
        return null;
    }
}

// Test function for blog posts
function testBlogPost() {
    // You can change this ID to test with different posts
    const testPostId = 1;
    
    // Update the URL without reloading the page
    const newUrl = `${window.location.pathname}?postId=${testPostId}`;
    window.history.pushState({}, '', newUrl);
    
    // Display the post
    displayPost(testPostId);
}

// Initialize blog functionality when the page loads
document.addEventListener('DOMContentLoaded', () => {
    // Check if we're on a blog post page
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('postId');
    
    // If there's a postId in the URL, load that post
    if (postId) {
        displayPost(postId);
    }
});

// Enhanced Terminal Animation System
class ProfessionalTerminal {
    constructor() {
        this.outputElement = null;
        this.cursorElement = null;
        this.isAnimating = false;
        this.currentStep = 0;
        this.typewriterSpeed = 60;
        this.commandDelay = 1000;
        this.resultDelay = 500;
        
        this.commands = [
            {
                type: 'command',
                text: 'whoami',
                result: {
                    type: 'success',
                    content: '✓ HariKrishna Pradeep - Computer Science Engineer'
                }
            },
            {
                type: 'command',
                text: 'About Me',
                result: {
                    type: 'info',
                    content: 'Final year CS student at VTU | Passionate about technology'
                }
            },
            {
                type: 'command',
                text: 'ls skills/',
                result: {
                    type: 'multiple',
                    content: [
                        '📁 frontend/     → HTML, CSS, JavaScript, React',
                        '📁 backend/      → Node.js, Python, Database Management',
                        '📁 tools/        → Git, VS Code, Linux'
                    ]
                }
            },
            {
                type: 'command',
                text: 'git status',
                result: {
                    type: 'git',
                    content: 'On branch main\nYour portfolio is up to date.\nReady for collaboration! 🚀'
                }
            },
            {
                type: 'command',
                text: 'echo "Let\'s build something amazing together!"',
                result: {
                    type: 'highlight',
                    content: 'Let\'s build something amazing together! 💫'
                }
            }
        ];
        
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initElements());
        } else {
            this.initElements();
        }
    }
    
    initElements() {
        this.outputElement = document.getElementById('terminal-output');
        this.cursorElement = document.getElementById('terminal-cursor');
        
        if (this.outputElement) {
            this.init();
        } else {
            // Retry after a short delay
            setTimeout(() => {
                this.outputElement = document.getElementById('terminal-output');
                this.cursorElement = document.getElementById('terminal-cursor');
                if (this.outputElement) {
                    this.init();
                }
            }, 1000);
        }
    }
    
    init() {
        // Start animation when section comes into view
        this.setupIntersectionObserver();
        
        // Also start animation after a delay if section is already visible
        setTimeout(() => {
            const terminalSection = document.querySelector('.terminal-showcase');
            if (terminalSection && this.isElementInViewport(terminalSection) && !this.isAnimating) {
                this.startAnimation();
            }
        }, 2000);
    }
    
    isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    setupIntersectionObserver() {
        const terminalSection = document.querySelector('.terminal-showcase');
        if (!terminalSection) {
            console.warn('Terminal section not found');
            return;
        }
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && entry.intersectionRatio > 0.2 && !this.isAnimating) {
                    setTimeout(() => {
                        this.startAnimation();
                    }, 500);
                }
            });
        }, {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        });
        
        observer.observe(terminalSection);
    }
    
    async startAnimation() {
        if (this.isAnimating || !this.outputElement) return;
        
        console.log('Starting terminal animation');
        this.isAnimating = true;
        this.currentStep = 0;
        this.clearTerminal();
        
        try {
            for (const command of this.commands) {
                await this.executeCommand(command);
                await this.delay(this.commandDelay);
            }
        } catch (error) {
            console.error('Terminal animation error:', error);
        }
        
        this.isAnimating = false;
    }
    
    async executeCommand(command) {
        // Type the command
        const commandLine = this.createCommandLine();
        this.outputElement.appendChild(commandLine);
        
        const commandText = commandLine.querySelector('.command-text');
        await this.typeText(commandText, command.text);
        
        await this.delay(this.resultDelay);
        
        // Show the result
        const resultLine = this.createResultLine(command.result);
        this.outputElement.appendChild(resultLine);
        
        // Scroll to bottom
        this.scrollToBottom();
    }
    
    createCommandLine() {
        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = `
            <span class="terminal-prompt">harikrishna@portfolio:~$</span>
            <span class="command-text"></span>
        `;
        return line;
    }
    
    createResultLine(result) {
        const line = document.createElement('div');
        line.className = 'terminal-line';
        
        if (result.type === 'multiple') {
            const content = result.content.map(item => 
                `<div class="result-item result-${result.type}">${item}</div>`
            ).join('');
            line.innerHTML = content;
        } else {
            line.innerHTML = `<div class="result-item result-${result.type}">${result.content}</div>`;
        }
        
        return line;
    }
    
    async typeText(element, text) {
        element.textContent = '';
        
        for (let i = 0; i < text.length; i++) {
            element.textContent += text[i];
            await this.delay(this.typewriterSpeed + Math.random() * 40);
        }
    }
    
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    clearTerminal() {
        if (this.outputElement) {
            this.outputElement.innerHTML = '';
            console.log('Terminal cleared');
        }
    }
    
    scrollToBottom() {
        const terminalContent = document.querySelector('.terminal-content');
        if (terminalContent) {
            terminalContent.scrollTop = terminalContent.scrollHeight;
        }
    }
    
    // Public method to restart animation
    restart() {
        this.isAnimating = false;
        setTimeout(() => {
            this.startAnimation();
        }, 500);
    }
    
    // Manual trigger for testing
    manualStart() {
        if (!this.isAnimating) {
            this.startAnimation();
        }
    }
}

// Initialize the terminal
const professionalTerminal = new ProfessionalTerminal();

// Add click handler to terminal window for manual trigger (for testing)
document.addEventListener('DOMContentLoaded', () => {
    const terminalWindow = document.querySelector('.terminal-window');
    if (terminalWindow) {
        terminalWindow.addEventListener('click', () => {
            if (professionalTerminal && !professionalTerminal.isAnimating) {
                professionalTerminal.manualStart();
            }
        });
        
        // Add visual indicator that terminal is clickable
        terminalWindow.style.cursor = 'pointer';
        terminalWindow.title = 'Click to start terminal animation';
    }
    
    // Ensure navbar background is set on page load
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.style.backgroundColor = '#18647e';
        navbar.style.background = '#18647e';
    }
});

// Add terminal result styling
const terminalStyles = `
    .result-item {
        margin: 0.25rem 0;
        padding-left: 1rem;
        font-size: 0.95rem;
        color: #ffffff;
    }
    
    .result-success {
        color: #4ade80;
        font-weight: 500;
        text-shadow: 0 0 5px rgba(74, 222, 128, 0.3);
    }
    
    .result-info {
        color: #60a5fa;
        text-shadow: 0 0 5px rgba(96, 165, 250, 0.3);
    }
    
    .result-multiple {
        color: #22d3ee;
        font-family: monospace;
        text-shadow: 0 0 5px rgba(34, 211, 238, 0.3);
    }
    
    .result-git {
        color: #fbbf24;
        white-space: pre-line;
        text-shadow: 0 0 5px rgba(251, 191, 36, 0.3);
    }
    
    .result-highlight {
        color: #c084fc;
        font-weight: 600;
        text-shadow: 0 0 10px rgba(192, 132, 252, 0.5);
    }
    
    .command-text {
        color: #ffffff;
        text-shadow: 0 0 3px rgba(255, 255, 255, 0.3);
    }
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = terminalStyles;
document.head.appendChild(styleSheet);

// Mobile Navigation Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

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

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = '#18647e';
            navbar.style.background = '#18647e';
            navbar.style.boxShadow = '0 4px 25px rgba(24, 100, 126, 0.3), 0 2px 8px rgba(0, 0, 0, 0.1)';
            navbar.style.borderBottom = '1px solid rgba(24, 100, 126, 0.2)';
        } else {
            navbar.style.backgroundColor = '#18647e';
            navbar.style.background = '#18647e';
            navbar.style.boxShadow = '0 2px 15px rgba(24, 100, 126, 0.2), 0 1px 3px rgba(0, 0, 0, 0.06)';
            navbar.style.borderBottom = '1px solid rgba(24, 100, 126, 0.15)';
        }
    }
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Profile Image Error Handling
document.addEventListener('DOMContentLoaded', () => {
    const profileImg = document.getElementById('profile-img');
    const profilePlaceholder = document.getElementById('profile-placeholder');
    
    if (profileImg) {
        profileImg.addEventListener('error', () => {
            profileImg.style.display = 'none';
            profilePlaceholder.style.display = 'flex';
        });
        
        profileImg.addEventListener('load', () => {
            profilePlaceholder.style.display = 'none';
            profileImg.style.display = 'block';
        });
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate skill progress bars
            if (entry.target.classList.contains('skills')) {
                animateSkillBars();
            }
            
            // Animate language level bars
            if (entry.target.classList.contains('about')) {
                animateLanguageBars();
            }
        }
    });
}, observerOptions);

// Observe all sections for fade-in animation
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// Animate skill progress bars
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        if (width) {
            setTimeout(() => {
                bar.style.width = width;
            }, 300);
        }
    });
}

// Animate language level bars
function animateLanguageBars() {
    const levelBars = document.querySelectorAll('.level-bar');
    levelBars.forEach(bar => {
        const level = bar.getAttribute('data-level');
        if (level) {
            setTimeout(() => {
                bar.style.width = level;
            }, 500);
        }
    });
}

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual form handling)
        setTimeout(() => {
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
        min-width: 300px;
    `;
    
    // Add animation styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
            
            .notification-close {
                background: none;
                border: none;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                padding: 0;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: background-color 0.2s ease;
            }
            
            .notification-close:hover {
                background-color: rgba(255, 255, 255, 0.2);
            }
        `;
        document.head.appendChild(style);
    }
    
    // Add to document
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Back to top button
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
    // Show/hide back to top button
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });
    
    // Scroll to top functionality
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Project image error handling
document.addEventListener('DOMContentLoaded', () => {
    const projectImages = document.querySelectorAll('.project-img');
    projectImages.forEach(img => {
        img.addEventListener('error', () => {
            // Create a placeholder with project icon
            const placeholder = document.createElement('div');
            placeholder.style.cssText = `
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 3rem;
            `;
            placeholder.innerHTML = '<i class="fas fa-code"></i>';
            
            img.parentNode.replaceChild(placeholder, img);
        });
    });
});

// Typing effect for hero title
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

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.profile-info h1');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 80);
        }, 500);
    }
});

// Parallax effect for hero section (subtle)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const rate = scrolled * -0.2;
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Enhanced project card interactions
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
        this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    });
});

// Loading animation
window.addEventListener('load', () => {
    // Remove loading screen if it exists
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.remove();
        }, 500);
    }
    
    // Start animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            if (perfData) {
                console.log(`⚡ Page loaded in ${Math.round(perfData.loadEventEnd - perfData.loadEventStart)}ms`);
            }
        }, 0);
    });
}

// Console welcome message
console.log(`
🚀 Welcome to Hari Krishna Pradeep's Professional Portfolio!
📧 Contact: Update with your email from LinkedIn
🌐 LinkedIn: https://www.linkedin.com/in/harikrishna-pradeep-2752b3362
✨ Built with modern web technologies
`);

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in class to elements
    const elements = document.querySelectorAll('.profile-section, .about-content, .timeline-item, .education-card, .skill-category, .project-card, .certification-card');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Initialize tooltips for skill tags
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('loading');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Social link analytics (placeholder)
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('click', function() {
        const platform = this.classList[1]; // Gets the platform class (linkedin, github, etc.)
        console.log(`Social link clicked: ${platform}`);
        // Add your analytics tracking here
    });
});

// Form field enhancements
document.querySelectorAll('.form-group input, .form-group textarea').forEach(field => {
    field.addEventListener('focus', function() {
        this.parentNode.classList.add('focused');
    });
    
    field.addEventListener('blur', function() {
        if (!this.value) {
            this.parentNode.classList.remove('focused');
        }
    });
});

// Add focused styles
const formStyles = document.createElement('style');
formStyles.textContent = `
    .form-group.focused label {
        color: var(--primary-color);
        transform: translateY(-5px);
        font-size: 0.9rem;
    }
`;
document.head.appendChild(formStyles);

// 3D Card Interactions
function scrollToContact() {
    document.getElementById('contact').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Enhanced 3D Card Mouse Tracking
document.addEventListener('DOMContentLoaded', () => {
    const card3D = document.getElementById('showcase-card');
    
    if (card3D) {
        // Mouse move effect for 3D rotation
        card3D.addEventListener('mousemove', (e) => {
            const rect = card3D.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            card3D.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            
            // Apply translateZ to child elements
            const items = card3D.querySelectorAll('.card-3d-item');
            items.forEach(item => {
                const translateZ = item.getAttribute('data-translatez') || 0;
                item.style.transform = `translateZ(${translateZ}px)`;
            });
        });
        
        // Reset on mouse leave
        card3D.addEventListener('mouseleave', () => {
            card3D.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
            
            const items = card3D.querySelectorAll('.card-3d-item');
            items.forEach(item => {
                item.style.transform = 'translateZ(0px)';
            });
        });
        
        // Click animation
        card3D.addEventListener('click', () => {
            card3D.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1.02)';
            setTimeout(() => {
                card3D.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
            }, 200);
        });
    }
});

// 3D Card Entrance Animation
const card3DObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) scale(1)';
        }
    });
}, {
    threshold: 0.1
});

// Initialize 3D card entrance animation
document.addEventListener('DOMContentLoaded', () => {
    const card3D = document.getElementById('showcase-card');
    if (card3D) {
        card3D.style.opacity = '0';
        card3D.style.transform = 'translateY(50px) scale(0.9)';
        card3D.style.transition = 'opacity 1s ease, transform 1s ease';
        card3DObserver.observe(card3D);
    }
});
