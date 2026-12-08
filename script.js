
document.addEventListener('DOMContentLoaded', () => {

    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const backToTopButton = document.getElementById('back-to-top');

    // Mobile Menu Toggle
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {

            const isOpening = mobileMenu.classList.contains('hidden');

            mobileMenu.classList.toggle('hidden');

            menuToggle.setAttribute(
                'aria-expanded',
                String(isOpening)
            );

            const icon = menuToggle.querySelector('i');

            if (icon) {
                icon.classList.toggle('fa-bars', !isOpening);
                icon.classList.toggle('fa-xmark', isOpening);
            }
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener('click', function(e) {

            const targetId = this.getAttribute('href');

            if (!targetId || targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (!targetElement) return;

            e.preventDefault();

            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });

            // Close Mobile Menu
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {

                mobileMenu.classList.add('hidden');

                menuToggle?.setAttribute('aria-expanded', 'false');

                const icon = menuToggle?.querySelector('i');

                icon?.classList.add('fa-bars');
                icon?.classList.remove('fa-xmark');
            }

            // Active Navigation
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });

            document.querySelectorAll(
                `.nav-link[href="${targetId}"]`
            ).forEach(link => {
                link.classList.add('active');
            });

        });

    });

    // Update Active Link on Scroll
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {

        const scrollPosition = window.scrollY + 120;

        sections.forEach(section => {

            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionTop + sectionHeight
            ) {

                document.querySelectorAll('.nav-link').forEach(link => {

                    link.classList.remove('active');

                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }

                });

            }

        });

        // Back To Top Button
        if (backToTopButton) {

            if (window.scrollY > 300) {
                backToTopButton.classList.remove('hidden');
            } else {
                backToTopButton.classList.add('hidden');
            }

        }

    }, { passive: true });

    // Back To Top
    if (backToTopButton) {

        backToTopButton.addEventListener('click', () => {

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

        });

    }

    // Animate Skill Bars
    const skillsSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-progress');

    if (skillsSection && skillBars.length) {

        const animateSkillBars = () => {

            skillBars.forEach(bar => {

                const width = bar.style.width;

                bar.style.width = '0';

                requestAnimationFrame(() => {

                    requestAnimationFrame(() => {
                        bar.style.width = width;
                    });

                });

            });

        };

        if ('IntersectionObserver' in window) {

            const observer = new IntersectionObserver(entries => {

                if (entries.some(entry => entry.isIntersecting)) {

                    animateSkillBars();
                    observer.disconnect();

                }

            }, { threshold: 0.2 });

            observer.observe(skillsSection);

        } else {

            animateSkillBars();

        }

    }

});
