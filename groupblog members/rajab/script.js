
// ==========================================
// 1. DYNAMIC FOOTER YEAR
// ==========================================

document.getElementById('year').textContent = new Date().getFullYear();


// ==========================================
// 2. THEME TOGGLE LOGIC
// ==========================================

const themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
const themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');
const themeToggleBtn = document.getElementById('theme-toggle');

// Check saved theme or system preference
if (
    localStorage.getItem('color-theme') === 'dark' ||
    (!('color-theme' in localStorage) &&
    window.matchMedia('(prefers-color-scheme: dark)').matches)
) {
    document.documentElement.classList.add('dark');
    themeToggleLightIcon.classList.remove('hidden');
} else {
    document.documentElement.classList.remove('dark');
    themeToggleDarkIcon.classList.remove('hidden');
}

// Switch between light and dark themes
themeToggleBtn.addEventListener('click', function() {

    themeToggleDarkIcon.classList.toggle('hidden');
    themeToggleLightIcon.classList.toggle('hidden');

    if (localStorage.getItem('color-theme')) {

        if (localStorage.getItem('color-theme') === 'light') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        }

    } else {

        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        }

    }
});


// ==========================================
// 3. MOBILE NAVIGATION MENU
// ==========================================

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {

    const isOpening = mobileMenu.classList.contains('hidden');

    mobileMenu.classList.toggle('hidden');

    mobileMenuBtn.setAttribute('aria-expanded', String(isOpening));

});

// Close mobile menu after selecting a link
mobileMenu.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

        mobileMenu.classList.add('hidden');

        mobileMenuBtn.setAttribute('aria-expanded', 'false');

    });

});


// ==========================================
// 4. PROJECT FILTER LOGIC
// ==========================================

const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {

    btn.addEventListener('click', () => {

        // Reset all filter buttons
        filterBtns.forEach(b => {

            b.classList.remove('bg-emerald-600', 'text-white');

            b.classList.add('bg-slate-200', 'dark:bg-slate-800');

        });

        // Highlight selected button
        btn.classList.remove('bg-slate-200', 'dark:bg-slate-800');

        btn.classList.add('bg-emerald-600', 'text-white');

        const filter = btn.getAttribute('data-filter');

        // Display matching projects
        projectCards.forEach(card => {

            if (
                filter === 'all' ||
                card.getAttribute('data-category') === filter
            ) {

                card.style.display = 'flex';

            } else {

                card.style.display = 'none';

            }

        });

    });

});


// ==========================================
// 5. PROJECT DETAILS MODAL
// ==========================================

const modal = document.getElementById('modal');

const modalTitle = document.getElementById('modal-title');

const modalDesc = document.getElementById('modal-desc');


// Open modal
function openModal(title, desc) {

    modalTitle.textContent = title;

    modalDesc.textContent = desc;

    modal.classList.remove('hidden');

}


// Close modal
function closeModal() {

    modal.classList.add('hidden');

}


// Close modal when clicking outside the content
modal.addEventListener('click', event => {

    if (event.target === modal) {

        closeModal();

    }

});


// Close modal using Escape key
document.addEventListener('keydown', event => {

    if (event.key === 'Escape') {

        closeModal();

    }

});


// ==========================================
// 6. CONTACT FORM FEEDBACK
// ==========================================

document.getElementById('contact-form').addEventListener('submit', function(e) {

    e.preventDefault();

    const name = document.getElementById('name').value;

    openModal(
        'Thank You!',
        `Thank you ${name}. This form is a front-end demonstration and is not connected to email or a server, so your message has not been sent.`
    );

    this.reset();

});
