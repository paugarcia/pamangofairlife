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
    const a = e.target.closest('a[href="politica.html"], a[href="aviso-legal.html"]');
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

// Aviso de cookies: la elección se guarda y se comunica a Google Tag Manager (Consent Mode)
const aviso = document.getElementById('aviso-cookies');
if (aviso && !localStorage.getItem('pfl-cookies')) {
  aviso.hidden = false;
  aviso.querySelectorAll('[data-cookies]').forEach((boton) => {
    boton.addEventListener('click', () => {
      const acepta = boton.dataset.cookies === 'si';
      localStorage.setItem('pfl-cookies', acepta ? 'si' : 'no');
      if (acepta) window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
      aviso.hidden = true;
    });
  });
}

const form = document.getElementById('form-voluntario');
if (form) {
  const estado = form.querySelector('.formulario__estado');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const enviar = form.querySelector('[type="submit"]');
    enviar.disabled = true;
    estado.className = 'formulario__estado';
    estado.textContent = 'Enviando…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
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
