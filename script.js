// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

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
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        navbar.style.borderBottom = '1px solid rgba(226, 232, 240, 0.9)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
        navbar.style.borderBottom = '1px solid rgba(226, 232, 240, 0.8)';
    }
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.section-title, .about-content, .skills-grid, .projects-grid, .contact-content');
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// Form submission handling with EmailJS
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    // Initialize EmailJS with your public key
    emailjs.init("0Bv9ebZFgDB-4Pir8");
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // Prepare email template parameters
        const templateParams = {
            from_name: name,
            from_email: email,
            subject: subject,
            message: message,
            to_name: 'Deepika'
        };
        
        // Send email using EmailJS with your service ID
        emailjs.send('service_5oceiza', 'template_fue4gw7', templateParams)
            .then(function(response) {
                console.log('SUCCESS!', response.status, response.text);
                showNotification('Thank you for your message! I will get back to you soon.', 'success');
                contactForm.reset();
            }, function(error) {
                console.log('FAILED...', error);
                showNotification('Sorry, there was an error sending your message. Please try again or contact me directly via email.', 'error');
            })
            .finally(function() {
                // Reset button state
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            });
    });
}

// Notification system
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Hide notification
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add notification styles
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    .notification {
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        padding: 1rem 1.5rem;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        z-index: 10000;
        border: 1px solid #e2e8f0;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification.success {
        border-left: 4px solid #48bb78;
    }
    
    .notification.error {
        border-left: 4px solid #f56565;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
    
    .notification.success i {
        color: #48bb78;
    }
    
    .notification.error i {
        color: #f56565;
    }
`;

document.head.appendChild(notificationStyle);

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
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 50);
        }, 500);
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Skill items hover effect with progress bar animation
document.querySelectorAll('.skill-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
        this.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.15)';
        
        // Animate skill bar
        const skillBar = this.querySelector('.skill-bar');
        if (skillBar) {
            skillBar.style.transition = 'width 1.5s ease';
        }
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.05)';
    });
});

// Project cards hover effect
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-12px)';
        this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.05)';
    });
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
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

// Add active class styles to CSS
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #4c51bf !important;
        background: rgba(76, 81, 191, 0.1) !important;
    }
`;
document.head.appendChild(style);

// Loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Animate hero elements on load
    const heroElements = document.querySelectorAll('.hero-content > *');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    // Animate floating icons
    const floatingIcons = document.querySelectorAll('.floating-icons i');
    floatingIcons.forEach((icon, index) => {
        setTimeout(() => {
            icon.style.opacity = '1';
        }, 1000 + (index * 200));
    });
});

// Add loading styles
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    .hero-content > * {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    body.loaded .hero-content > * {
        opacity: 1;
        transform: translateY(0);
    }
    
    .floating-icons i {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
`;
document.head.appendChild(loadingStyle);

// Smooth reveal animation for sections
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// Add reveal animation classes
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('reveal');
    });
});

// Add reveal animation styles
const revealStyle = document.createElement('style');
revealStyle.textContent = `
    .reveal {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.8s ease;
    }
    
    .reveal.active {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(revealStyle);

// Counter animation for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        const increment = target / 50;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when stats come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
});

// Smooth scroll to top button
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'scroll-to-top';
    button.title = 'Scroll to top';
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.body.appendChild(button);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            button.classList.add('show');
        } else {
            button.classList.remove('show');
        }
    });
}

// Add scroll to top button styles
const scrollToTopStyle = document.createElement('style');
scrollToTopStyle.textContent = `
    .scroll-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    }
    
    .scroll-to-top.show {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }
    
    .scroll-to-top:hover {
        transform: translateY(-3px);
        box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
    }
`;

document.head.appendChild(scrollToTopStyle);

// Initialize scroll to top button
document.addEventListener('DOMContentLoaded', createScrollToTopButton);

// Resume functionality
function openResume() {
    // Option 1: If you have a resume file in your project folder
    // Replace 'resume.pdf' with your actual resume filename
    const resumeUrl = 'resume.pdf'; // Update this with your resume filename
    
    // Check if the resume file exists
    fetch(resumeUrl)
        .then(response => {
            if (response.ok) {
                // Resume file exists, open it in new tab
                window.open(resumeUrl, '_blank');
            } else {
                // Resume file doesn't exist, show message
                showNotification('Resume file not found. Please add your resume.pdf file to the project folder.', 'info');
            }
        })
        .catch(error => {
            // Error occurred, show message
            showNotification('Resume file not found. Please add your resume.pdf file to the project folder.', 'info');
        });
    
    // Option 2: If you want to link to an external resume (Google Drive, etc.)
    // Uncomment and update the line below:
    // window.open('https://drive.google.com/file/d/YOUR_FILE_ID/view', '_blank');
}

// Enhanced mobile menu animation
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const bars = document.querySelectorAll('.bar');
    
    hamburger.addEventListener('click', () => {
        bars.forEach((bar, index) => {
            if (hamburger.classList.contains('active')) {
                if (index === 0) bar.style.transform = 'rotate(45deg) translate(5px, 5px)';
                if (index === 1) bar.style.opacity = '0';
                if (index === 2) bar.style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            }
        });
    });
});

// Carousel functionality
let certCurrentSlide = 0;
let paperCurrentSlide = 0;

function moveCarousel(type, direction) {
    if (type === 'cert') {
        const track = document.querySelector('.certificate-carousel .carousel-track');
        const slides = document.querySelectorAll('.certificate-carousel .carousel-slide');
        const totalSlides = slides.length;
        
        certCurrentSlide += direction;
        
        if (certCurrentSlide >= totalSlides) {
            certCurrentSlide = 0;
        } else if (certCurrentSlide < 0) {
            certCurrentSlide = totalSlides - 1;
        }
        
        const offset = -certCurrentSlide * 100;
        track.style.transform = `translateX(${offset}%)`;
    } else if (type === 'paper') {
        const track = document.querySelector('.paper-certificates-carousel .carousel-track');
        const slides = document.querySelectorAll('.paper-certificates-carousel .carousel-slide');
        const totalSlides = slides.length;
        
        paperCurrentSlide += direction;
        
        if (paperCurrentSlide >= totalSlides) {
            paperCurrentSlide = 0;
        } else if (paperCurrentSlide < 0) {
            paperCurrentSlide = totalSlides - 1;
        }
        
        const offset = -paperCurrentSlide * 100;
        track.style.transform = `translateX(${offset}%)`;
    }
}

// Auto-advance carousels
function autoAdvanceCarousels() {
    moveCarousel('cert', 1);
    moveCarousel('paper', 1);
}

// Set up auto-advance for both carousels
setInterval(autoAdvanceCarousels, 5000);

// Touch/swipe support for mobile
function setupTouchCarousel(carouselSelector) {
    const carousel = document.querySelector(carouselSelector);
    if (!carousel) return;
    
    let startX = 0;
    let endX = 0;
    
    carousel.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });
    
    carousel.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        const diff = startX - endX;
        
        if (Math.abs(diff) > 50) { // Minimum swipe distance
            if (diff > 0) {
                // Swipe left - next slide
                if (carouselSelector.includes('certificate')) {
                    moveCarousel('cert', 1);
                } else {
                    moveCarousel('paper', 1);
                }
            } else {
                // Swipe right - previous slide
                if (carouselSelector.includes('certificate')) {
                    moveCarousel('cert', -1);
                } else {
                    moveCarousel('paper', -1);
                }
            }
        }
    });
}

// Initialize touch support for both carousels
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, setting up carousels...'); // Debug log
    
    // Check if certificate carousel exists
    const certCarousel = document.querySelector('.certificate-carousel');
    if (certCarousel) {
        console.log('Certificate carousel found!');
        setupTouchCarousel('.certificate-carousel');
        
        // Test the certificate carousel
        setTimeout(() => {
            console.log('Testing certificate carousel...');
            moveCarousel('cert', 1);
        }, 1000);
    } else {
        console.error('Certificate carousel NOT found!');
    }
    
    // Check if paper carousel exists
    const paperCarousel = document.querySelector('.paper-certificates-carousel');
    if (paperCarousel) {
        console.log('Paper carousel found!');
        setupTouchCarousel('.paper-certificates-carousel');
    } else {
        console.error('Paper carousel NOT found!');
    }
    
    // Log all carousel-related elements for debugging
    console.log('All carousel elements:', {
        'certificate-carousel': document.querySelector('.certificate-carousel'),
        'certificate-carousel .carousel-track': document.querySelector('.certificate-carousel .carousel-track'),
        'certificate-carousel .carousel-slide': document.querySelectorAll('.certificate-carousel .carousel-slide'),
        'paper-certificates-carousel': document.querySelector('.paper-certificates-carousel'),
        'paper-certificates-carousel .carousel-track': document.querySelector('.paper-certificates-carousel .carousel-track'),
        'paper-certificates-carousel .carousel-slide': document.querySelectorAll('.paper-certificates-carousel .carousel-slide')
    });
});
