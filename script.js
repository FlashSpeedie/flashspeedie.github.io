document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('typewriter');

    const phrases = [
        'Computer Engineering Student',
        'Full Stack Developer',
        'Web Developer',
        'AI Tools Builder',
        'Privacy-Focused Developer',
        'Chrome Extension Developer',
        'Open Source Builder',
        'Robotics Programmer',
        'Python Developer',
        'JavaScript Developer',
        'Next.js Developer',
        'Document AI Developer',
        'Student Software Engineer',
        'Frontend Developer',
        'Backend Developer',
        'Product Builder',
        'GitHub Project Creator',
        'ContextGuard Lite Creator',
        'DocFix Studio Creator',
        'FRC Robotics Programmer',
        'AI + Web Developer',
        'Building Secure Student Tools',
        'Student Researcher at OU',
        'Embedded Systems Builder',
        'Hardware Debugger'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            el.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            el.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typeSpeed = 1800;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 400;
        }

        setTimeout(type, typeSpeed);
    }

    if (el) {
        type();
    }

    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('[data-cat]');

    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const wanted = btn.dataset.filter;

            buttons.forEach((b) => {
                b.classList.toggle('active', b === btn);
                b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
            });

            cards.forEach((card) => {
                card.hidden = !(wanted === 'all' || card.dataset.cat === wanted);
            });
        });
    });
});
