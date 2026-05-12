// Countdown Timer
function startTimer(duration) {
    var timer = duration, hours, minutes, seconds;
    setInterval(function () {
        hours = parseInt(timer / 3600, 10);
        minutes = parseInt((timer % 3600) / 60, 10);
        seconds = parseInt(timer % 60, 10);

        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        if (document.getElementById('hours')) document.getElementById('hours').textContent = hours;
        if (document.getElementById('minutes')) document.getElementById('minutes').textContent = minutes;
        if (document.getElementById('seconds')) document.getElementById('seconds').textContent = seconds;

        if (--timer < 0) {
            timer = duration;
        }
    }, 1000);
}

// Social Proof Notifications
const names = ["Ana Maria", "Daniela", "Camila", "Juliana", "Marcela", "Fernanda", "Luciana", "Beatriz", "Ricardo", "Paulo", "Mariana", "Vanessa", "Bruna", "Tatiane"];
const cities = ["São Paulo - SP", "Fortaleza - CE", "Recife - PE", "Belo Horizonte - MG", "Curitiba - PR", "Rio de Janeiro - RJ", "Salvador - BA", "Porto Alegre - RS", "Manaus - AM", "Brasília - DF"];

function showSocialProof() {
    const sp = document.getElementById('social-proof');
    const nameEl = document.getElementById('sp-name');
    const metaEl = document.getElementById('sp-meta');

    if (!sp || !nameEl || !metaEl) return;

    const name = names[Math.floor(Math.random() * names.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];
    const time = Math.floor(Math.random() * 5) + 1;

    nameEl.textContent = name;
    metaEl.innerHTML = `acabou de comprar o <span class="highlight">Mega Pack</span><br>há ${time} minutos • ${city}`;

    sp.classList.add('show');

    setTimeout(() => {
        sp.classList.remove('show');
    }, 5000);
}

// FAQ Accordion
document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
        const content = header.nextElementSibling;
        const isOpen = content.style.display === 'block';
        
        // Close all
        document.querySelectorAll('.accordion-content').forEach(c => c.style.display = 'none');
        
        if (!isOpen) {
            content.style.display = 'block';
        }
    });
});

// Upsell Modal Logic
let upsellAccepted = false;
const modal = document.getElementById('upsell-modal');
const closeBtn = document.querySelector('.close-modal');
const secondaryBtn = document.querySelector('.modal-btn-secondary');

// Abrir modal de Upsell ao clicar em qualquer plano
const triggerBtns = document.querySelectorAll('.trigger-upsell');

triggerBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
        if (!upsellAccepted) {
            e.preventDefault();
            const originalHref = this.getAttribute('href');
            if (secondaryBtn) secondaryBtn.setAttribute('href', originalHref);
            modal.style.display = 'flex';
            document.body.classList.add('no-scroll');
        }
    });
});

const closeModal = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    modal.style.display = 'none';
    document.body.classList.remove('no-scroll');
};

if (closeBtn) closeBtn.addEventListener('click', closeModal);
if (secondaryBtn) secondaryBtn.addEventListener('click', () => {
    upsellAccepted = true;
    // Let the default link behavior work
});

window.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});


// Initialize
window.onload = function () {
    // Start 2h 47m countdown
    var duration = (2 * 3600) + (47 * 60);
    startTimer(duration);

    // Initial show
    setTimeout(showSocialProof, 3000);
    
    // Repeat every 20 seconds
    setInterval(showSocialProof, 20000);
};
