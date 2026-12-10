/*==============================
MOBILE MENU TOGGLE
===============================*/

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

