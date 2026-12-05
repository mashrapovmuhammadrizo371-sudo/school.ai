(() => {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div');
  layer.className = 'snowfall-layer';
  layer.setAttribute('aria-hidden', 'true');
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < 34; i += 1) {
    const flake = document.createElement('span');
    flake.className = 'snowfall-flake';
    flake.textContent = '❄';
    flake.style.left = ((i * 37 + 11) % 100) + '%';
    flake.style.animationDelay = -((i * 13) % 24) + 's';
    flake.style.animationDuration = (15 + ((i * 7) % 13)) + 's';
    flake.style.fontSize = (9 + ((i * 5) % 10)) + 'px';
    flake.style.setProperty('--snow-drift', (((i * 17) % 70) - 35) + 'px');
    flake.style.setProperty('--snow-opacity', (0.22 + ((i * 3) % 5) * 0.09).toString());
    flake.textContent = '❄';
    fragment.appendChild(flake);
  }
  layer.appendChild(fragment);
  document.body.appendChild(layer);
})();
