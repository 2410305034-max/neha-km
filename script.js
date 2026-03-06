document.addEventListener('DOMContentLoaded', () => {
    // Nav scroll effect
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Mobile Menu Logic
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMenu = document.getElementById('close-menu');
    const mobileLinks = document.querySelectorAll('.mobile-links a');

    const toggleMenu = () => {
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
    };

    menuToggle.addEventListener('click', toggleMenu);
    closeMenu.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Skin Quiz Logic
    const quizTriggers = document.querySelectorAll('.quiz-trigger');
    const quizModal = document.getElementById('quiz-modal');
    const closeQuiz = document.getElementById('close-quiz');
    const quizSteps = document.querySelectorAll('.quiz-container');
    const quizOpts = document.querySelectorAll('.quiz-opt');

    const openQuiz = (e) => {
        e.preventDefault();
        quizModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        resetQuiz();
    };

    const resetQuiz = () => {
        quizSteps.forEach(step => step.classList.add('hidden'));
        document.getElementById('quiz-step-1').classList.remove('hidden');
    };

    quizTriggers.forEach(btn => btn.addEventListener('click', openQuiz));

    closeQuiz.addEventListener('click', () => {
        quizModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    quizOpts.forEach(opt => {
        opt.addEventListener('click', () => {
            const parentId = opt.parentElement.parentElement.id;
            if (parentId === 'quiz-step-1') {
                document.getElementById('quiz-step-1').classList.add('hidden');
                document.getElementById('quiz-step-2').classList.remove('hidden');
            } else if (parentId === 'quiz-step-2') {
                document.getElementById('quiz-step-2').classList.add('hidden');
                document.getElementById('quiz-result').classList.remove('hidden');
            }
        });
    });

    // Reveal on scroll
    const revealElements = document.querySelectorAll('.reveal, .reveal-delay-1, .reveal-delay-2');

    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < window.innerHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // Parallax effect for hero image
    const heroImg = document.querySelector('.parallax-img img');
    window.addEventListener('scroll', () => {
        const scrollValue = window.scrollY;
        if (heroImg) {
            heroImg.style.transform = `translateY(${scrollValue * 0.1}px)`;
        }
    });

    // Add to cart animation
    const addButtons = document.querySelectorAll('.add-to-cart');
    addButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const originalText = btn.innerText;
            btn.innerText = 'Added!';
            btn.style.backgroundColor = '#4A5D4E';
            btn.style.color = 'white';

            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = 'white';
                btn.style.color = 'black';
            }, 2000);
        });
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
