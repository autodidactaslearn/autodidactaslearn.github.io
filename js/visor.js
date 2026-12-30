/* Ventana de videos. */
(function () {
  const $ = s => document.querySelector(s);
  /* Los videos de YouTube solo se cargan si se piden, para no gastar datos */
  const visor = $('#visor'), marco = visor.querySelector('.visor-marco');
  document.querySelectorAll('[data-video]').forEach(b => b.addEventListener('click', () => {
    marco.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.video}?autoplay=1&rel=0" title="${b.dataset.titulo}" allow="autoplay; encrypted-media; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    visor.querySelector('.visor-pie span').textContent = b.dataset.titulo; visor.showModal();
  }));
  visor.addEventListener('close', () => { marco.innerHTML = ''; });
  visor.addEventListener('click', e => { if (e.target === visor || e.target.closest('[data-cerrar]')) visor.close(); });
})();
