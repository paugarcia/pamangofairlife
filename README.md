<p align="center">
  <img src="images/logo-440.png" alt="Pamango Fair Life" width="180">
</p>

<h1 align="center">Pamango Fair Life</h1>

<p align="center">
  La web de una ONG pequeña que construye, cuida y vuelve.<br>
  <a href="http://pamangofairlife.com/new/">Ver la web nueva</a> ·
  <a href="https://www.instagram.com/pamangofairlife/">Instagram</a> ·
  <a href="mailto:info@pamangofairlife.com">info@pamangofairlife.com</a> ·
  <a href="AGENTS.md">AGENTS.md</a>
</p>

<p align="center">
  <img src="images/2026/aula-4.jpg" alt="Niños y niñas con uniforme naranja en los pupitres turquesa del Pamango Early Learning Center" width="720">
</p>

---

En 2016 Darío viajó a Gambia, el país más pequeño de África continental, que sigue el curso de su río. En 2020 aquel viaje se convirtió en Pamango Fair Life. Desde entonces ha habido expediciones de salud, pozos y depósitos de agua y, en abril de 2026, una escuela infantil: el **Pamango Early Learning Center**, en Temanto-Kussun, con dos aulas para 50 niños y niñas.

Esta web cuenta esa historia y tiene un solo encargo: que quien llegue entienda qué hacemos y quiera ayudar.

## Cómo está hecha

Sin plantillas ni frameworks: HTML, CSS y un poco de JavaScript escritos a mano. Pesa unos 0,6 MB en móvil.

Los colores salen de las fotos del aula:

| | Color | De dónde sale |
| --- | --- | --- |
| 🟩 | `#12302C` pizarra | La pizarra del aula: textos y fondos oscuros |
| 🟧 | `#E8701A` uniforme | Los uniformes: todo lo que invita a ayudar |
| 🟦 | `#2FBF9E` pupitre | Los pupitres turquesa |
| 🟨 | `#F5B428` mango | El mango del logo |
| 🟥 | `#C2381F` escudo | El escudo de la escuela |

Los titulares van en **Zilla Slab** y el texto en **Atkinson Hyperlegible**, pensada para leerse bien. Los bloques de color se juntan con una orilla ondulada, como el río. Y la escuela se cuenta como se construyó: un *diario de obra* de cinco pasos, de los bloques al aula llena.

## Para trabajar en ella

> **Antes de tocar nada, lee [AGENTS.md](AGENTS.md).** Es el manual de la web, para personas y para agentes de IA: las reglas que no se negocian (no inventar datos, marcar lo pendiente, cuidar la privacidad), el sistema de diseño, la estructura de archivos, cómo publicar en `/new` y las limitaciones del hosting.

```powershell
# verla en local
C:/laragon/bin/php/7.4.11/php.exe -S 127.0.0.1:8080 -t .

# preparar la versión de prueba para pamangofairlife.com/new/
node scripts/empaquetar-new.js
```

- [AGENTS.md](AGENTS.md): el manual. Las reglas de la casa, el sistema de diseño y lo que hay que comprobar antes de dar algo por bueno.
- [PROYECTO.md](PROYECTO.md): el diario de decisiones, qué se pidió, qué se hizo y qué falta.

Lo que todavía no sabemos se queda marcado en amarillo en la propia página. Aquí no se inventa nada.

## Lo que viene

- Pasar de `/new` a la raíz, con HTTPS y un formulario de voluntariado que llegue a su destino.
- Las últimas publicaciones de Instagram en «Desde el terreno».
- Completar los datos que faltan: Bizum, memoria anual y fotos con permiso.

---

<p align="center">
  <sub>Hecha con cariño para Pamango Fair Life · 2026<br>
  <i>Where every child begins their journey</i></sub>
</p>
