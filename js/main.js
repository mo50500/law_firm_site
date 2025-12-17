// Function to update active navigation link
function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 150; // Adjust offset for better accuracy
    const sections = document.querySelectorAll('section[id]');
    
    // Check if we're at the top of the page
    if (window.scrollY < 100) {
        document.querySelectorAll('.nav__link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector('.nav__link[data-section="home"]')?.classList.add('active');
        return;
    }
    
    // Check each section
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    // Update active class on nav links
    document.querySelectorAll('.nav__link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === currentSection) {
            link.classList.add('active');
        }
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        
        // For #top (home) link
        if (targetId === '#top') {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            // Update active class
            document.querySelectorAll('.nav__link').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
            
            // Close mobile menu if open
            const nav = document.querySelector('.nav');
            if (nav.classList.contains('active')) {
                document.querySelector('.nav-toggle').click();
            }
            return;
        }
        
        // For other section links
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100, // Adjust for fixed header
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const nav = document.querySelector('.nav');
                if (nav.classList.contains('active')) {
                    document.querySelector('.nav-toggle').click();
                }
                
                // Update active class after a short delay to account for smooth scrolling
                setTimeout(updateActiveNavLink, 500);
            }
        }
    });
});

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.nav');
    
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            navToggle.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });
    }
    
    // Close mobile menu when clicking on a nav link
    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    });
});

// Add fixed header on scroll and update active nav link
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Update active nav link on scroll
    updateActiveNavLink();
});

// Set initial active state
document.addEventListener('DOMContentLoaded', () => {
    // Set home as active by default if at the top of the page
    if (window.scrollY < 100) {
        const homeLink = document.querySelector('.nav__link[data-section="home"]');
        if (homeLink) homeLink.classList.add('active');
    }
});
