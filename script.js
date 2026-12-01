// 1. Menu Mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// 2. Filtro de Serviços
const filterBtns = document.querySelectorAll('.filter-btn');
const serviceCards = document.querySelectorAll('.service-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    serviceCards.forEach((card) => {
      if (filter === 'todos' || card.dataset.category === filter) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// 3. Seleção Rápida de Serviço -> Simulador de WhatsApp
const serviceSelect = document.getElementById('serviceSelect');
const clientName = document.getElementById('clientName');
const preferredDay = document.getElementById('preferredDay');
const preferredPeriod = document.getElementById('preferredPeriod');
const whatsappMessagePreview = document.getElementById('whatsappMessagePreview');
const bookingForm = document.getElementById('bookingForm');

function updateWhatsappPreview() {
  if (!whatsappMessagePreview) return;

  const name = clientName && clientName.value.trim() ? clientName.value.trim() : 'uma cliente';
  const service = serviceSelect ? serviceSelect.value : 'Atendimento';
  const day = preferredDay ? preferredDay.value : 'um dia da semana';
  const period = preferredPeriod ? preferredPeriod.value : 'horário a combinar';

  whatsappMessagePreview.textContent = `Olá, Giovanna! Tudo bem? Aqui é ${name}. Vi o site do Espaço Giovanna Lima e gostaria de verificar disponibilidade para *${service}* na *${day}* no período da *${period}*.`;
}

document.querySelectorAll('.btn-select-service').forEach((btn) => {
  btn.addEventListener('click', () => {
    const chosenService = btn.dataset.service || '';

    if (serviceSelect) {
      const firstWord = chosenService.toLowerCase().split(' ')[0];
      for (const option of serviceSelect.options) {
        if (firstWord && option.value.toLowerCase().includes(firstWord)) {
          serviceSelect.value = option.value;
          break;
        }
      }
    }

    updateWhatsappPreview();

    const agendarSection = document.getElementById('agendar');
    if (agendarSection) {
      agendarSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

[clientName, serviceSelect, preferredDay, preferredPeriod].forEach((el) => {
  if (el) {
    el.addEventListener('input', updateWhatsappPreview);
    el.addEventListener('change', updateWhatsappPreview);
  }
});

updateWhatsappPreview();

if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const messageText = whatsappMessagePreview ? whatsappMessagePreview.textContent : '';
    const text = encodeURIComponent(messageText);

    const whatsappNumber = '5513996228481';
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
  });
}

// 4. Verificador em Tempo Real de Horário de Funcionamento
function checkSalonStatus() {
  const schedule = {
    0: null,       // Domingo
    1: null,       // Segunda-feira
    2: [9, 18],    // Terça-feira: 09h às 18h
    3: [9, 18],    // Quarta-feira: 09h às 18h
    4: [10, 20],   // Quinta-feira: 10h às 20h
    5: [10, 20],   // Sexta-feira: 10h às 20h
    6: [8, 17],    // Sábado: 08h às 17h
  };

  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours() + now.getMinutes() / 60;
  const todayHours = schedule[day];

  const badge = document.getElementById('liveStatusBadge');
  const heroText = document.getElementById('liveStatusTextHero');
  const heroWrap = document.getElementById('liveStatusHero');

  document.querySelectorAll('#hoursList li').forEach((li) => {
    if (Number(li.dataset.day) === day) {
      li.classList.add('today');
    }
  });

  const isOpen = todayHours && hour >= todayHours[0] && hour < todayHours[1];

  if (badge) {
    badge.textContent = isOpen ? `Aberto agora • Fecha às ${todayHours[1]}h` : 'Fechado no momento';
    badge.classList.toggle('open', Boolean(isOpen));
    badge.classList.toggle('closed', !isOpen);
  }

  if (heroText) {
    heroText.textContent = isOpen ? `Aberto agora • Hoje até ${todayHours[1]}h` : 'Atendimento com hora marcada';
  }

  if (heroWrap) {
    heroWrap.classList.toggle('open', Boolean(isOpen));
  }
}

checkSalonStatus();