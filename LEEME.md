# HSE-001 · Inducción H&S · Holcim Colombia

Curso de inducción. Es una **copia** de la (Re) Inducción, que vive en otro
repositorio y sigue funcionando por su lado: lo que se cambie aquí no la toca.

| | Repositorio | Rama que se publica | Dirección |
|---|---|---|---|
| Inducción (este) | `zuicagerman-eng/Induccion-HS-Holcim` | `main` | https://zuicagerman-eng.github.io/Induccion-HS-Holcim/ |
| Reinducción | `zuicagerman-eng/Pagina-html-recapacitaciones-Holcim` | `claude/code-performance-design-xg89yz` | https://zuicagerman-eng.github.io/Pagina-html-recapacitaciones-Holcim/ |

## Qué es propio y qué se comparte

| | |
|---|---|
| `index.html` | **Propio.** Salió de la reinducción del 3-dic-2026 (su versión `2026-12-03-b`). |
| Imágenes y PDF comunes | **Se leen del repositorio de la reinducción** (variable `BASE`). No se copian. |
| Imágenes que solo usa la inducción | En la carpeta `imagenes-induccion/` de este repositorio. Toda ruta que empiece por `imagenes-induccion/` se lee de aquí (`BASE_PROPIA`). |
| Avance guardado en el navegador | **Propio:** claves `induccion_*`. La reinducción usa `hse001_*`. |

**Regla:** en el repositorio de la reinducción no se borra ni se renombra nada
de `imagenes/` ni de `documentos/` sin revisar antes si la inducción lo usa. Si
se cambia un archivo ahí (un logo, por ejemplo), cambia en los dos cursos.

## En qué se diferencia el motor de la reinducción

Aparte de los textos ("Inducción" en vez de "(Re) Inducción"), son pocos
cambios, todos marcados con `INDUCCION:` en el código. Si se corrige algo del
motor en un curso, hay que llevarlo al otro a mano.

1. **Claves del navegador `induccion_*`.** Todo lo publicado en
   `zuicagerman-eng.github.io` comparte la memoria del navegador, sea el
   repositorio que sea. Con las mismas claves, quien hizo la reinducción en ese
   equipo abría la inducción con ese avance y láminas sin ver desbloqueadas.
2. **`candidatos()`: en GitHub Pages siempre pide la dirección completa.** La
   original decidía si un archivo estaba "en casa" mirando solo el dominio, y
   los dos repositorios comparten dominio: la inducción buscaba las fotos en su
   propia carpeta y salía sin fotos y sin fondo en el certificado.
3. **`REPORTE_URL` vacía** (ver el primer pendiente).
4. **`ENLACE_PUBLICO` vacía:** todavía no hay un enlace de Google propio. Los QR
   de las jornadas llevan la dirección de github.io.
5. Asuntos de los correos ("Inducción · Problema en la diapositiva…",
   "Satisfacción Inducción…") y nombre del archivo del QR.

## Pendientes antes de abrirla a la gente

- [ ] **La app de Capacitaciones tiene que distinguir la inducción.** Hoy asigna
  a la reinducción todo lo que manda una página (`cursoDePagina_`, en
  `02-capacitaciones/Codigo.gs` de `holcim-centro-formacion`). Con
  `REPORTE_URL` puesta, cada aprobado de la inducción quedaría como
  "(Re) Inducción General H&S", también en GSTOR. Mientras tanto la variable
  queda vacía: no se envía nada, la cédula no se consulta (se escriben los
  datos) y el examen avisa "Este resultado NO quedó registrado". Cuando la app
  esté corregida, se pone la URL que está en el comentario junto a `REPORTE_URL`.
- [ ] El contenido nuevo de la inducción y las preguntas del examen sobre él.
- [ ] La duración prevista: `MINUTOS_REINDUCCION` (hoy 60) y el texto "1 hora".
- [ ] Si se quiere repartir un enlace de Google en vez del de github.io: un
  Apps Script que enmarque esta página, y su `/exec` en `ENLACE_PUBLICO`.

## Activar GitHub Pages (se hace una sola vez)

1. En GitHub, abrir este repositorio → **Settings** (arriba, el engranaje).
2. En el menú de la izquierda: **Pages**.
3. En **Build and deployment** → **Source**: *Deploy from a branch*.
4. En **Branch**: `main` y carpeta `/ (root)` → **Save**.
5. En uno o dos minutos aparece arriba "Your site is live at…". Esa es la
   dirección del curso.

Cada vez que se sube un cambio a `main`, GitHub Pages lo publica solo en uno o
dos minutos. Para saber si el navegador ya cargó lo nuevo: la versión
(`VERSION_CURSO`) sale en la ventana de bienvenida.

## Cómo se prueba

Igual que la reinducción: servidor local y Playwright.

```bash
python3 -m http.server 8096
```

Con servidor local las imágenes comunes se cargan desde la reinducción
publicada, así que hace falta internet. Conviene medir en varios anchos:
1440, 1280, 980, 768, 430 y 390.
