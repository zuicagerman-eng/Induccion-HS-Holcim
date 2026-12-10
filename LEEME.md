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
| Imágenes y audio que solo usa la inducción | En las carpetas `imagenes-induccion/` y `audio-induccion/` de este repositorio. Toda ruta que empiece por una carpeta terminada en `-induccion/` se lee de aquí (`BASE_PROPIA`). |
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
6. **Arreglos de presentación (auditoría del 3-dic-2026).** Ver la sección
   siguiente. La reinducción **no** los tiene: allá siguen los mismos fallos.
7. **Lámina «¿Quiénes somos?» y narraciones en audio.** Ver la sección
   «¿Quiénes somos?». Para eso el motor aprendió tres cosas: `data-foto`
   acepta una ruta con carpeta (`imagenes-induccion/logo-disensa`), el audio
   de una lámina se pausa al salir de ella y, con el reproductor en foco, las
   flechas mueven el audio en vez de cambiar de lámina.

## Auditoría de presentación (3-dic-2026)

Se recorrieron las 101 láminas en 11 tamaños de pantalla (de 1903×911 a un
celular de 360×640), con cada pestaña, tarjeta y acordeón abiertos, buscando
texto encimado, cortado, aplastado o diminuto. Lo que se corrigió vive en tres
sitios:

- **Un bloque de CSS al final del `<style>`**, entre
  `AUDITORIA DE PRESENTACION` y `FIN AUDITORIA DE PRESENTACION`, con una
  explicación por apartado (A a H): tarjetas volteables con alto según su
  contenido, barras más delgadas en pantallas bajas, el aviso "Desliza" fuera
  del contenido, Peligro/Riesgo y acordeones que se adaptan al ancho, la lista
  de audición y la tabla de «Comité de Convivencia Laboral» en celular, y
  letra mínima de 11 px.
- **El aviso "Desliza para ver más contenido"** se movió en el HTML a la barra
  del logo (`.brandbar`). Ya no flota sobre la lámina.
- **`ajustar()`** (encogido automático): si ni con el nivel más fuerte
  (`ultra`) entra el 80 % de la lámina, vuelve al primer nivel (`apretado`):
  hay que deslizar mucho de todos modos, y así la letra se lee mejor. Marcado
  con `AUDITORIA:`.

Las pantallas que más ganaron son las de portátil con Windows al 125-150 %
(ventana de unos 1269×607 o 1349×625).

## ¿Quiénes somos? (lámina 2)

Va justo después de la portada y solo existe en la inducción. El organigrama
está hecho con HTML y CSS (clases `qs-*`, bloque `INDUCCION: "¿QUIENES SOMOS?"`
del `<style>`), no es una imagen: el texto se lee nítido en cualquier pantalla y
en celular el árbol se pone en vertical. Los cuatro iconos de las plantas son
dibujos SVG dentro de la lámina, con el degradado verde-azul de Holcim.

| Archivo | Qué es |
|---|---|
| `imagenes/logo-barra.png` | Logo de Holcim (el de la reinducción, compartido). |
| `imagenes-induccion/logo-disensa.png` | Disensa (rama «Retail»). |
| `imagenes-induccion/logo-fundacion-holcim.png` | Fundación Holcim Colombia. |
| `imagenes-induccion/logo-transcem.png` | Transcem. |
| `imagenes-induccion/logo-geocycle.png` | Geocycle. |
| `audio-induccion/quienes-somos.mp3` | Narración de la lámina. |

**Los cuatro logos están recortados del organigrama original**, que en el
curso anterior (el SCORM) era una sola imagen. A su tamaño en pantalla se ven
bien. Si algún día se consiguen los logos sueltos (PNG con fondo transparente,
de 400 a 800 px de ancho), basta subirlos con el mismo nombre, sin tocar el
código. Si falta un logo, en su lugar sale el nombre escrito.

La **narración** sale en un reproductor debajo del organigrama solo cuando el MP3
existe; mientras tanto la lámina se ve completa, sin reproductor. No arranca
sola ni obliga a escucharla para avanzar. Cómo ponerle audio a otra lámina:
`audio-induccion/LEEME.md`.

## Emergencias: ¿qué hacer? (lámina 3)

Rehecha como en el curso anterior: una tarjeta azul con el plano de
evacuación en un medio círculo claro y, al lado, los tres recursos
(señalización, recursos técnicos y humanos). El plano es un dibujo SVG dentro
de la lámina (clases `pe-*`, bloque `INDUCCION: PLAN DE EMERGENCIAS` del
`<style>`). En la reinducción esta lámina sigue con sus tres tarjetas.

## Conceptos básicos (lámina 7)

Abre el tema de conceptos básicos, justo después de «Inicia el área
industrial», y solo existe en la inducción. Como en el curso anterior: la
invitación en letra grande y, al lado, la foto con un marco en degradado y un
filete blanco por dentro (clases `cb-*`, bloque `INDUCCION: CONCEPTOS BASICOS`
del `<style>`).

La foto es `imagenes-induccion/conceptos-basicos.jpg`. Para cambiarla basta
subir otra con el mismo nombre (JPG de unos 800 px de ancho), sin tocar el
código. Si falta, el texto ocupa toda la tarjeta. A diferencia de las demás
fotos con marco del curso, esta también se ve en celular, debajo del texto.

## Seguridad (lámina 8)

Los cuatro conceptos del curso anterior en una sola lámina, cada uno en su
pestaña: acto inseguro, condición insegura, incidente de trabajo (Resolución
1401 de 2007) y accidente de trabajo (Ley 1562 de 2012), con los textos
completos del curso anterior. Hay que abrir las cuatro pestañas para avanzar
(usa el mismo motor de pestañas `.tabs3` del curso). Clases `sg-*`, bloque
`INDUCCION: SEGURIDAD` del `<style>`.

Los dibujos **no están copiados aquí**: son los de la reinducción
(`imagenes/acto(D7).png`, `condicion(D7).png`, `incidente(D7).png` y
`accidente(D7).png`), los mismos que usan las tarjetas de «Conceptos clave».
No se deben borrar ni renombrar allá.

**Se repite con la lámina siguiente:** la pestaña «2 · Conceptos clave» de la
lámina del video (heredada de la reinducción) tiene estos mismos cuatro
conceptos, más cortos, en tarjetas volteables.

## ¿Cómo se produce un accidente? (lámina 9)

La tira de cuatro cuadros del curso anterior (el carro de pan con la rueda
dañada) con su narración. La fórmula «Condición insegura + Acto inseguro =
Incidente o accidente» venía pintada dentro de la imagen y en celular no se
leía: se recortó de la imagen y va escrita debajo (clases `ca-*`, bloque
`INDUCCION: EL CASO` del `<style>`).

| Archivo | Qué es |
|---|---|
| `imagenes-induccion/caso-accidente.jpg` | La tira, sin la fórmula. |
| `audio-induccion/caso.mp3` | Narración (30 s), pasada a mono 80 kbps. |

## Jerarquía de controles (lámina 13, cierra el módulo 1)

Va después de «Condiciones de seguridad». Como en el curso anterior: la
pirámide invertida de cinco niveles con la flecha de «más eficaz» a «menos
eficaz» y, al tocar un nivel o su número, su definición con el ejemplo de los
tiburones. Hay que abrir los cinco para avanzar. Es HTML y CSS (clases `jc-*`,
bloque `INDUCCION: JERARQUIA DE CONTROLES` del `<style>` y su bloque en el
código). No tiene que ver con la «Jerarquía de controles para trabajo en
alturas» del módulo 4, que es otro componente (`jer*`).

Los cinco dibujos (el nadador solo, con delfines, con el tiburón enjaulado,
con el letrero «Peligro» y con gorro, gafas y snorkel) imitan los del curso
anterior, pero son SVG dentro de la lámina, no imágenes: se ven nítidos a
cualquier tamaño. Los trapecios llevan degradado, sombra y, el abierto, un
filete blanco; en pantallas de 900 px o menos los lados son menos inclinados
para que «Controles administrativos» quepa adentro.

## Indicadores de liderazgo visible B.o.G (lámina 14)

Va después de «Jerarquía de controles» y antes del cierre del módulo 1. Los
cuatro indicadores del curso anterior, cada uno en su pestaña: tiempo en
campo (T.I.F), compromiso personal visible (V.P.C), compromiso personal
visible de controles críticos (C-V.P.C) e identificación de peligros
(HAZ-ID). Hay que abrir las cuatro para avanzar. Usa las mismas cajas de
«Seguridad» (clases `sg-*`) más el bloque `INDUCCION: LIDERAZGO VISIBLE B.o.G`
del `<style>`; como en el original, las cajas azul oscuro llevan el dibujo a
la izquierda (`sg-izq`).

| Archivo | Qué es |
|---|---|
| `imagenes-induccion/bog-tif.png` | Supervisor en campo. |
| `imagenes-induccion/bog-vpc.png` | Conversación sobre los EPP. |
| `imagenes-induccion/bog-cvpc.png` | Cinturón de seguridad en la grúa. |
| `imagenes-induccion/bog-hazid.png` | Andamio sin rodapiés. |

## Actividad de entrenamiento: Conceptos básicos (lámina 15)

Portada de la actividad, como en el curso anterior: la pestaña «Actividad de
entrenamiento», el tema en letra grande, la invitación, el botón «Realizar
actividad» (hace lo mismo que «Siguiente») y el trabajador
(`imagenes-induccion/actividad-trabajador.png`) a la derecha. Clases `ae-*`,
bloque `INDUCCION: ACTIVIDAD DE ENTRENAMIENTO` del `<style>`: sirve para las
portadas de las demás actividades cambiando solo el tema.

El título de la lámina lleva «Actividad de entrenamiento:» oculto delante
(clase `sr-only`): el avance se guarda por título y, sin eso, chocaría con la
lámina 7, que también se llama «Conceptos básicos». El botón lleva a la
actividad (lámina 16).

## Actividad «¿Qué concepto muestra cada escena?» (lámina 16)

Siete escenas (tres de izaje de cargas y cuatro de montacargas) y siete
etiquetas. Cada etiqueta se arrastra a su escena con el dedo o el ratón o,
sin arrastrar, se toca la etiqueta y luego la escena (así también funciona
con teclado). Una etiqueta puesta se devuelve tocando la escena. «Calificar»
marca cada escena en verde o rojo y da el puntaje; «Intentar de nuevo»
devuelve solo las equivocadas. La barrera se cumple al calificar la primera
vez, sin exigir 7 de 7. En celular las etiquetas van en una franja fija
arriba que se desliza de lado. Clases `ac-*`, bloque `INDUCCION: ACTIVIDAD
"CONCEPTOS EN ESCENA"` del `<style>` y su bloque en el código.

Las respuestas están en el HTML: cada escena lleva en `data-k` la etiqueta
que le corresponde.

| Escena | Respuesta |
|---|---|
| 1 · La carga golpea al trabajador | Accidente (izaje) |
| 2 · Carga suspendida con gente alrededor | Riesgo (izaje) |
| 3 · El amarre de la eslinga, marcado en rojo | Peligro (izaje) |
| 4 · Dos trabajadores conversando junto al montacargas | Acto inseguro |
| 5 · Carga mal acomodada con aviso de peligro | Condición insegura |
| 6 · La carga cae cerca del trabajador | Incidente |
| 7 · La carga cae sobre el trabajador | Accidente (montacargas) |

**Las escenas (`imagenes-induccion/act-cb-escena1.png` … `escena7.png`)
están recortadas de una captura de pantalla del curso anterior** y por eso se
ven algo borrosas. Si se consiguen las originales, basta subirlas con el
mismo nombre (PNG o JPG cuadrado, de 300 a 500 px).

## Hoja de ruta hacia la ambición “Cero” (módulo 2, lámina 24)

Va después de «Indicadores de liderazgo visible» (B.O.G) y antes del cierre
del módulo 2. Como en el curso anterior: cinco recuadros, tres arriba y dos
abajo, alternando azul oscuro y celeste, con su icono animado, el filete en
degradado y el texto. Clases `hr-*`, bloque `INDUCCION: HOJA DE RUTA` del
`<style>`. En celular cada recuadro va en una fila con el icono a la izquierda.

| Archivo | Recuadro |
|---|---|
| `imagenes-induccion/cero-compromiso.gif` | Compromiso (azul oscuro) |
| `imagenes-induccion/cero-mejora.gif` | Mejora continua (celeste) |
| `imagenes-induccion/cero-bienestar.png` | Bienestar (azul oscuro) |
| `imagenes-induccion/cero-vial.gif` | Seguridad vial (celeste) |
| `imagenes-induccion/cero-controles.gif` | Programa de Controles Críticos (azul oscuro) |

Los iconos se hicieron para el color de su recuadro: el camión y el engranaje
tienen partes blancas que solo se ven sobre celeste. Si se cambia el color de
un recuadro, hay que cambiar también su icono.

## Actividad de entrenamiento: Planeación estratégica H&S (módulo 2, lámina 25)

Portada igual a la de la lámina 15 (clases `ae-*`, mismo trabajador), al
final del módulo 2. El botón «Realizar actividad» lleva a la actividad
(lámina 26).

## Actividad «Planeación estratégica H&S» (módulo 2, lámina 26)

Cuatro preguntas de dos respuestas con dibujo, una a la vez, dentro de un
marco con el degradado de Holcim y el contador «1 | 4». Al elegir se marca si
acertó y cuál era la correcta; «Siguiente pregunta» pasa a la otra y al final
sale el puntaje con «Repetir actividad». La barrera se cumple al llegar al
final, sin exigir 4 de 4. Clases `qz-*`, bloque `INDUCCION: CUESTIONARIO DE
IMAGENES` del `<style>` y su bloque en el código: sirve para otras
actividades iguales (la respuesta correcta lleva `data-ok`).

| Pregunta | Respuesta correcta |
|---|---|
| 1 · ¿Autoridad para detener trabajos inseguros? | Verdadero |
| 2 · Objetivo de controles en las rutas | Política de Seguridad Vial |
| 3 · El Programa de Controles Críticos es para… | Eliminar fatalidades y lesiones graves |
| 4 · Regla HSE de protecciones y carga suspendida | Línea de fuego |

Dibujos: `imagenes-induccion/act-pe-1a.png` … `act-pe-4b.png` (a = respuesta
de la izquierda, b = la de la derecha). A `act-pe-2b` y `act-pe-4b` se les
recortó la esquina de abajo a la derecha: traían pintado el chulo de
«correcta» y delataban la respuesta.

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
1440, 1280, 980, 768, 430 y 390. Y sobre todo en **pantallas bajas**:
1269×607 y 1349×625, que es lo que deja un portátil con Windows al 125-150 %
y donde más láminas tienen que encogerse.
