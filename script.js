// --- Popular Courses Data (Global for cross-page access) ---
const courses = [
    // TECHNOLOGY (3)
    {
        id: 1,
        title: "Full Stack Web Development Bootcamp",
        category: "technology",
        price: 99.00,
        image: "assets/course-dev.webp",
        duration: "8 Weeks",
        level: "Advanced",
        rating: 5.0,
        reviews: 15,
        lessons: 45,
        students: 120,
        desc: "The ultimate guide to becoming a professional full-stack developer from scratch."
    },
    {
        id: 2,
        title: "Data Science & Artificial Intelligence",
        category: "technology",
        price: 89.00,
        image: "assets/course_data.webp",
        duration: "10 Weeks",
        level: "Advanced",
        rating: 4.9,
        reviews: 42,
        lessons: 54,
        students: 210,
        desc: "Master the foundations of data science, machine learning models, and modern AI algorithms."
    },
    {
        id: 3,
        title: "Complete Mobile App Development",
        category: "technology",
        price: 95.00,
        image: "assets/course_app.webp",
        duration: "12 Weeks",
        level: "Advanced",
        rating: 5.0,
        reviews: 58,
        lessons: 60,
        students: 315,
        desc: "Build cross-platform iOS and Android apps from scratch using React Native and Flutter."
    },
    // DESIGN (3)
    {
        id: 4,
        title: "Graphic Design Masterclass for Beginners",
        category: "design",
        price: 59.00,
        image: "assets/course-design.webp",
        duration: "3 Weeks",
        level: "Beginner",
        rating: 4.8,
        reviews: 12,
        lessons: 22,
        students: 45,
        desc: "Master the principles of design and professional tools in this comprehensive masterclass."
    },
    {
        id: 5,
        title: "Advanced UX/UI Design Masterclass",
        category: "design",
        price: 79.00,
        image: "assets/course_ux.webp",
        duration: "6 Weeks",
        level: "Intermediate",
        rating: 4.8,
        reviews: 35,
        lessons: 32,
        students: 180,
        desc: "Learn wireframing, prototyping, and user psychology to build stunning digital interfaces."
    },
    {
        id: 6,
        title: "Logo Design & Brand Identity",
        category: "design",
        price: 45.00,
        image: "assets/course-design.webp",
        duration: "2 Weeks",
        level: "Beginner",
        rating: 4.7,
        reviews: 18,
        lessons: 15,
        students: 95,
        desc: "Learn to create iconic logos and build a cohesive brand identity for any business."
    },
    // BUSINESS (3)
    {
        id: 7,
        title: "Starting SEO as your Home Based Business",
        category: "business",
        price: 49.00,
        image: "assets/course-seo.webp",
        duration: "4 Weeks",
        level: "Advanced",
        rating: 4.9,
        reviews: 8,
        lessons: 13,
        students: 28,
        desc: "Learn the fundamentals of SEO to grow your professional home-based business with ease."
    },
    {
        id: 8,
        title: "Entrepreneurship: From Idea to Exit",
        category: "business",
        price: 69.00,
        image: "assets/course-seo.webp",
        duration: "5 Weeks",
        level: "Intermediate",
        rating: 4.9,
        reviews: 25,
        lessons: 30,
        students: 110,
        desc: "A comprehensive roadmap for starting, scaling, and successfully exiting your startup."
    },
    {
        id: 9,
        title: "Financial Intelligence for Managers",
        category: "business",
        price: 55.00,
        image: "assets/course-seo.webp",
        duration: "3 Weeks",
        level: "Advanced",
        rating: 4.6,
        reviews: 14,
        lessons: 18,
        students: 76,
        desc: "Master the numbers that drive business success and learn to make better financial decisions."
    },
    // MARKETING (3)
    {
        id: 10,
        title: "Social Media Marketing Strategy 2024",
        category: "marketing",
        price: 39.00,
        image: "assets/course-marketing.webp",
        duration: "2 Weeks",
        level: "Beginner",
        rating: 4.7,
        reviews: 21,
        lessons: 10,
        students: 88,
        desc: "Drive engagement and sales with the latest social media marketing strategies."
    },
    {
        id: 11,
        title: "Digital Advertising & Google Ads",
        category: "marketing",
        price: 75.00,
        image: "assets/course-marketing.webp",
        duration: "4 Weeks",
        level: "Advanced",
        rating: 4.8,
        reviews: 32,
        lessons: 28,
        students: 140,
        desc: "Master paid search marketing and learn to run high-converting Google Ads campaigns."
    },
    {
        id: 12,
        title: "Content Marketing & Copywriting",
        category: "marketing",
        price: 49.00,
        image: "assets/course-marketing.webp",
        duration: "3 Weeks",
        level: "Intermediate",
        rating: 4.7,
        reviews: 19,
        lessons: 20,
        students: 105,
        desc: "Learn to write compelling copy and build a content strategy that builds brand authority."
    },
    // PHOTOGRAPHY (3)
    {
        id: 13,
        title: "Creative Photography & Video Production",
        category: "photography",
        price: 65.00,
        image: "assets/course_photo.webp",
        duration: "4 Weeks",
        level: "Beginner",
        rating: 4.7,
        reviews: 28,
        lessons: 24,
        students: 145,
        desc: "Unlock your creative potential with professional camera techniques and video editing workflows."
    },
    {
        id: 14,
        title: "Night & Long Exposure Photography",
        category: "photography",
        price: 59.00,
        image: "assets/course_photo.webp",
        duration: "2 Weeks",
        level: "Intermediate",
        rating: 4.9,
        reviews: 12,
        lessons: 15,
        students: 68,
        desc: "Master the art of capturing stunning night landscapes and long exposure light trails."
    },
    {
        id: 15,
        title: "Portrait Photography & Lighting",
        category: "photography",
        price: 79.00,
        image: "assets/course_photo.webp",
        duration: "3 Weeks",
        level: "Advanced",
        rating: 4.8,
        reviews: 22,
        lessons: 18,
        students: 84,
        desc: "Learn professional lighting setups and posing techniques for high-end portrait work."
    }
];

// --- Global Rendering Function ---
window.renderCourses = function(data = courses.slice(0, 12)) {
    const coursesGrid = document.getElementById('courses-grid');
    if (!coursesGrid) return;
    
    coursesGrid.innerHTML = data.map(course => `
        <div class="course-card">
            <div class="course-thumb-wrap">
                <img src="${course.image}" alt="${course.title}" class="course-thumb">
                <div class="duration-badge">
                    <i class="far fa-clock"></i> ${course.duration}
                </div>
            </div>
            <div class="course-content">
                <div class="course-meta-top">
                    <span class="level-badge ${course.level.toLowerCase()}">${course.level}</span>
                    <div class="wishlist-btn"><i class="far fa-heart"></i></div>
                </div>
                <h3 class="course-title">${course.title}</h3>
                
                <div class="course-info-active">
                    <div class="main-info">
                        <div class="course-rating">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star-half-alt"></i>
                            <span class="rating-text">(${course.rating} /${course.reviews} Rating)</span>
                        </div>
                        <div class="course-price">$${course.price.toFixed(2)}</div>
                    </div>
                    <div class="hover-info">
                        <p class="course-desc">${course.desc}</p>
                        <button class="btn-add-cart" onclick="addToCart(${course.id})">
                            Add to cart <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                </div>

                <div class="course-footer-meta">
                    <span><i class="fas fa-book"></i> ${course.lessons} Lessons</span>
                    <span><i class="far fa-user"></i> ${course.students} Students</span>
                </div>
            </div>
        </div>
    `).join('');
    
    // Trigger animations if GSAP is available
    if (typeof gsap !== 'undefined') {
        gsap.from(".course-card", {
            y: 30,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            overwrite: true
        });
        
        // Refresh ScrollTrigger as new content is added
        if (typeof ScrollTrigger !== 'undefined') {
            setTimeout(() => ScrollTrigger.refresh(), 100);
        }
    }
};

window.courses = courses;

// --- App Initialization ---
function initApp() {
    console.log('App Initializing...');
    document.body.classList.add('js-enabled');
    
    // Safety Force Reveal (Ensures EVERYTHING is visible immediately)
    const revealAll = () => {
        document.querySelectorAll('.section-header, .course-card, .category-card, .partner-card, .blog-card, .footer-col, .hero-text, .hero-image, .reveal-up, .reveal-right')
            .forEach(el => { 
                el.style.opacity = '1'; 
                el.style.visibility = 'visible';
                el.style.transform = 'none';
            });
    };
    revealAll();

    // 1. Number Counter Animation (Hero)
    const animatedText = document.getElementById('animated-text');
    if (animatedText) {
        let startTime = null;
        const targetValue = 2500;
        const duration = 2000;
        function countUp(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const currentCount = Math.min(Math.floor((progress / duration) * targetValue), targetValue);
            animatedText.textContent = currentCount + '+';
            if (progress < duration) requestAnimationFrame(countUp);
        }
        requestAnimationFrame(countUp);
    }

    // 2. Mouse Parallax Effect
    const heroSection = document.querySelector('.hero-section');
    const shapes = document.querySelectorAll('.shape');
    if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            const moveX = (clientX - centerX) / 50;
            const moveY = (clientY - centerY) / 50;
            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 0.5;
                shape.style.transform = `translate(${moveX * speed}px, ${moveY * speed}px)`;
            });
        });
    }

    // 3. Dark Mode Toggle
    const themeToggleSide = document.getElementById('theme-toggle-side');
    if (themeToggleSide) {
        themeToggleSide.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            const icon = themeToggleSide.querySelector('i');
            const text = themeToggleSide.querySelector('span');
            if (icon) icon.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
            if (text) text.textContent = isDark ? 'Light' : 'Dark';
        });
    }

    // 4. Mobile Sidebar
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileSidebar = document.getElementById('mobile-sidebar');
    const sidebarBackdrop = document.getElementById('sidebar-backdrop');
    const closeSidebar = document.getElementById('close-sidebar');

    const toggleSidebar = (show) => {
        if (!mobileSidebar) return;
        mobileSidebar.classList.toggle('active', show);
        if (sidebarBackdrop) sidebarBackdrop.classList.toggle('active', show);
        if (mobileMenuBtn) mobileMenuBtn.classList.toggle('active', show);
        document.body.style.overflow = show ? 'hidden' : '';
    };

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', () => toggleSidebar(true));
    if (closeSidebar) closeSidebar.addEventListener('click', () => toggleSidebar(false));
    if (sidebarBackdrop) sidebarBackdrop.addEventListener('click', () => toggleSidebar(false));

    // 5. Sticky Navigation
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (nav) nav.classList.toggle('sticky-active', window.scrollY > 80);
    });

    // 6. Scroll Top Button
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            scrollToTopBtn.classList.toggle('show', window.scrollY > 500);
        });
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 7. Cart Logic
    const cartIcon = document.getElementById('cart-icon');
    const miniCart = document.getElementById('mini-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartBadge = document.getElementById('cart-badge');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const toastContainer = document.getElementById('toast-container');
    let cart = [];

    if (cartIcon && miniCart) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            miniCart.classList.toggle('active');
        });

        const cartClose = document.getElementById('cart-close');
        if (cartClose) {
            cartClose.addEventListener('click', (e) => {
                e.stopPropagation();
                miniCart.classList.remove('active');
            });
        }

        // Close cart when clicking outside
        document.addEventListener('click', (e) => {
            if (!miniCart.contains(e.target) && !cartIcon.contains(e.target)) {
                miniCart.classList.remove('active');
            }
        });
    }

    window.addToCart = (id) => {
        const course = courses.find(c => c.id === id);
        if (course) {
            cart.push(course);
            updateCartUI();
            showToast(`${course.title} added to cart`);
        }
    };

    window.removeFromCart = (index) => {
        cart.splice(index, 1);
        updateCartUI();
    };

    function updateCartUI() {
        if (cartBadge) cartBadge.textContent = cart.length;
        if (cartItemsContainer) {
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty</div>';
            } else {
                cartItemsContainer.innerHTML = cart.map((item, index) => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                        <div class="cart-item-info">
                            <span class="cart-item-title">${item.title}</span>
                            <span class="cart-item-price">1 x $${item.price.toFixed(2)}</span>
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${index})">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                `).join('');
            }
        }
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        if (cartSubtotal) cartSubtotal.textContent = `$${total.toFixed(2)}`;
    }

    function showToast(message) {
        if (!toastContainer) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fas fa-check-circle"></i><span class="toast-msg">${message}</span>`;
        toastContainer.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }

    // 8. Statistics Counter logic
    const statsSection = document.getElementById('stats-section');
    const counters = document.querySelectorAll('.num-counter');
    if (statsSection && counters.length > 0) {
        const animateCounter = (counter) => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const isFloat = counter.getAttribute('data-target').includes('.');
            let startTime = null;
            const updateCount = (timestamp) => {
                if (!startTime) startTime = timestamp;
                const progress = timestamp - startTime;
                const percentage = Math.min(progress / 2000, 1);
                let current = percentage * target;
                counter.textContent = isFloat ? current.toFixed(1) : Math.floor(current);
                if (percentage < 1) requestAnimationFrame(updateCount);
                else counter.textContent = isFloat ? target.toFixed(1) : target;
            };
            requestAnimationFrame(updateCount);
        };
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    counters.forEach(counter => animateCounter(counter));
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        statsObserver.observe(statsSection);
    }

    // 9. Testimonial Slider
    const slider = document.getElementById('testimonial-slider');
    if (slider) {
        let isDown = false, startX, scrollLeft;
        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            slider.classList.add('active');
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
            slider.style.scrollBehavior = 'auto';
        });
        slider.addEventListener('mouseleave', () => { isDown = false; slider.classList.remove('active'); });
        slider.addEventListener('mouseup', () => { isDown = false; slider.classList.remove('active'); slider.style.scrollBehavior = 'smooth'; });
        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2;
            slider.scrollLeft = scrollLeft - walk;
        });
    }

    // 10. Initial Course Render
    renderCourses();
    setTimeout(revealAll, 50); // Second pass after courses render

    // 11. GSAP Layout Animations
    const startAnimations = () => {
        console.log('GSAP Animations Starting...');
        if (typeof gsap !== 'undefined') {
            // Register ScrollTrigger if available
            if (typeof ScrollTrigger !== 'undefined') {
                gsap.registerPlugin(ScrollTrigger);
            }

            // --- HERO ANIMATION (Immediate) ---
            gsap.from(".hero-section .reveal-up", { 
                y: 50, 
                opacity: 0, 
                duration: 1, 
                stagger: 0.2, 
                ease: "power4.out",
                delay: 0.3
            });
            
            gsap.from(".hero-image", { 
                scale: 0.9, 
                opacity: 0, 
                duration: 1.2, 
                ease: "expo.out",
                delay: 0.5
            });

            // --- SCROLL ANIMATIONS ---
            if (typeof ScrollTrigger !== 'undefined') {
                // Ensure proper starting state for ScrollTrigger elements
                ScrollTrigger.refresh();

                // Generic Reveal Up
                gsap.utils.toArray(".reveal-up").forEach(el => {
                    gsap.from(el, {
                        scrollTrigger: {
                            trigger: el,
                            start: "top 95%",
                            toggleActions: "play none none none"
                        },
                        y: 30,
                        duration: 1,
                        ease: "power2.out",
                        overwrite: true
                    });
                });

                // Generic Reveal Right
                gsap.utils.toArray(".reveal-right").forEach(el => {
                    gsap.from(el, {
                        scrollTrigger: {
                            trigger: el,
                            start: "top 95%"
                        },
                        x: 30,
                        duration: 1,
                        ease: "power2.out",
                        overwrite: true
                    });
                });

                // Category Cards (Staggered Grid)
                gsap.from(".category-card", { 
                    scrollTrigger: {
                        trigger: ".categories-grid",
                        start: "top 90%"
                    },
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power2.out"
                });

                // Popular Courses Grid Reveal
                gsap.from(".courses-section .section-header", {
                    scrollTrigger: {
                        trigger: ".courses-section",
                        start: "top 90%"
                    },
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out"
                });

                // About Visuals (Float Effect)
                gsap.from(".about-main-img", {
                    scrollTrigger: {
                        trigger: ".about-section",
                        start: "top 85%"
                    },
                    scale: 0.95,
                    opacity: 0,
                    duration: 1.2,
                    ease: "power2.out"
                });

                gsap.from(".floating-card", {
                    scrollTrigger: {
                        trigger: ".about-section",
                        start: "top 80%"
                    },
                    y: 30,
                    opacity: 0,
                    duration: 1,
                    stagger: 0.3,
                    ease: "back.out(1.7)"
                });

                // Refresh everything
                ScrollTrigger.refresh();
            }
        }
    };

    // Run animations after a tiny delay to ensure render
    setTimeout(startAnimations, 100);
}

// Start App
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
