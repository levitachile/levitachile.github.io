// Comportamiento del navbar (mismo patrón que levita.com):
// - sobre el hero oscuro es "vidrio" y se vuelve sólido al hacer scroll
// - en pantallas chicas, la hamburguesa abre/cierra el panel de navegación
(function () {
  var nav = document.querySelector('.navbar');
  if (!nav) return;

  var body = document.body;
  var burger = nav.querySelector('.nav-burger');
  var links = document.getElementById('navLinks');

  // Navbar sólido al hacer scroll (solo en páginas con hero oscuro)
  if (!nav.classList.contains('navbar-light')) {
    var onScroll = function () {
      nav.classList.toggle('navbar-solid', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (!burger || !links) return;

  function setOpen(open) {
    body.classList.toggle('nav-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }

  burger.addEventListener('click', function () {
    setOpen(!body.classList.contains('nav-open'));
  });

  // Cerrar al elegir un enlace o con Escape
  links.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && body.classList.contains('nav-open')) {
      setOpen(false);
      burger.focus();
    }
  });
  // Si se agranda la ventana con el panel abierto, cerrarlo
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900 && body.classList.contains('nav-open')) setOpen(false);
  });
})();
