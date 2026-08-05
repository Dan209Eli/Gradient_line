document.addEventListener('DOMContentLoaded', () => {
  // mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      const expanded = links.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded);
    });
  }

  // hint / answer reveal buttons (Practice page)
  document.querySelectorAll('.reveal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const panel = document.getElementById(targetId);
      if (!panel) return;
      const open = panel.classList.toggle('open');
      btn.textContent = open ? btn.dataset.hideLabel : btn.dataset.showLabel;
    });
  });

  // footer year
  document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });
});
