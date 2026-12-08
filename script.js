document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  const year = document.getElementById('year');
  const form = document.querySelector('.form');
  const status = document.getElementById('form-status');

  if (year) year.textContent = new Date().getFullYear();

  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  document.querySelectorAll('.card-link').forEach(link => {
    link.addEventListener('click', () => {
      const destination = document.querySelector('input[name="destination"]');
      const comment = document.querySelector('textarea[name="message"]');
      if (destination) destination.value = link.dataset.tour.split(' — ')[0];
      if (comment) comment.value = 'Интересует предложение: ' + link.dataset.tour;
    });
  });

  form.addEventListener('submit', () => {
  status.textContent = 'Отправляем заявку...';
});
    if (!form.checkValidity()) {
      status.textContent = 'Пожалуйста, заполните обязательные поля.';
      status.style.color = '#e05a7a';
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    console.log('Заявка:', data);
    status.textContent = 'Спасибо! Я свяжусь с вами в ближайшее время.';
    status.style.color = 'var(--aqua-strong)';
    form.reset();
  });
});
