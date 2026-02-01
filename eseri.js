// EmailJS Configuration
const EMAILJS_PUBLIC_KEY = 'nggQ67tn2icI1rRoI';
const EMAILJS_SERVICE_ID = 'service_rmq1pbq';
const EMAILJS_CONTACT_TEMPLATE_ID = 'template_22caoji';
const EMAILJS_NEWSLETTER_TEMPLATE_ID = 'template_0805k3c';

// Animated Statistics
const statsData = {
    farmers: { current: 0, target: 75, duration: 2000 },
    communities: { current: 0, target: 12, duration: 2000 },
    products: { current: 0, target: 58, duration: 2000 },
    customers: { current: 0, target: 2500, duration: 2000 },
    women: { current: 0, target: 120, duration: 2000 },
    training: { current: 0, target: 45, duration: 2000 }
};

// Initialize EmailJS
(function() {
    if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'nggQ67tn2icI1rRoI') {
        emailjs.init(EMAILJS_PUBLIC_KEY);
        console.log('EmailJS initialized');
    }
})();

// Animate statistics
function animateStats() {
    const statsSection = document.getElementById('impact-stats');
    if (!statsSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                Object.keys(statsData).forEach(statId => {
                    const statElement = document.getElementById(`stat-${statId}`);
                    if (statElement) {
                        const { target, duration } = statsData[statId];
                        animateNumber(statElement, 0, target, duration);
                    }
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(statsSection);
}

function animateNumber(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value.toLocaleString();
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        }
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if (mobileMenuBtn.querySelector('i')) {
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            }
            document.body.style.overflow = '';
        });
    });
}

// Product Filtering
const filterTabs = document.querySelectorAll('.filter-tab');
const productCards = document.querySelectorAll('.product-card');

if (filterTabs.length > 0) {
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => {
                t.classList.remove('active');
                t.style.transform = 'scale(1)';
            });
            tab.classList.add('active');
            tab.style.transform = 'scale(1.05)';
            
            const filterValue = tab.getAttribute('data-filter');
            
            productCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px) scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// FAQ Accordion
const faqQuestions = document.querySelectorAll('.faq-question');

if (faqQuestions.length > 0) {
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const icon = question.querySelector('i');
            
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem && item.classList.contains('active')) {
                    item.classList.remove('active');
                    const itemAnswer = item.querySelector('.faq-answer');
                    if (itemAnswer) itemAnswer.style.maxHeight = null;
                    const itemIcon = item.querySelector('.faq-question i');
                    if (itemIcon) {
                        itemIcon.classList.remove('fa-chevron-up');
                        itemIcon.classList.add('fa-chevron-down');
                    }
                }
            });
            
            faqItem.classList.toggle('active');
            
            if (faqItem.classList.contains('active')) {
                if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
                if (icon) {
                    icon.classList.remove('fa-chevron-down');
                    icon.classList.add('fa-chevron-up');
                }
            } else {
                if (answer) answer.style.maxHeight = null;
                if (icon) {
                    icon.classList.remove('fa-chevron-up');
                    icon.classList.add('fa-chevron-down');
                }
            }
        });
    });
}

// Form validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function showFormError(fieldId, message) {
    const errorElement = document.getElementById(`${fieldId}-error`);
    if (errorElement) {
        errorElement.textContent = message;
        const inputElement = document.getElementById(fieldId);
        if (inputElement) {
            inputElement.style.borderColor = '#e74c3c';
        }
    }
}

function clearFormError(fieldId) {
    const errorElement = document.getElementById(`${fieldId}-error`);
    if (errorElement) {
        errorElement.textContent = '';
        const inputElement = document.getElementById(fieldId);
        if (inputElement) {
            inputElement.style.borderColor = '';
        }
    }
}

function showFormStatus(message, type = 'success') {
    const statusElement = document.getElementById('form-status');
    if (statusElement) {
        statusElement.textContent = message;
        statusElement.className = `form-status ${type}`;
        
        if (type === 'success') {
            setTimeout(() => {
                statusElement.textContent = '';
                statusElement.className = 'form-status';
            }, 5000);
        }
    }
}

// Show message function
function showMessage(message, type = 'success') {
    const existingMessage = document.querySelector('.message-alert');
    if (existingMessage) existingMessage.remove();
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message-alert message-${type}`;
    messageDiv.textContent = message;
    
    const closeBtn = document.createElement('button');
    closeBtn.className = 'message-close';
    closeBtn.innerHTML = '&times;';
    closeBtn.onclick = () => messageDiv.remove();
    messageDiv.appendChild(closeBtn);
    
    messageDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 9999;
        min-width: 300px;
        max-width: 400px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        display: flex;
        justify-content: space-between;
        align-items: center;
        animation: slideIn 0.3s ease;
        ${type === 'success' ? 'background-color: #2a6e3f;' : 'background-color: #e74c3c;'}
    `;
    
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        margin-left: 15px;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (messageDiv.parentNode) messageDiv.remove();
        }, 300);
    }, 5000);
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');
const blogNewsletterForm = document.querySelector('.blog-newsletter-form');

if (contactForm) {
    const inputs = contactForm.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFormError(this.id);
        });
    });
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');
        
        if (!name || !name.value.trim()) {
            showFormError('name', 'Please enter your name');
            isValid = false;
        }
        
        if (!email || !email.value.trim()) {
            showFormError('email', 'Please enter your email');
            isValid = false;
        } else if (!validateEmail(email.value)) {
            showFormError('email', 'Please enter a valid email');
            isValid = false;
        }
        
        if (!subject || !subject.value) {
            showFormError('subject', 'Please select a subject');
            isValid = false;
        }
        
        if (!message || !message.value.trim()) {
            showFormError('message', 'Please enter your message');
            isValid = false;
        } else if (message.value.trim().length < 10) {
            showFormError('message', 'Message should be at least 10 characters');
            isValid = false;
        }
        
        if (!isValid) {
            showFormStatus('Please correct the errors above', 'error');
            return;
        }
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const submitText = contactForm.querySelector('#submit-text');
        const submitSpinner = contactForm.querySelector('#submit-spinner');
        
        if (submitText) submitText.style.display = 'none';
        if (submitSpinner) submitSpinner.style.display = 'inline';
        if (submitBtn) submitBtn.disabled = true;
        
        const formData = {
            name: name.value,
            email: email.value,
            phone: document.getElementById('phone') ? document.getElementById('phone').value : 'Not provided',
            subject: subject.options[subject.selectedIndex].text,
            message: message.value,
            date: new Date().toLocaleString(),
            source: 'Contact Form'
        };
        
        if (EMAILJS_PUBLIC_KEY !== 'nggQ67tn2icI1rRoI') {
            emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_CONTACT_TEMPLATE_ID, formData)
                .then(function(response) {
                    console.log('Contact form sent!', response.status, response.text);
                    showFormStatus('Thank you! Your message has been sent.', 'success');
                    contactForm.reset();
                    showMessage('Thank you for contacting us! We will respond within 24 hours.', 'success');
                })
                .catch(function(error) {
                    console.error('Contact form failed', error);
                    showFormStatus('Sorry, there was an error. Please try again.', 'error');
                    showMessage('Message failed to send. Please try again or call us.', 'error');
                })
                .finally(function() {
                    if (submitText) submitText.style.display = 'inline';
                    if (submitSpinner) submitSpinner.style.display = 'none';
                    if (submitBtn) submitBtn.disabled = false;
                });
        } else {
            setTimeout(() => {
                showFormStatus('Thank you! Your message has been sent.', 'success');
                contactForm.reset();
                showMessage('Thank you for contacting Eseri Naturals!', 'success');
                if (submitText) submitText.style.display = 'inline';
                if (submitSpinner) submitSpinner.style.display = 'none';
                if (submitBtn) submitBtn.disabled = false;
            }, 1000);
        }
    });
    
    function validateField(field) {
        switch(field.id) {
            case 'name':
                if (!field.value.trim()) showFormError('name', 'Name is required');
                break;
            case 'email':
                if (!field.value.trim()) {
                    showFormError('email', 'Email is required');
                } else if (!validateEmail(field.value)) {
                    showFormError('email', 'Please enter a valid email');
                }
                break;
            case 'subject':
                if (!field.value) showFormError('subject', 'Please select a subject');
                break;
            case 'message':
                if (!field.value.trim()) {
                    showFormError('message', 'Message is required');
                } else if (field.value.trim().length < 10) {
                    showFormError('message', 'Message should be at least 10 characters');
                }
                break;
        }
    }
}

// Newsletter Form Submission
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        if (!emailInput) return;
        
        const email = emailInput.value;
        const submitBtn = this.querySelector('button[type="submit"]');
        if (!submitBtn) return;
        
        const originalText = submitBtn.textContent;
        
        if (!email) {
            showMessage('Please enter your email address.', 'error');
            return;
        }
        
        if (!validateEmail(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        submitBtn.textContent = 'Subscribing...';
        submitBtn.disabled = true;
        
        const formData = {
            email: email,
            date: new Date().toLocaleDateString(),
            source: 'Website Footer'
        };
        
        if (EMAILJS_PUBLIC_KEY !== 'nggQ67tn2icI1rRoI') {
            emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_NEWSLETTER_TEMPLATE_ID, formData)
                .then(function(response) {
                    console.log('Newsletter subscribed!', response.status, response.text);
                    showMessage('Thank you for subscribing to our newsletter!', 'success');
                    newsletterForm.reset();
                })
                .catch(function(error) {
                    console.error('Newsletter failed', error);
                    showMessage('Sorry, there was an error. Please try again.', 'error');
                })
                .finally(function() {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                });
        } else {
            setTimeout(() => {
                showMessage('Thank you for subscribing to Eseri Naturals newsletter!', 'success');
                newsletterForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1000);
        }
    });
}

// Add to Cart Button
const addToCartButtons = document.querySelectorAll('.btn-add-to-cart');

if (addToCartButtons.length > 0) {
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            if (!productCard) return;
            
            const productName = productCard.querySelector('h3');
            const productPrice = productCard.querySelector('.product-price');
            
            if (productName && productPrice) {
                showMessage(`Added ${productName.textContent} (${productPrice.textContent}) to cart!`, 'success');
                
                const originalText = this.textContent;
                this.textContent = 'Added!';
                this.style.backgroundColor = '#4a9e5f';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.backgroundColor = '';
                }, 1500);
            }
        });
    });
}

// Active Navigation Highlighting
const currentPage = window.location.pathname.split('/').pop();
const navLinks = document.querySelectorAll('.nav-menu a');

navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    
    if (currentPage === linkPage || (currentPage === '' && linkPage === 'index.html')) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

// Load EmailJS SDK dynamically
if (typeof emailjs === 'undefined') {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
    script.onload = function() {
        if (EMAILJS_PUBLIC_KEY && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY_HERE') {
            emailjs.init(EMAILJS_PUBLIC_KEY);
        }
    };
    document.head.appendChild(script);
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    // Animate stats
    animateStats();
    
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    document.querySelectorAll('.product-card, .value-card, .team-card, .blog-post, .community-card').forEach(el => {
        observer.observe(el);
    });
});

  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyARIXy5c5Xw2Ie9K-MLERJ-4Jm9XckNKrk",
    authDomain: "eserinaturals.firebaseapp.com",
    projectId: "eserinaturals",
    storageBucket: "eserinaturals.firebasestorage.app",
    messagingSenderId: "227073724992",
    appId: "1:227073724992:web:fd67ac540101f04d8f05a5",
    measurementId: "G-099PE57YSK"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);