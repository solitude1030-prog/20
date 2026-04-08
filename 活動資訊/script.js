document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Reveal Animations
    const observerOptions = {
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // Timeline Animation
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.timeline-item').forEach(el => {
        timelineObserver.observe(el);
    });

    // Smooth Scroll for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    // Cursor Trailing Effect
    let lastX = 0;
    let lastY = 0;
    let distanceThreshold = 120; // Increased distance for more gap

    window.addEventListener('mousemove', (e) => {
        const dist = Math.sqrt(Math.pow(e.clientX - lastX, 2) + Math.pow(e.clientY - lastY, 2));

        if (dist > distanceThreshold) {
            createTrail(e.clientX, e.clientY);
            lastX = e.clientX;
            lastY = e.clientY;
        }
    });

    function createTrail(x, y) {
        // Check scroll position to determine if we show "2028"
        const introSection = document.getElementById('intro');
        const showText = window.scrollY < introSection.offsetTop - 100;

        if (showText) {
            // Create 2028 text
            const text = document.createElement('div');
            text.className = 'trail-text';
            text.innerText = '2028';
            text.style.left = x + 'px';
            text.style.top = y + 'px';
            document.body.appendChild(text);
            setTimeout(() => text.remove(), 1000);
        }

        // Create Glamorous Sparks (Fireworks) - Blue/Purple
        const colors = ['#448AFF', '#7B1FA2', '#00BCD4', '#E040FB', '#536DFE'];
        const sparkCount = 12; // More sparks for glamour

        for (let i = 0; i < sparkCount; i++) {
            const spark = document.createElement('div');
            spark.className = 'spark';
            spark.style.left = x + 'px';
            spark.style.top = y + 'px';

            // Randomize spark appearance
            const color = colors[Math.floor(Math.random() * colors.length)];
            const size = Math.random() * 4 + 2; // Varied size
            const duration = Math.random() * 0.5 + 0.5; // Varied duration

            spark.style.backgroundColor = color;
            spark.style.width = size + 'px';
            spark.style.height = size + 'px';
            spark.style.boxShadow = `0 0 10px ${color}`;

            const angle = (Math.random() * Math.PI * 2);
            const force = Math.random() * 150 + 50;
            const dx = Math.cos(angle) * force;
            const dy = Math.sin(angle) * force;

            spark.style.setProperty('--dx', `${dx}px`);
            spark.style.setProperty('--dy', `${dy}px`);
            spark.style.animationDuration = duration + 's';

            document.body.appendChild(spark);
            setTimeout(() => spark.remove(), duration * 1000);
        }
    }
});
