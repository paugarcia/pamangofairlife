// Pamango Fair Life · ventanas de donar y voluntariado, copiar IBAN y envío del formulario.

document.querySelectorAll('[data-open]').forEach((boton) => {
  boton.addEventListener('click', () => {
    document.getElementById(boton.dataset.open)?.showModal();
  });
});

// Menú de secciones en móvil: se abre con el botón y se cierra al elegir, con Escape o al tocar fuera.
const botonMenu = document.querySelector('.top__menu');
const menu = document.getElementById('menu');
if (botonMenu && menu) {
  const abrirMenu = (abrir) => {
    botonMenu.setAttribute('aria-expanded', String(abrir));
    menu.classList.toggle('abierto', abrir);
  };
  botonMenu.addEventListener('click', () => abrirMenu(botonMenu.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) { abrirMenu(false); botonMenu.focus(); }
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.top__nav')) abrirMenu(false); });
}

// Ventanas apiladas (p. ej. «Cómo desgravar» sobre «Haz un donativo»):
// Escape y el clic fuera cierran solo la de arriba.
const pila = [];
document.querySelectorAll('dialog.ventana').forEach((ventana) => {
  new MutationObserver(() => {
    const i = pila.indexOf(ventana);
    if (ventana.open && i === -1) pila.push(ventana);
    if (!ventana.open && i !== -1) pila.splice(i, 1);
  }).observe(ventana, { attributes: true, attributeFilter: ['open'] });
  ventana.addEventListener('cancel', (e) => {
    if (pila.at(-1) !== ventana) e.preventDefault();
  });
  ventana.addEventListener('click', (e) => {
    if (e.target === ventana && pila.at(-1) === ventana) ventana.close();
  });
});

// Calculadora de la deducción (IRPF, Ley 49/2002): 80 % hasta 250 €, 40 % (45 % si es recurrente) del resto
const calcImporte = document.getElementById('calc-importe');
if (calcImporte) {
  const calcRecurrente = document.getElementById('calc-recurrente');
  const euros = (n) => {
    const decimales = Number.isInteger(n) ? 0 : 2;
    return n.toLocaleString('es-ES', { minimumFractionDigits: decimales, maximumFractionDigits: decimales }) + ' €';
  };
  const calcular = () => {
    const importe = Math.max(0, parseFloat(calcImporte.value) || 0);
    const resto = calcRecurrente.checked ? 0.45 : 0.40;
    const devuelve = Math.min(importe, 250) * 0.80 + Math.max(importe - 250, 0) * resto;
    document.getElementById('calc-devuelve').textContent = euros(devuelve);
    document.getElementById('calc-cuesta').textContent = euros(importe - devuelve);
  };
  calcImporte.addEventListener('input', calcular);
  calcRecurrente.addEventListener('change', calcular);
  calcular();
}

document.querySelectorAll('[data-copy]').forEach((boton) => {
  boton.addEventListener('click', async () => {
    // Sin espacios: así se pega bien en cualquier app del banco
    const texto = document.getElementById(boton.dataset.copy).textContent.replace(/\s+/g, '');
    const original = boton.textContent;
    try {
      await navigator.clipboard.writeText(texto);
      boton.textContent = 'IBAN copiado';
    } catch {
      boton.textContent = 'No se pudo copiar: selecciónalo a mano';
    }
    setTimeout(() => { boton.textContent = original; }, 2500);
  });
});

// Textos legales en ventana: el enlace lleva a la página, y aquí se abre su contenido en un modal.
// Si algo falla, el enlace sigue funcionando como una página normal.
const ventanaLegal = document.getElementById('dialog-legal');
if (ventanaLegal) {
  const contenido = document.getElementById('legal-contenido');
  const enlacePagina = document.getElementById('legal-enlace');
  const cache = {};
  document.addEventListener('click', async (e) => {
    const a = e.target.closest('a[href="politica.html"], a[href="aviso-legal.html"], a[href="cookies.html"]');
    if (!a || a.closest('#dialog-legal') || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const url = a.getAttribute('href');
    try {
      if (!cache[url]) {
        const res = await fetch(url);
        if (!res.ok) throw new Error(res.status);
        const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
        const texto = doc.getElementById('texto-legal');
        if (!texto) throw new Error('sin texto');
        cache[url] = texto.innerHTML;
      }
      contenido.innerHTML = cache[url];
      enlacePagina.href = url;
      ventanaLegal.setAttribute('aria-label', contenido.querySelector('h1')?.textContent || 'Texto legal');
      ventanaLegal.showModal();
      contenido.scrollTop = 0;
      ventanaLegal.scrollTop = 0;
    } catch {
      location.href = url;
    }
  });
}

// Analítica: Google Tag Manager se carga solo si la persona ha aceptado. Antes no se pide nada a Google.
let analiticaCargada = false;
function cargarAnalitica() {
  if (analiticaCargada) return;
  analiticaCargada = true;
  window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
  window.dataLayer?.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-PBHK9W2W';
  document.head.appendChild(s);
}

// Borra las cookies de Google Analytics (_ga, _ga_XXXX, _gid) si la persona retira el consentimiento.
function borrarCookiesAnalitica() {
  const dominios = ['', location.hostname, '.' + location.hostname.replace(/^www\./, '')];
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_g(a|id|at)/.test(n)).forEach((nombre) => {
    dominios.forEach((d) => {
      document.cookie = `${nombre}=; Max-Age=0; path=/${d ? '; domain=' + d : ''}`;
    });
  });
}

// Aviso de cookies: rechazar y aceptar con el mismo peso. La elección se guarda y se puede cambiar
// cuando se quiera con «Configurar cookies» (pie y política de cookies).
const aviso = document.getElementById('aviso-cookies');
if (localStorage.getItem('pfl-cookies') === 'si') cargarAnalitica();
if (aviso) {
  if (!localStorage.getItem('pfl-cookies') || location.hash === '#cookies') aviso.hidden = false;
  aviso.querySelectorAll('[data-cookies]').forEach((boton) => {
    boton.addEventListener('click', () => {
      const acepta = boton.dataset.cookies === 'si';
      const antes = localStorage.getItem('pfl-cookies');
      localStorage.setItem('pfl-cookies', acepta ? 'si' : 'no');
      aviso.hidden = true;
      if (acepta) { cargarAnalitica(); return; }
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
      borrarCookiesAnalitica();
      // Si GTM ya estaba cargado, recargar garantiza que deja de medir.
      if (antes === 'si' && analiticaCargada) location.reload();
    });
  });
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-cookies-abrir]')) return;
  if (!aviso) return; // en las páginas legales es un enlace normal a ./#cookies
  e.preventDefault();
  e.target.closest('dialog')?.close();
  aviso.hidden = false;
  aviso.querySelector('[data-cookies="no"]')?.focus();
});

// Desde otras páginas (textos legales, 404), «Donar» lleva a ./#donar y aquí se abre la ventana.
const abrirDonarPorHash = () => {
  const ventana = document.getElementById('dialog-donar');
  if (location.hash === '#donar' && ventana && !ventana.open) ventana.showModal();
};
abrirDonarPorHash();
addEventListener('hashchange', abrirDonarPorHash);

const form = document.getElementById('form-voluntario');
if (form) {
  const estado = form.querySelector('.formulario__estado');
  // Antispam: hora a la que se abrió la página. El servidor rechaza envíos hechos en menos de 3 segundos.
  form.elements.t.value = String(Date.now());
  // Mensajes de error propios y claros, en lugar de los del navegador.
  const mensajes = {
    nombre: 'Escribe tu nombre y apellidos.',
    email: 'Escribe un email válido, por ejemplo nombre@ejemplo.com.',
    telefono: 'Escribe solo números, espacios, + o paréntesis (mínimo 6).',
    area: 'Elige en qué te gustaría ayudar.',
    privacidad: 'Para enviar la solicitud, acepta la política de privacidad.',
  };
  form.querySelectorAll('input, select, textarea').forEach((campo) => {
    campo.addEventListener('invalid', () => {
      if (mensajes[campo.name]) campo.setCustomValidity(mensajes[campo.name]);
    });
    const limpiar = () => campo.setCustomValidity('');
    campo.addEventListener('input', limpiar);
    campo.addEventListener('change', limpiar);
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const enviar = form.querySelector('[type="submit"]');
    enviar.disabled = true;
    estado.className = 'formulario__estado';
    estado.textContent = 'Enviando…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (res.status === 422 || res.status === 429) {
        const datos = await res.json().catch(() => ({}));
        estado.classList.add('error');
        estado.textContent = datos.error || 'Revisa los campos marcados y vuelve a intentarlo.';
        return;
      }
      if (!res.ok) throw new Error(res.status);
      form.reset();
      form.elements.t.value = String(Date.now());
      estado.classList.add('ok');
      estado.textContent = 'Solicitud enviada. Te escribiremos en unos días.';
    } catch {
      estado.classList.add('error');
      estado.innerHTML = 'No se ha podido enviar. Escríbenos a <a href="mailto:info@pamangofairlife.com?subject=Voluntariado">info@pamangofairlife.com</a>.';
    } finally {
      enviar.disabled = false;
    }
  });
}
