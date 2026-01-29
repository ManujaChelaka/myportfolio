document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetElement = document.querySelector(this.getAttribute('href'));
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }
        });
    });

    // 2. Navbar Background Change on Scroll
    const navbar = document.querySelector('.navbar');
    window.onscroll = () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '15px 50px';
            navbar.style.boxShadow = '0 10px 30px -10px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.padding = '20px 50px';
            navbar.style.boxShadow = 'none';
        }
    };

    // 3. Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const icon = themeToggle.querySelector('i');

    // Check for saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateIcon(newTheme);
    });

    function updateIcon(theme) {
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }

    // 4. Contact Form Handler
    document.getElementById('contact-form').addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Simulating form submission
        console.log('Form Submitted!', { name, email, message });
        alert('Thank you, ' + name + '! Your message has been sent successfully.');
        this.reset();
    });

    // 5. Typing Animation for About Section
    const aboutTextElement = document.getElementById('about-text');
    if (aboutTextElement) {
        document.fonts.ready.then(() => {
            const finalHtml = aboutTextElement.innerHTML; // Store the HTML with <b> tags
            const textToType = aboutTextElement.innerText; // Text to type out

            // Reserve space. Use a fixed generous height for the box logic.
            // Since we moved to a big box, we can just set min-height in CSS and let it flow.
            // But to be safe and match previous "no layout shift" logic:
            const height = aboutTextElement.scrollHeight + 20;
            aboutTextElement.style.height = height + 'px';

            aboutTextElement.innerHTML = ''; // Clear text

            const typeWriterObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        let i = 0;
                        const speed = 15;

                        function typeWriter() {
                            if (i < textToType.length) {
                                aboutTextElement.textContent += textToType.charAt(i);
                                i++;
                                setTimeout(typeWriter, speed);
                            } else {
                                // Animation done: Swap with the full HTML version to show bold tags
                                aboutTextElement.innerHTML = finalHtml;
                                aboutTextElement.style.height = 'auto'; // Release height constraint
                            }
                        }

                        typeWriter();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });

            typeWriterObserver.observe(aboutTextElement);
        });
    }

    // 6. Skill Bar Animation
    const skillBars = document.querySelectorAll('.skill-per');
    const skillsSection = document.getElementById('skills');
    let skillAnimationTriggered = false;

    const animateSkills = () => {
        if (skillAnimationTriggered) return;
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
        });
        skillAnimationTriggered = true;
    };

    // Trigger on Scroll
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkills();
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    if (skillsSection) {
        skillObserver.observe(skillsSection);
    }

    // Trigger on Nav Click (specifically for "Skills")
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === '#skills') {
            link.addEventListener('click', () => {
                // Short timeout to allow scroll to start/finish before animating if needed, 
                // but usually immediate is fine. 
                setTimeout(animateSkills, 500);
            });
        }
    });
});