// ============================================
// PFA Studio - Interactive Functionality
// ============================================

// ============================================
// Navigation
// ============================================
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
navToggle?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Add scrolled class to nav on scroll
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80; // Nav height
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Portfolio Filtering
// ============================================
const filterPills = document.querySelectorAll('.pill');
const workItems = document.querySelectorAll('.work-item');

filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
        // Remove active class from all pills
        filterPills.forEach(p => p.classList.remove('active'));
        // Add active class to clicked pill
        pill.classList.add('active');
        
        const filter = pill.getAttribute('data-filter');
        
        workItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.classList.remove('hidden');
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    item.classList.add('hidden');
                }, 400);
            }
        });
    });
});

// ============================================
// Testimonials Slider
// ============================================
const testimonials = document.querySelectorAll('.testimonial');
const sliderDots = document.getElementById('sliderDots');
let currentTestimonial = 0;
let testimonialInterval;

// Create dots
testimonials.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => showTestimonial(index));
    sliderDots?.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function showTestimonial(index) {
    testimonials.forEach(t => t.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    
    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
    currentTestimonial = index;
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

// Auto-rotate testimonials
function startTestimonialRotation() {
    testimonialInterval = setInterval(nextTestimonial, 5000);
}

function stopTestimonialRotation() {
    clearInterval(testimonialInterval);
}

// Start auto-rotation
if (testimonials.length > 0) {
    startTestimonialRotation();
    
    // Pause on hover
    const slider = document.querySelector('.testimonials-slider');
    slider?.addEventListener('mouseenter', stopTestimonialRotation);
    slider?.addEventListener('mouseleave', startTestimonialRotation);
}

// ============================================
// Timeline Animation (The PFA Method)
// ============================================
const timelineSteps = document.querySelectorAll('.timeline-step');
const timelineLine = document.getElementById('timelineLine');

function animateTimeline() {
    const triggerPoint = window.innerHeight * 0.75;
    
    timelineSteps.forEach((step, index) => {
        const stepTop = step.getBoundingClientRect().top;
        
        if (stepTop < triggerPoint) {
            setTimeout(() => {
                step.classList.add('visible');
            }, index * 200); // Stagger animation
        }
    });
    
    // Animate timeline line
    if (timelineSteps.length > 0) {
        const firstStep = timelineSteps[0].getBoundingClientRect().top;
        const lastStep = timelineSteps[timelineSteps.length - 1].getBoundingClientRect().top;
        
        if (firstStep < triggerPoint) {
            timelineLine?.classList.add('active');
        }
    }
}

// ============================================
// Scroll Animations
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll('.pillar-card, .work-item, .service-card, .reel-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 600ms cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
});

// Timeline animation on scroll
window.addEventListener('scroll', animateTimeline);
animateTimeline(); // Initial check

// ============================================
// Project Form
// ============================================
const projectForm = document.getElementById('projectForm');
const formSteps = document.querySelectorAll('.form-step');
const formNextButtons = document.querySelectorAll('.form-next');
const formBackButtons = document.querySelectorAll('.form-back');
const progressFill = document.getElementById('progressFill');
const currentStepDisplay = document.getElementById('currentStep');
const formSuccess = document.getElementById('formSuccess');
const budgetRange = document.getElementById('budgetRange');
const budgetValue = document.getElementById('budgetValue');

let currentFormStep = 0;
const totalSteps = formSteps.length;

// Budget range values
const budgetValues = ['$2K', '$5K', '$10K', '$20K', '$50K+'];

// Update budget display
budgetRange?.addEventListener('input', (e) => {
    const index = parseInt(e.target.value) - 1;
    budgetValue.textContent = budgetValues[index];
});

function updateFormStep(newStep) {
    // Validate current step before proceeding
    if (newStep > currentFormStep) {
        const currentStepElement = formSteps[currentFormStep];
        const inputs = currentStepElement.querySelectorAll('input[required], textarea[required], select[required]');
        
        let isValid = true;
        inputs.forEach(input => {
            if (input.type === 'radio') {
                const radioGroup = currentStepElement.querySelectorAll(`input[name="${input.name}"]`);
                const isChecked = Array.from(radioGroup).some(radio => radio.checked);
                if (!isChecked) isValid = false;
            } else if (!input.value.trim()) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            alert('Please complete all required fields before continuing.');
            return;
        }
    }
    
    // Hide current step
    formSteps[currentFormStep].classList.remove('active');
    
    // Show new step
    currentFormStep = newStep;
    formSteps[currentFormStep].classList.add('active');
    
    // Update progress
    const progress = ((currentFormStep + 1) / totalSteps) * 100;
    progressFill.style.width = `${progress}%`;
    currentStepDisplay.textContent = currentFormStep + 1;
    
    // Scroll to form
    document.getElementById('start').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Next button handlers
formNextButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (currentFormStep < totalSteps - 1) {
            updateFormStep(currentFormStep + 1);
        }
    });
});

// Back button handlers
formBackButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (currentFormStep > 0) {
            updateFormStep(currentFormStep - 1);
        }
    });
});

// Form submission
projectForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(projectForm);
    const data = Object.fromEntries(formData);
    
    // Get budget value
    const budgetIndex = parseInt(data.budget) - 1;
    data.budget = budgetValues[budgetIndex];
    
    console.log('Form submitted:', data);
    
    // In a real application, you would send this data to your backend
    // For now, we'll just show the success message
    
    // Hide form, show success
    projectForm.style.display = 'none';
    formSuccess.classList.add('active');
    
    // Simulate sending to backend
    // fetch('/api/submit-project', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(data)
    // });
});

// Reset form function
function resetForm() {
    projectForm.reset();
    projectForm.style.display = 'block';
    formSuccess.classList.remove('active');
    currentFormStep = 0;
    updateFormStep(0);
}

// Make resetForm available globally
window.resetForm = resetForm;

// ============================================
// Reel Item Hover Effects
// ============================================
const reelItems = document.querySelectorAll('.reel-item');

reelItems.forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
        const preview = item.querySelector('.reel-preview');
        
        // Add subtle animation based on index
        switch(index) {
            case 0:
                preview.style.transform = 'scale(1.02) rotate(0.5deg)';
                break;
            case 1:
                preview.style.transform = 'scale(1.02) rotate(-0.5deg)';
                break;
            case 2:
                preview.style.transform = 'scale(1.02) rotate(0.5deg)';
                break;
        }
    });
    
    item.addEventListener('mouseleave', () => {
        const preview = item.querySelector('.reel-preview');
        preview.style.transform = 'scale(1) rotate(0deg)';
    });
});

// ============================================
// Performance Optimizations
// ============================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimized scroll handler
const optimizedScrollHandler = debounce(() => {
    animateTimeline();
}, 100);

window.addEventListener('scroll', optimizedScrollHandler);

// ============================================
// Intersection Observer for Lazy Loading
// ============================================
const lazyImages = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
        }
    });
});

lazyImages.forEach(img => imageObserver.observe(img));

// ============================================
// Initialize on DOM Load
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Add loaded class to body for CSS animations
    document.body.classList.add('loaded');
    
    // Initial animations
    setTimeout(() => {
        animateTimeline();
    }, 100);
    
    // Log initialization
    console.log('PFA Studio webapp initialized');
    console.log('Design system: Luxury Dark Mode');
    console.log('Framework: Vanilla JS');
});

// ============================================
// Utility Functions
// ============================================

// Smooth reveal for sections
function revealOnScroll() {
    const reveals = document.querySelectorAll('[data-reveal]');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('revealed');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// Parallax effect for hero background logo
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroLogo = document.querySelector('.hero-bg-logo');
    
    if (heroLogo) {
        const parallaxSpeed = 0.5;
        heroLogo.style.transform = `translate(-50%, calc(-50% + ${scrolled * parallaxSpeed}px))`;
    }
});

// ============================================
// Analytics & Performance Monitoring
// ============================================

// Track page performance
window.addEventListener('load', () => {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    
    console.log(`Page load time: ${pageLoadTime}ms`);
    
    // In production, send this to your analytics service
    // analytics.track('page_load', { loadTime: pageLoadTime });
});

// Track form interactions
const formInputs = document.querySelectorAll('.form-input, .radio-option');
formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        // Track field focus in analytics
        // analytics.track('form_field_focus', { field: input.name });
    });
});

// Track CTA clicks
const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const buttonText = button.textContent.trim();
        console.log(`CTA clicked: ${buttonText}`);
        // analytics.track('cta_click', { button: buttonText });
    });
});

// ============================================
// Easter Eggs & Delightful Interactions
// ============================================

// Konami code easter egg (↑ ↑ ↓ ↓ ← → ← → B A)
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-konamiPattern.length);
    
    if (konamiCode.join('') === konamiPattern.join('')) {
        console.log('🎨 Secret unlocked! You found the designer\'s touch.');
        document.body.style.animation = 'rainbow 3s linear';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 3000);
    }
});

// Add subtle cursor trail effect on work items
let cursorTrail = [];
const maxTrailLength = 20;

document.querySelectorAll('.work-item, .service-card').forEach(item => {
    item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Create subtle glow at cursor position
        const glow = document.createElement('div');
        glow.style.position = 'absolute';
        glow.style.left = x + 'px';
        glow.style.top = y + 'px';
        glow.style.width = '100px';
        glow.style.height = '100px';
        glow.style.borderRadius = '50%';
        glow.style.background = 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)';
        glow.style.pointerEvents = 'none';
        glow.style.transform = 'translate(-50%, -50%)';
        glow.style.transition = 'opacity 0.5s';
        
        item.style.position = 'relative';
        item.appendChild(glow);
        
        setTimeout(() => {
            glow.style.opacity = '0';
            setTimeout(() => glow.remove(), 500);
        }, 100);
    });
});

console.log('%c✨ PFA Studio', 'font-size: 24px; font-weight: bold; color: #FDFDFD;');
console.log('%cDigital design, served fresh.', 'font-size: 14px; color: #A3A3A3;');
console.log('%cInterested in how this was built? Reach out at hello@pfa.studio', 'font-size: 12px; color: #666;');
