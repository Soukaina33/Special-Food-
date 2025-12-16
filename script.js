// script.js
// Menu Data
const mainCourses = [
    { name: "Roasted Chicken", price: "11.50", desc: "Slow-roasted with herbs and spices" },
    { name: "Alfredo Pasta", price: "12.55", desc: "Creamy parmesan sauce with fettuccine" },
    { name: "Creamy Truffle Pasta", price: "10.50", desc: "Black truffle infused cream sauce" },
    { name: "Veggie Stir-Fry", price: "11.55", desc: "Seasonal vegetables in ginger soy glaze" },
    { name: "Baked Salmon", price: "12.55", desc: "Atlantic salmon with lemon dill sauce" },
    { name: "Lemon Butter Salmon", price: "13.55", desc: "Pan-seared with citrus butter reduction" },
    { name: "Honey Glazed Chicken", price: "12.00", desc: "Crispy chicken with honey glaze" },
    { name: "Spicy Tuna Steak", price: "14.00", desc: "Seared tuna with chili lime sauce" },
    { name: "Pesto Cream Pasta", price: "11.00", desc: "Basil pesto with cream and pine nuts" },
    { name: "Lemon Garlic Prawns", price: "13.50", desc: "Jumbo prawns sautéed in lemon garlic butter" },
    { name: "Mushroom Alfredo Risotto", price: "10.50", desc: "Creamy arborio rice with wild mushrooms" },
    { name: "Grilled Seabass Fillet", price: "15.00", desc: "Mediterranean seabass with herb oil" }
];

const drinks = [
    { name: "Iced Tea", price: "4.50", desc: "Freshly brewed with mint and lemon" },
    { name: "Lemonade", price: "4.55", desc: "Homemade with organic lemons" },
    { name: "Tropical Mojito", price: "4.00", desc: "Mint, lime, and tropical fruits" },
    { name: "Avocado Shake", price: "6.55", desc: "Creamy avocado with honey" },
    { name: "Orange Juice", price: "4.55", desc: "Freshly squeezed Valencia oranges" },
    { name: "Vanilla Cold Brew", price: "5.50", desc: "Slow-steeped with vanilla syrup" },
    { name: "Mango Sunrise", price: "5.00", desc: "Mango, pineapple, and orange juice blend" },
    { name: "Coconut Mojito", price: "4.00", desc: "Coconut water with mint and lime" },
    { name: "Strawberry Iced Latte", price: "5.30", desc: "Espresso with strawberry milk" },
    { name: "Peach Sparkling Tea", price: "4.00", desc: "Sparkling peach green tea" },
    { name: "Blue Ocean Cooler", price: "5.20", desc: "Blue curaçao with lemonade" }
];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Populate Main Courses
    const mainGrid = document.querySelector('.menu-grid:not(.drinks-grid)');
    mainCourses.forEach(item => {
        mainGrid.appendChild(createMenuItem(item));
    });

    // Populate Drinks
    const drinksGrid = document.querySelector('.drinks-grid');
    drinks.forEach(item => {
        drinksGrid.appendChild(createMenuItem(item));
    });

    // Initialize scroll animations
    initScrollAnimations();

    // Order Button
    const orderButton = document.getElementById('orderButton');
    orderButton.addEventListener('click', function() {
        alert("Thank you for your order! We'll prepare it with care. Delivery time: 30-45 minutes.");
    });

    // Parallax effect on hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.getElementById('hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
});

// Create Menu Item Element
function createMenuItem(item) {
    const div = document.createElement('div');
    div.className = 'menu-item fade-up';
    
    div.innerHTML = `
        <div class="item-header">
            <h3 class="item-title">${item.name}</h3>
            <div class="item-price">${item.price}</div>
        </div>
        <p class="item-description">${item.desc}</p>
    `;
    
    return div;
}

// Scroll Animations
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-up, .zoom-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    fadeElements.forEach(el => observer.observe(el));
}

// Mobile menu touch improvements
document.addEventListener('touchstart', function() {}, {passive: true});

// Prevent zoom on double-tap
let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});