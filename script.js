/* 
    Vicky Studio Photography - Interactive Scripts
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Loader Removal
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 1500);
    });

    // 2. Sticky Navbar & Active Highlighting
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky logic
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }

        // Active link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 3. Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('mobile-active');
        // Hamburger animation
        hamburger.classList.toggle('open');
    });

    // 4. Scroll Reveal Animation (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // 5. Stats Counter Animation
    const stats = document.querySelectorAll('.stat-number');
    let started = false;

    const startCounters = () => {
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const increment = target / 100;
            let current = 0;

            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    stat.innerText = Math.ceil(current) + (target > 100 ? '+' : '');
                    setTimeout(updateCounter, 20);
                } else {
                    stat.innerText = target + (target > 100 ? '+' : '');
                }
            };
            updateCounter();
        });
    };

    const statsSection = document.getElementById('stats');
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !started) {
            startCounters();
            started = true;
        }
    });
    statsObserver.observe(statsSection);

    // 6. Portfolio Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                    setTimeout(() => item.style.opacity = '1', 10);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => item.style.display = 'none', 300);
                }
            });
        });
    });

    // 7. Lightbox Preview
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.querySelector('img').getAttribute('src');
            lightboxImg.setAttribute('src', imgSrc);
            lightbox.style.display = 'flex';
        });
    });

    // 8. Passport Price Calculator
    const passportCopies = document.getElementById('passportCopies');
    const urgentDelivery = document.getElementById('urgentDelivery');
    const passportPriceText = document.getElementById('passportPrice');

    const calculatePassportPrice = () => {
        const basePricePer8 = 150;
        const copies = parseInt(passportCopies.value);
        let totalPrice = (copies / 8) * basePricePer8;
        
        if (urgentDelivery.checked) {
            totalPrice += 50;
        }
        
        passportPriceText.innerText = `₹${totalPrice}`;
    };

    passportCopies?.addEventListener('input', calculatePassportPrice);
    urgentDelivery?.addEventListener('change', calculatePassportPrice);

    // 9. Booking Form Validation & Success Modal
    const bookingForm = document.getElementById('bookingForm');
    const successModal = document.getElementById('successModal');

    bookingForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Basic validation check
        const name = document.getElementById('bookingName').value;
        const phone = document.getElementById('bookingPhone').value;
        const email = document.getElementById('bookingEmail').value;

        if (name.length < 3) {
            alert('Please enter a valid name.');
            return;
        }

        if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
            alert('Please enter a valid 10-digit phone number.');
            return;
        }

        // Show Success Modal
        successModal.style.display = 'flex';
        bookingForm.reset();
    });

    // 10. Auth Logic (localStorage Demo)
    const loginBtn = document.getElementById('loginBtn');
    const authModal = document.getElementById('authModal');
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');
    const loginFormContainer = document.getElementById('loginFormContainer');
    const registerFormContainer = document.getElementById('registerFormContainer');
    
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    loginBtn?.addEventListener('click', () => authModal.style.display = 'flex');

    showRegister?.addEventListener('click', () => {
        loginFormContainer.style.display = 'none';
        registerFormContainer.style.display = 'block';
    });

    showLogin?.addEventListener('click', () => {
        registerFormContainer.style.display = 'none';
        loginFormContainer.style.display = 'block';
    });

    // Register Demo
    registerForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('regEmail').value;
        const pass = document.getElementById('regPassword').value;
        const confirm = document.getElementById('regConfirm').value;

        if (pass !== confirm) {
            alert('Passwords do not match!');
            return;
        }

        localStorage.setItem('user_' + email, pass);
        alert('Registration Successful! Please login.');
        showLogin.click();
    });

    // Login Demo
    loginForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const pass = document.getElementById('loginPassword').value;

        const storedPass = localStorage.getItem('user_' + email);
        if (storedPass === pass) {
            alert('Login Successful!');
            loginBtn.innerText = 'Logout';
            authModal.style.display = 'none';
        } else {
            alert('Invalid credentials.');
        }
    });

    // Close Modals
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.modal').forEach(modal => modal.style.display = 'none');
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });

    // Password Toggle
    document.querySelector('.toggle-password')?.addEventListener('click', function() {
        const input = document.getElementById('loginPassword');
        if (input.type === 'password') {
            input.type = 'text';
            this.classList.replace('fa-eye', 'fa-eye-slash');
        } else {
            input.type = 'password';
            this.classList.replace('fa-eye-slash', 'fa-eye');
        }
    });
});
