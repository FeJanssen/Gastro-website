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
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Menu Data
const menuData = {
    vorspeisen: [
        {
            name: "Bruschetta alla Nonna",
            description: "Geröstetes Brot mit frischen Tomaten, Basilikum und Knoblauch",
            price: "8,50€"
        },
        {
            name: "Antipasti Misti",
            description: "Gemischte italienische Vorspeisen mit Oliven, Käse und Schinken",
            price: "12,90€"
        },
        {
            name: "Carpaccio di Manzo",
            description: "Hauchdünnes Rindfleisch mit Rucola, Parmesan und Pinienkernen",
            price: "14,50€"
        },
        {
            name: "Vitello Tonnato",
            description: "Kalbfleisch mit Thunfischcreme und Kapern",
            price: "13,90€"
        }
    ],
    hauptgang: [
        {
            name: "Spaghetti Carbonara",
            description: "Klassische römische Pasta mit Ei, Pecorino und Guanciale",
            price: "16,50€"
        },
        {
            name: "Pizza Margherita",
            description: "Tomatensauce, Mozzarella di Bufala und frisches Basilikum",
            price: "13,90€"
        },
        {
            name: "Osso Buco alla Milanese",
            description: "Geschmorte Kalbshaxe mit Safranrisotto",
            price: "28,50€"
        },
        {
            name: "Branzino in Crosta",
            description: "Wolfsbarsch in Salzkruste mit mediteranen Kräutern",
            price: "24,90€"
        },
        {
            name: "Risotto ai Porcini",
            description: "Cremiger Risotto mit Steinpilzen und Parmesan",
            price: "18,50€"
        },
        {
            name: "Bistecca alla Fiorentina",
            description: "T-Bone Steak vom Grill mit Rosmarin und Olivenöl",
            price: "32,00€"
        }
    ],
    desserts: [
        {
            name: "Tiramisu della Casa",
            description: "Hausgemachtes Tiramisu mit Mascarpone und Espresso",
            price: "7,50€"
        },
        {
            name: "Panna Cotta ai Frutti di Bosco",
            description: "Cremige Panna Cotta mit Waldbeeren-Coulis",
            price: "6,90€"
        },
        {
            name: "Cannoli Siciliani",
            description: "Sizilianische Röllchen gefüllt mit Ricotta und Pistazien",
            price: "8,90€"
        },
        {
            name: "Gelato Misto",
            description: "Drei Kugeln hausgemachtes italienisches Eis",
            price: "5,50€"
        }
    ],
    getränke: [
        {
            name: "Chianti Classico DOCG",
            description: "Rotwein aus der Toskana, 0,75l",
            price: "28,00€"
        },
        {
            name: "Prosecco di Valdobbiadene",
            description: "Perlwein aus Venetien, 0,75l",
            price: "24,00€"
        },
        {
            name: "Acqua Panna",
            description: "Stilles Mineralwasser, 0,75l",
            price: "4,50€"
        },
        {
            name: "San Pellegrino",
            description: "Mineralwasser mit Kohlensäure, 0,75l",
            price: "4,50€"
        },
        {
            name: "Espresso",
            description: "Italienischer Espresso",
            price: "2,80€"
        },
        {
            name: "Cappuccino",
            description: "Espresso mit aufgeschäumter Milch",
            price: "3,50€"
        }
    ]
};

// Initialize Menu
function initializeMenu() {
    displayMenuItems('all');
}

// Display Menu Items
function displayMenuItems(category) {
    const menuContainer = document.getElementById('menu-items');
    menuContainer.innerHTML = '';
    
    let itemsToShow = [];
    
    if (category === 'all') {
        // Show all items
        Object.keys(menuData).forEach(cat => {
            itemsToShow = [...itemsToShow, ...menuData[cat]];
        });
    } else {
        // Show specific category
        itemsToShow = menuData[category] || [];
    }
    
    itemsToShow.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.innerHTML = `
            <h4>${item.name}</h4>
            <p>${item.description}</p>
            <div class="price">${item.price}</div>
        `;
        menuContainer.appendChild(menuItem);
    });
    
    // Add animation
    const items = menuContainer.querySelectorAll('.menu-item');
    items.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Menu Category Buttons
document.addEventListener('DOMContentLoaded', () => {
    initializeMenu();
    
    const menuButtons = document.querySelectorAll('.menu-btn');
    menuButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            menuButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            // Display corresponding menu items
            const category = button.getAttribute('data-category');
            displayMenuItems(category);
        });
    });
});

// Gallery Image Modal (simple version)
document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Simple click effect
            item.style.transform = 'scale(0.95)';
            setTimeout(() => {
                item.style.transform = 'scale(1)';
            }, 150);
        });
    });
});

// Form Validation and Submission
document.getElementById('reservation-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const date = formData.get('date');
    const time = formData.get('time');
    const guests = formData.get('guests');
    const message = formData.get('message');
    
    // Basic validation
    if (!name || !email || !phone || !date || !time || !guests) {
        alert('Bitte füllen Sie alle Pflichtfelder aus.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Bitte geben Sie eine gültige E-Mail-Adresse ein.');
        return;
    }
    
    // Date validation (not in the past)
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        alert('Bitte wählen Sie ein Datum in der Zukunft.');
        return;
    }
    
    // Show success message
    showSuccessMessage();
    
    // Reset form
    this.reset();
    
    // In a real application, you would send this data to a server
    console.log('Reservation Data:', {
        name,
        email,
        phone,
        date,
        time,
        guests,
        message
    });
});

function showSuccessMessage() {
    // Create success message element
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message show';
    successDiv.innerHTML = `
        <strong>Vielen Dank!</strong> Ihre Reservierungsanfrage wurde erfolgreich übermittelt. 
        Wir werden uns in Kürze bei Ihnen melden.
    `;
    
    // Insert before the form
    const form = document.getElementById('reservation-form');
    form.parentNode.insertBefore(successDiv, form);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature, .gallery-item, .info-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
});

// Set minimum date for reservation form to today
document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
});

// Add loading state to form submission
function addLoadingState(button) {
    button.innerHTML = 'Wird gesendet...';
    button.disabled = true;
}

function removeLoadingState(button) {
    button.innerHTML = 'Reservierung anfragen';
    button.disabled = false;
}

// Enhanced form submission with loading state
document.getElementById('reservation-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitButton = this.querySelector('.submit-btn');
    addLoadingState(submitButton);
    
    // Simulate API call delay
    setTimeout(() => {
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const date = formData.get('date');
        const time = formData.get('time');
        const guests = formData.get('guests');
        const message = formData.get('message');
        
        // Basic validation
        if (!name || !email || !phone || !date || !time || !guests) {
            alert('Bitte füllen Sie alle Pflichtfelder aus.');
            removeLoadingState(submitButton);
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Bitte geben Sie eine gültige E-Mail-Adresse ein.');
            removeLoadingState(submitButton);
            return;
        }
        
        // Date validation (not in the past)
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            alert('Bitte wählen Sie ein Datum in der Zukunft.');
            removeLoadingState(submitButton);
            return;
        }
        
        // Show success message
        showSuccessMessage();
        
        // Reset form and button
        this.reset();
        removeLoadingState(submitButton);
        
        // In a real application, you would send this data to a server
        console.log('Reservation Data:', {
            name,
            email,
            phone,
            date,
            time,
            guests,
            message
        });
    }, 1500);
});
