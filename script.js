// Language toggle functionality
let currentLang = 'en';

function toggleLanguage() {
    const body = document.body;
    const langBtn = document.getElementById('langBtn');
    
    if (currentLang === 'en') {
        currentLang = 'ar';
        langBtn.textContent = 'English';
        body.classList.add('rtl');
        updateContent('ar');
    } else {
        currentLang = 'en';
        langBtn.textContent = 'العربية';
        body.classList.remove('rtl');
        updateContent('en');
    }
}

function updateContent(lang) {
    // Update all elements with data-en and data-ar attributes
    const elements = document.querySelectorAll('[data-en][data-ar]');
    
    elements.forEach(element => {
        if (lang === 'en') {
            element.textContent = element.getAttribute('data-en');
        } else {
            element.textContent = element.getAttribute('data-ar');
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
}

// Smooth scroll for navigation links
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

// Add scroll animation for sections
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

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
    
    lastScroll = currentScroll;
});

// Add active state to navigation links based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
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

// All DOM-dependent code in one place
document.addEventListener('DOMContentLoaded', () => {
    // Observe all sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Menu filtering functionality
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuSections = document.querySelectorAll('.menu-category-section');
    
    console.log('Menu tabs found:', menuTabs.length);
    console.log('Menu sections found:', menuSections.length);
    
    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.getAttribute('data-category');
            console.log('Clicked category:', category);
            
            // Update active tab
            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Filter menu sections
            menuSections.forEach(section => {
                if (category === 'all') {
                    section.style.display = 'block';
                } else if (section.getAttribute('data-category') === category) {
                    section.style.display = 'block';
                } else {
                    section.style.display = 'none';
                }
            });
        });
    });
    
    // Booking form submission
    const bookingForm = document.querySelector('.booking-form');
    const bookingMessage = document.getElementById('bookingMessage');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = bookingForm.querySelector('input[type="text"]').value.trim();
            const phone = bookingForm.querySelector('input[type="tel"]').value.trim();
            const date = bookingForm.querySelector('input[type="date"]').value;
            const time = bookingForm.querySelector('input[type="time"]').value;
            const guests = bookingForm.querySelector('select').value;
            
            // Validate form
            if (!name || !phone || !date || !time || !guests) {
                showBookingMessage('error', 
                    'Please fill in all required fields.',
                    'عبي كل الخانات المطلوبة'
                );
                return;
            }
            
            // Validate date is not in the past
            const selectedDate = new Date(date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                showBookingMessage('error', 
                    'Please select a future date for your reservation.',
                    'اختر تاريخ قدام للحجز'
                );
                return;
            }
            
            // Validate phone number (basic check)
            if (phone.length < 10) {
                showBookingMessage('error', 
                    'Please enter a valid phone number.',
                    'حط رقم جوال صحيح'
                );
                return;
            }
            
            // If all validations pass, show success message
            showBookingMessage('success', 
                'Thank you for your reservation! We will contact you shortly to confirm.',
                'شكراً لك! بنتواصل معاك قريب للتأكيد'
            );
            
            // Reset form after 3 seconds
            setTimeout(() => {
                bookingForm.reset();
                bookingMessage.style.display = 'none';
                bookingMessage.className = 'booking-message';
            }, 5000);
        });
    }
    
    function showBookingMessage(type, englishText, arabicText) {
        const isArabic = currentLang === 'ar';
        bookingMessage.textContent = isArabic ? arabicText : englishText;
        bookingMessage.className = `booking-message ${type}`;
        bookingMessage.style.display = 'block';
        
        // Scroll to message
        bookingMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    // Menu item modal functionality
    const modal = document.getElementById('menuModal');
    const modalClose = document.querySelector('.modal-close');
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const itemName = item.querySelector('.item-name').textContent;
            const itemPrice = item.querySelector('.item-price').textContent;
            const itemDescription = item.querySelector('.item-description').textContent;
            const itemIngredients = item.getAttribute('data-ingredients');
            const itemAllergens = item.getAttribute('data-allergens');
            const itemServes = item.getAttribute('data-serves');
            
            // Update modal content
            document.querySelector('.modal-item-name').textContent = itemName;
            document.querySelector('.modal-price').textContent = itemPrice;
            document.querySelector('.modal-description').textContent = itemDescription;
            
            // Build ingredients text with serving size
            let ingredientsText = itemIngredients;
            if (itemServes) {
                ingredientsText += ` • Serves ${itemServes}`;
            }
            document.querySelector('.modal-ingredients').textContent = ingredientsText;
            
            // Show allergen info
            const allergenElement = document.querySelector('.modal-allergens');
            if (itemAllergens && itemAllergens !== 'None') {
                allergenElement.innerHTML = `<strong>⚠️ Allergens:</strong> ${itemAllergens}`;
                allergenElement.style.display = 'block';
            } else {
                allergenElement.style.display = 'none';
            }
            
            // Show modal
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close modal when clicking close button
    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});
