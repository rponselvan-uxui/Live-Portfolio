// Configuration - Update these with your GitHub username and personal details
const CONFIG = {
    githubUsername: 'ponselvan-ramanadhan', // Replace with your GitHub username
    personalInfo: {
        name: 'Ponselvan Ramanadhan',
        title: 'UI/UX Designer',
        email: 'selvanselvan93811@gmail.com',
        phone: '+91 8008752362',
        location: 'Nagari, Andhra Pradesh, India',
        bio: 'I am a passionate UI/UX designer with a strong focus on creating user-centered designs that are both beautiful and functional. I specialize in designing intuitive interfaces that enhance user experience and drive engagement.',
        socialLinks: {
            github: 'https://github.com/ponselvan-ramanadhan',
            linkedin: 'https://linkedin.com/in/ponselvan-ramanadhan',
            twitter: 'https://twitter.com/ponselvan'
        }
    },
    updateInterval: 30000, // Check for updates every 30 seconds
    maxProjects: 6 // Maximum number of projects to display
};

// GitHub API configuration
const GITHUB_API = {
    baseUrl: 'https://api.github.com',
    headers: {
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'Portfolio-Website'
    }
};

// Global state
let lastUpdateTime = null;
let isUpdating = false;

// DOM elements
const elements = {
    githubUpdateIndicator: document.getElementById('github-update-indicator'),
    profileImg: document.getElementById('profile-img'),
    githubUsername: document.getElementById('github-username'),
    githubBio: document.getElementById('github-bio'),
    repoCount: document.getElementById('repo-count'),
    followerCount: document.getElementById('follower-count'),
    projectsGrid: document.getElementById('projects-grid'),
    githubLink: document.getElementById('github-link'),
    linkedinLink: document.getElementById('linkedin-link'),
    twitterLink: document.getElementById('twitter-link'),
    contactEmail: document.getElementById('contact-email')
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    startLiveUpdates();
    initializeCustomCursor();
});

// Initialize the application
async function initializeApp() {
    try {
        showUpdateIndicator('Checking for updates...', 'updating');
        
        // Load personal information
        loadPersonalInfo();
        
        // Load GitHub data
        await loadGitHubData();
        
        // Load projects (using static data from HTML)
        // await loadProjects();
        
        hideUpdateIndicator();
        
        // Initialize animations
        initializeAnimations();
        
    } catch (error) {
        console.error('Error initializing app:', error);
        showUpdateIndicator('Error loading data', 'error');
    }
}

// Load personal information
function loadPersonalInfo() {
    const info = CONFIG.personalInfo;
    
    // Update social links
    elements.githubLink.href = info.socialLinks.github;
    elements.linkedinLink.href = info.socialLinks.linkedin;
    elements.twitterLink.href = info.socialLinks.twitter;
    
    // Update contact information
    elements.contactEmail.textContent = info.email;
    
    // Update page title
    document.title = `${info.name} - Portfolio`;
    
    // Update navigation logo
    document.querySelector('.nav-logo h2').textContent = info.name;
}

// Load GitHub user data
async function loadGitHubData() {
    try {
        const response = await fetch(`${GITHUB_API.baseUrl}/users/${CONFIG.githubUsername}`, {
            headers: GITHUB_API.headers
        });
        
        if (!response.ok) {
            throw new Error(`GitHub API error: ${response.status}`);
        }
        
        const userData = await response.json();
        
        // Update profile information
        elements.githubUsername.textContent = userData.name || userData.login;
        elements.githubBio.textContent = userData.bio || CONFIG.personalInfo.bio;
        elements.repoCount.textContent = userData.public_repos;
        elements.followerCount.textContent = userData.followers;
        
        // Update profile image
        if (userData.avatar_url) {
            elements.profileImg.src = userData.avatar_url;
            elements.profileImg.alt = `${userData.name || userData.login}'s profile picture`;
        }
        
        // Update social links with actual GitHub URL
        elements.githubLink.href = userData.html_url;
        
        lastUpdateTime = new Date();
        
    } catch (error) {
        console.error('Error loading GitHub data:', error);
        // Fallback to personal info
        elements.githubUsername.textContent = CONFIG.personalInfo.name;
        elements.githubBio.textContent = CONFIG.personalInfo.bio;
    }
}

// Load GitHub projects
async function loadProjects() {
    try {
        const response = await fetch(`${GITHUB_API.baseUrl}/users/${CONFIG.githubUsername}/repos?sort=updated&per_page=${CONFIG.maxProjects}`, {
            headers: GITHUB_API.headers
        });
        
        if (!response.ok) {
            throw new Error(`GitHub API error: ${response.status}`);
        }
        
        const repos = await response.json();
        
        // Clear loading skeletons
        elements.projectsGrid.innerHTML = '';
        
        // Filter and display projects
        const filteredRepos = repos.filter(repo => 
            !repo.fork && 
            !repo.archived && 
            repo.name !== CONFIG.githubUsername.toLowerCase() // Exclude profile README
        );
        
        if (filteredRepos.length === 0) {
            showNoProjectsMessage();
            return;
        }
        
        filteredRepos.slice(0, CONFIG.maxProjects).forEach(repo => {
            createProjectCard(repo);
        });
        
    } catch (error) {
        console.error('Error loading projects:', error);
        showErrorProjectsMessage();
    }
}

// Create project card element
function createProjectCard(repo) {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card fade-in';
    
    // Get primary language
    const language = repo.language || 'Code';
    const languageIcon = getLanguageIcon(repo.language);
    
    // Create description (use GitHub description or generate from name)
    const description = repo.description || 
        `A ${language.toLowerCase()} project showcasing modern development practices and clean code architecture.`;
    
    projectCard.innerHTML = `
        <div class="project-image">
            <i class="${languageIcon}"></i>
        </div>
        <div class="project-content">
            <h3 class="project-title">${repo.name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</h3>
            <p class="project-description">${description}</p>
            <div class="project-tech">
                <span class="tech-tag">${language}</span>
                <span class="tech-tag">${repo.stargazers_count} ⭐</span>
                <span class="tech-tag">${repo.forks_count} 🍴</span>
            </div>
            <div class="project-links">
                <a href="${repo.html_url}" class="project-link" target="_blank" rel="noopener">
                    <i class="fab fa-github"></i>
                    View Code
                </a>
                ${repo.homepage ? `
                    <a href="${repo.homepage}" class="project-link" target="_blank" rel="noopener">
                        <i class="fas fa-external-link-alt"></i>
                        Live Demo
                    </a>
                ` : ''}
            </div>
        </div>
    `;
    
    elements.projectsGrid.appendChild(projectCard);
    
    // Trigger animation
    setTimeout(() => {
        projectCard.classList.add('visible');
    }, 100);
}

// Get language icon
function getLanguageIcon(language) {
    const icons = {
        'JavaScript': 'fab fa-js-square',
        'TypeScript': 'fab fa-js-square',
        'Python': 'fab fa-python',
        'Java': 'fab fa-java',
        'C++': 'fas fa-code',
        'C#': 'fas fa-code',
        'PHP': 'fab fa-php',
        'Ruby': 'fas fa-gem',
        'Go': 'fas fa-code',
        'Rust': 'fas fa-code',
        'Swift': 'fab fa-swift',
        'Kotlin': 'fas fa-code',
        'HTML': 'fab fa-html5',
        'CSS': 'fab fa-css3-alt',
        'Vue': 'fab fa-vue',
        'React': 'fab fa-react',
        'Angular': 'fab fa-angular',
        'Node.js': 'fab fa-node-js',
        'Docker': 'fab fa-docker',
        'default': 'fas fa-code'
    };
    
    return icons[language] || icons.default;
}

// Show no projects message
function showNoProjectsMessage() {
    elements.projectsGrid.innerHTML = `
        <div class="no-projects">
            <i class="fas fa-folder-open" style="font-size: 3rem; color: #9ca3af; margin-bottom: 1rem;"></i>
            <h3>No projects found</h3>
            <p>Check back later for new projects!</p>
        </div>
    `;
}

// Show error projects message
function showErrorProjectsMessage() {
    elements.projectsGrid.innerHTML = `
        <div class="error-projects">
            <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: #ef4444; margin-bottom: 1rem;"></i>
            <h3>Unable to load projects</h3>
            <p>Please check your GitHub username configuration.</p>
        </div>
    `;
}

// Show update indicator
function showUpdateIndicator(message, type = 'updating') {
    elements.githubUpdateIndicator.textContent = message;
    elements.githubUpdateIndicator.className = `github-update-indicator show ${type}`;
}

// Hide update indicator
function hideUpdateIndicator() {
    setTimeout(() => {
        elements.githubUpdateIndicator.classList.remove('show');
    }, 2000);
}

// Check for updates
async function checkForUpdates() {
    if (isUpdating) return;
    
    try {
        isUpdating = true;
        showUpdateIndicator('Checking for updates...', 'updating');
        
        // Check if user data has been updated
        const response = await fetch(`${GITHUB_API.baseUrl}/users/${CONFIG.githubUsername}`, {
            headers: GITHUB_API.headers
        });
        
        if (!response.ok) {
            throw new Error(`GitHub API error: ${response.status}`);
        }
        
        const userData = await response.json();
        const currentUpdateTime = new Date(userData.updated_at);
        
        // Check if there are new updates
        if (!lastUpdateTime || currentUpdateTime > lastUpdateTime) {
            showUpdateIndicator('New updates found!', 'updated');
            
            // Reload data
            await loadGitHubData();
            // await loadProjects();
            
            lastUpdateTime = currentUpdateTime;
        } else {
            showUpdateIndicator('Up to date', 'updated');
        }
        
        hideUpdateIndicator();
        
    } catch (error) {
        console.error('Error checking for updates:', error);
        showUpdateIndicator('Update check failed', 'error');
        hideUpdateIndicator();
    } finally {
        isUpdating = false;
    }
}

// Start live updates
function startLiveUpdates() {
    // Check for updates immediately
    setTimeout(checkForUpdates, 5000);
    
    // Set up interval for regular updates
    setInterval(checkForUpdates, CONFIG.updateInterval);
    
    // Check for updates when page becomes visible
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            checkForUpdates();
        }
    });
}

// Setup event listeners
function setupEventListeners() {
    // Mobile navigation
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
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
    
    // Contact form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', handleNavbarScroll);
}

// Handle contact form submission
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Here you would typically send the data to a server
    // For now, we'll just show a success message
    showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
    
    // Reset form
    e.target.reset();
}

// Handle navbar scroll effect
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
}

// Initialize animations
function initializeAnimations() {
    // Enhanced Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add stagger effect for child elements
                const staggerElements = entry.target.querySelectorAll('.stagger-1, .stagger-2, .stagger-3, .stagger-4, .stagger-5, .stagger-6');
                staggerElements.forEach((el, index) => {
                    setTimeout(() => {
                        el.classList.add('visible');
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in, .rotate-in').forEach(el => {
        observer.observe(el);
    });
    
    // Initialize hero animations immediately
    setTimeout(() => {
        document.querySelectorAll('.hero .fade-in, .hero .scale-in').forEach(el => {
            el.classList.add('visible');
        });
    }, 300);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#000000' : '#333333'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        z-index: 1001;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Utility function to format dates
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Utility function to format numbers
function formatNumber(num) {
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
}

// Error handling
window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
    showNotification('An error occurred. Please refresh the page.', 'error');
});

// Custom Cursor Functionality
function initializeCustomCursor() {
    const cursor = document.getElementById('cursor');
    const cursorFollower = document.getElementById('cursor-follower');
    const cursorTrail = document.getElementById('cursor-trail');
    const cursorGlowSphere = document.getElementById('cursor-glow-sphere');
    
    if (!cursor || !cursorFollower || !cursorTrail || !cursorGlowSphere) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;
    let trailX = 0;
    let trailY = 0;
    let glowX = 0;
    let glowY = 0;
    let isAnimating = false;
    
    // Mouse move event with throttling
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Update cursor position immediately
        cursor.style.left = mouseX - 6 + 'px';
        cursor.style.top = mouseY - 6 + 'px';
        
        // Start animation loop if not already running
        if (!isAnimating) {
            isAnimating = true;
            animateFollowers();
        }
    });
    
    // Multi-layer follower animation
    function animateFollowers() {
        // Follower animation (medium speed)
        const diffX = mouseX - followerX;
        const diffY = mouseY - followerY;
        
        followerX += diffX * 0.2;
        followerY += diffY * 0.2;
        
        cursorFollower.style.left = followerX - 25 + 'px';
        cursorFollower.style.top = followerY - 25 + 'px';
        
        // Trail animation (slower speed)
        const trailDiffX = mouseX - trailX;
        const trailDiffY = mouseY - trailY;
        
        trailX += trailDiffX * 0.12;
        trailY += trailDiffY * 0.12;
        
        cursorTrail.style.left = trailX - 40 + 'px';
        cursorTrail.style.top = trailY - 40 + 'px';
        
        // Glow sphere animation (slowest speed)
        const glowDiffX = mouseX - glowX;
        const glowDiffY = mouseY - glowY;
        
        glowX += glowDiffX * 0.08;
        glowY += glowDiffY * 0.08;
        
        cursorGlowSphere.style.left = glowX - 60 + 'px';
        cursorGlowSphere.style.top = glowY - 60 + 'px';
        
        // Continue animation if there's still movement
        if (Math.abs(diffX) > 0.1 || Math.abs(diffY) > 0.1 || Math.abs(trailDiffX) > 0.1 || Math.abs(trailDiffY) > 0.1 || Math.abs(glowDiffX) > 0.1 || Math.abs(glowDiffY) > 0.1) {
            requestAnimationFrame(animateFollowers);
        } else {
            isAnimating = false;
        }
    }
    
    // Hover effects with pink glow sphere
    const hoverElements = document.querySelectorAll('a, button, .project-card, .skill-item, .nav-link, .btn, .social-link');
    
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-hover');
            cursorFollower.classList.add('cursor-follower-hover');
            cursorTrail.classList.add('cursor-trail-hover');
            cursorGlowSphere.classList.add('cursor-glow-sphere-hover');
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-hover');
            cursorFollower.classList.remove('cursor-follower-hover');
            cursorTrail.classList.remove('cursor-trail-hover');
            cursorGlowSphere.classList.remove('cursor-glow-sphere-hover');
        });
    });
    
    // Click effects with intense pink glow
    document.addEventListener('mousedown', () => {
        cursor.classList.add('cursor-click');
        cursorFollower.classList.add('cursor-follower-click');
        cursorTrail.classList.add('cursor-trail-click');
        cursorGlowSphere.classList.add('cursor-glow-sphere-click');
    });
    
    document.addEventListener('mouseup', () => {
        cursor.classList.remove('cursor-click');
        cursorFollower.classList.remove('cursor-follower-click');
        cursorTrail.classList.remove('cursor-trail-click');
        cursorGlowSphere.classList.remove('cursor-glow-sphere-click');
    });
    
    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursorFollower.style.opacity = '0';
        cursorTrail.style.opacity = '0';
        cursorGlowSphere.style.opacity = '0';
    });
    
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        cursorFollower.style.opacity = '0.7';
        cursorTrail.style.opacity = '0.4';
        cursorGlowSphere.style.opacity = '0';
    });
    
    // Initialize cursor position and visibility
    cursor.style.opacity = '1';
    cursorFollower.style.opacity = '0.7';
    cursorTrail.style.opacity = '0.4';
    cursorGlowSphere.style.opacity = '0';
    
    // Add pulsing effect to the glow sphere
    setInterval(() => {
        if (cursorGlowSphere.style.opacity !== '0') {
            const pulse = 1 + Math.sin(Date.now() * 0.005) * 0.15;
            cursorGlowSphere.style.transform = `scale(${pulse})`;
        }
    }, 16);
    
    // Add subtle rotation to the trail
    setInterval(() => {
        if (cursorTrail.style.opacity !== '0') {
            const rotation = Math.sin(Date.now() * 0.002) * 5;
            cursorTrail.style.transform = `rotate(${rotation}deg)`;
        }
    }, 16);
}

// Service Worker registration for offline support (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
