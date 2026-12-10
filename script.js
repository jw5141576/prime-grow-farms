/*----------------------------------
    MOBILE MENU TOGGLE
------------------------------------*/

const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.querySelector('.primary-navigation');

if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
        const isOpen = primaryNav.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', isOpen);
    });

    primaryNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            primaryNav.classList.remove('is-open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

/*-------------------------------------
    CATEGORY FILTERING FOR BRANDS GRID
---------------------------------------*/

const filterBtns = document.querySelectorAll('.filter-btn');
const brandCards = document.querySelectorAll('.brand-card');
const brandsGrid = document.querySelector('.brands-content');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        const selected = btn.dataset.filter;
        brandsGrid.classList.toggle('is-filtered', selected !== 'all');

        brandCards.forEach(card => {
            const match = selected === 'all' || card.dataset.category === selected;
            card.classList.toggle('is-hidden', !match);
        });
    });
});


/*-------------------------------------
    FORM SUBMISSION HANDLER
--------------------------------------*/

const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('contact-submit-btn');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const formData = new FormData(contactForm);
        const payload = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone') || 'Not provided',
            topic: formData.get('topic'),
            message: formData.get('message'),
            _subject: `New Website Inquiry: ${formData.get('topic')} - Prime Grow Farms`,
            _template: 'table'
        };

        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        formStatus.textContent = '';
        formStatus.className = 'form-status';

        try {
            const response = await fetch('https://formsubmit.co', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                formStatus.textContent = 'Thank you! Your inquiry has been sent to Prime Grow Farms. We will respond within one business day.';
                formStatus.classList.add('is-success');
                contactForm.reset();
            } else {
                throw new Error('Submission failed');
            }
        } catch (error) {
            formStatus.textContent = 'Unable to send automatically. Please email us directly at primegrowfarmslimited@gmail.com.';
            formStatus.classList.add('is-error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Inquiry &rarr;';
        }
    });
}

