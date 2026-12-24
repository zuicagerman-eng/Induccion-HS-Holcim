# HSE-001 · Inducción H&S · Holcim Colombia

Curso de inducción. Es una **copia** de la (Re) Inducción, que vive en otro
repositorio y sigue funcionando por su lado: lo que se cambie aquí no la toca.

| | Repositorio | Rama que se publica | Dirección |
|---|---|---|---|
| Inducción (este) | `zuicagerman-eng/Induccion-HS-Holcim` | `main` | https://zuicagerman-eng.github.io/Induccion-HS-Holcim/ |
| Reinducción | `zuicagerman-eng/Pagina-html-recapacitaciones-Holcim` | `claude/code-performance-design-xg89yz` | https://zuicagerman-eng.github.io/Pagina-html-recapacitaciones-Holcim/ |

**Enlace para repartir:** https://induccion-hs-2026-52b265.gitlab.io/ (ver «La
ventana de GitLab»).

## Qué es propio y qué se comparte

| | |
|---|---|
| `index.html` | **Propio.** Salió de la reinducción del 3-dic-2026 (su versión `2026-12-03-b`). |
| Imágenes y PDF comunes | **Se leen del repositorio de la reinducción** (variable `BASE`). No se copian. |
| Imágenes, audio y PDF que solo usa la inducción | En las carpetas `imagenes-induccion/`, `audio-induccion/` y `documentos-induccion/` de este repositorio. Toda ruta que empiece por una carpeta terminada en `-induccion/` se lee de aquí (`BASE_PROPIA`). |
| Código aparte | `js-induccion/`: el modelo 3D de la lámina 73 y su original. |
| Registro de resultados | **Propio:** `apps-script-induccion/Codigo.gs` escribe en la hoja de la cuenta de Gmail y la pasa a la de Holcim. |
| Avance guardado en el navegador | **Propio:** claves `induccion_*`. La reinducción usa `hse001_*`. |
| Ajustes del administrador | **Propio:** `config-induccion/ajustes.json`. Lo escribe el panel de administrador (ver «Ajustes del administrador»); no hace falta editarlo a mano. |

**Regla:** en el repositorio de la reinducción no se borra ni se renombra nada
de `imagenes/` ni de `documentos/` sin revisar antes si la inducción lo usa. Si
se cambia un archivo ahí (un logo, por ejemplo), cambia en los dos cursos.

## La ventana de GitLab

https://induccion-hs-2026-52b265.gitlab.io/ muestra este curso a pantalla
completa, dentro de un marco. Vive en el proyecto de GitLab
`holcim-group8611545/induccion-hs-2026` (código privado, página pública) y es un
solo archivo, `public/index.html`.

- **No hay que tocarla para actualizar el curso.** Lo que se publica en este
  repositorio sale solo por la ventana. La dirección de github.io sigue
  funcionando y no se puede apagar: de ahí sale el curso.
- Lo que va después de la dirección (`?ir=examen&ses=…`) pasa al curso, así los
  QR abren el examen de su jornada. Con `ENLACE_PUBLICO` el curso arma esos
  enlaces con la dirección de GitLab, se abra desde donde se abra.
- **Dentro de un marco de otro dominio el navegador bloquea `prompt()`,
  `alert()` y `confirm()`** sin avisar. Por eso el PIN de administrador se pide
  con un cuadro propio (`pedirPin`). No usar esas tres funciones en el curso.
- El navegador guarda aparte lo de la ventana y lo de github.io: el avance de
  una no aparece en la otra, y la clave de GitHub del administrador se escribe
  una vez en cada una.

## Registro en la hoja

El curso manda cada resultado a un script de Google que vive en la cuenta de
Gmail. El script lo guarda en la hoja de esa cuenta y, cada cinco minutos, pasa
lo nuevo a la hoja de Holcim. Es independiente del de la reinducción (a esa no se
le toca nada) y no pasa nada a GSTOR.

| Pestaña | Qué guarda |
|---|---|
| `Resultados` | Una fila por intento: datos de la persona, puntaje, aprobado o no, enlace del certificado, preguntas falladas y jornada |
| `Sesiones` | Cada jornada grupal que se abre |
| `Ingresos` | Quién escaneó el QR de una jornada (sirve para ver quién no terminó) |
| `Encuesta` | Estrellas y comentario |
| `Reportes` | Lo que llega del botón Reportar (también por correo) |

### Ponerlo en marcha (una sola vez)

1. **Con la cuenta de Holcim:** compartir la hoja de Holcim como **Editor** con la
   cuenta de Gmail (y la carpeta de los certificados, si van a quedar allá).
2. **Con la cuenta de Gmail:** abrir la hoja propia → **Extensiones → Apps
   Script**, borrar lo que trae, pegar `apps-script-induccion/Codigo.gs` y poner
   arriba el enlace de la hoja de Holcim en `HOLCIM`. `CARPETA` y `CORREO` son
   opcionales. Esos enlaces no se escriben en este repositorio, que es público.
3. Elegir la función **preparar**, **Ejecutar** y aceptar los permisos. El
   registro tiene que decir **LISTO**; si no, dice qué falta.
4. **Implementar → Nueva implementación → Aplicación web.** Ejecutar como: **Yo**.
   Quién tiene acceso: **Cualquier usuario**. Copiar la dirección que termina en
   `/exec`.
5. Abrir esa dirección en el navegador: tiene que decir **listo**. Ponerla en
   `REPORTE_URL`, en `index.html`.

Va en la cuenta de Gmail porque la de Holcim no deja abrir un script a gente sin
iniciar sesión, y quien presenta el examen no la inicia.

Si se cambia el código: **Implementar → Administrar implementaciones → editar →
Versión: nueva versión**. Así la dirección sigue siendo la misma.

### Detalles

- **El paso a Holcim.** En la hoja propia, la columna `En_Holcim` dice `SI` cuando
  la fila ya está en la otra. Si Holcim falla o le quitan el permiso, nada se
  pierde: queda sin marcar y pasa en la vuelta siguiente. Un aprobado espera hasta
  10 minutos a que llegue su certificado, para pasar con el enlace. Se puede
  adelantar ejecutando `pasarAHolcim`. Lo que se corrija a mano en una hoja no
  cambia la otra.
- Las columnas se pueden mover de lugar y se pueden agregar otras: el script
  busca cada una por su título. Lo que no se debe es cambiarle el título.
- **Lista de personal (opcional).** Con una pestaña `Personal` en la hoja propia
  (títulos `Cedula`, `Nombre_Completo`, `Centro`, `Cargo`, `Tipo`, `Empresa`,
  `Estado`) la persona escribe la cédula y los demás datos salen solos. Sin ella,
  cada quien los escribe. Ojo: la dirección es pública, así que con la lista
  puesta cualquiera que escriba una cédula en el curso ve el nombre y el cargo de
  esa persona.
- El mismo envío repetido deja una sola fila. Hay topes por hora (`TOPE_HORA`)
  para que nadie llene la hoja; si se cita a más de 400 personas en una hora, hay
  que subirlos.
- Los certificados no se comparten: los abre quien tenga acceso a la carpeta. Con
  `CARPETA` vacía, el script crea una en la cuenta de Gmail.

**Qué se le pregunta a la persona:** cédula, nombres, apellidos y tipo de usuario (Propio o
Temporal). La planta o centro de trabajo **no se pregunta** en el examen (22/12/2026): la columna
`Centro_Trabajo` queda vacía, salvo que la hoja tenga la pestaña `Personal` y de ahí salga el dato.
En las jornadas grupales la planta la elige quien abre la jornada y queda en `Planta_Jornada`.
Abrir una jornada **no pide contraseña** desde el 24/12/2026: cualquiera puede hacerlo. El script
acepta hasta 40 jornadas nuevas por hora (`TOPE_HORA`).
El certificado solo lleva la fila «Centro de trabajo» cuando el dato existe.

**Firma del certificado (activa desde el 24/12/2026).** Al aprobar, la persona firma en la pantalla
con el dedo, un lápiz o el mouse, y con eso se genera el certificado. El resultado se guarda en la
hoja **antes** de firmar: quien aprueba y se va sin firmar queda registrado, pero sin certificado.

- **La firma no se guarda en ninguna parte.** Se arman dos PDF: el que descarga la persona lleva su
  firma; el que se archiva en Drive dice "Firmado en pantalla · La imagen de la firma no se guarda".
  La firma nunca sale del equipo ni queda en el navegador, y se borra de la memoria al pasar al
  siguiente. El aviso de datos se lo promete a la gente: si un día cambia, hay que cambiar el aviso.
- Se apaga con `PEDIR_FIRMA = false`, en `index.html`. El script de Google es el mismo.
- Para ensayarla sin presentar el examen: el enlace del curso con `?firma=prueba`. Usa datos
  inventados y no envía nada a las hojas.
- Es la imagen de la firma, no una firma electrónica certificada.

**Aviso de datos personales** (`#exLey`, sale donde se pide la cédula). Trae lo que piden el artículo
12 de la Ley 1581 de 2012 y el 15 del Decreto 1377 de 2013: qué se guarda, para qué, quién responde y
con qué datos de contacto, y los derechos de la persona. Nadie puede empezar el examen sin pasar por
él. Los datos de contacto de Holcim (Colombia) S.A. salen de su política publicada en
holcim.com.co; **falta que Holcim confirme que siguen vigentes** y dé el visto bueno al texto.

**La dirección para `REPORTE_URL`** se copia en Apps Script: Implementar → Administrar
implementaciones → Aplicación web (termina en `/exec`). No sirve la que queda en la barra del
navegador al abrirla: Google la cambia por otra de `googleusercontent.com`.

**Tratamiento de datos (Ley 1581 de 2012):** el aviso sale debajo de la cédula, antes de
«Continuar» (`#exLey` en `index.html`). Si algún día se piden más datos, hay que nombrarlos ahí.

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
3. **`REPORTE_URL` con un receptor propio**, `apps-script-induccion/Codigo.gs`
   (ver «Registro en la hoja» y el primer pendiente).
4. **`ENLACE_PUBLICO` con la ventana de GitLab:** los QR de las jornadas y el
   enlace del examen llevan esa dirección.
5. Asuntos de los correos ("Inducción · Problema en la diapositiva…",
   "Satisfacción Inducción…") y nombre del archivo del QR.
6. **Arreglos de presentación (auditoría del 3-dic-2026).** Ver la sección
   siguiente. La reinducción **no** los tiene: allá siguen los mismos fallos.
7. **Lámina «¿Quiénes somos?» y narraciones en audio.** Ver la sección
   «¿Quiénes somos?». Para eso el motor aprendió tres cosas: `data-foto`
   acepta una ruta con carpeta (`imagenes-induccion/logo-disensa`), el audio
   de una lámina se pausa al salir de ella y, con el reproductor en foco, las
   flechas mueven el audio en vez de cambiar de lámina.
8. **PDF propios con «Ver más».** `data-pdf` acepta una ruta con carpeta
   (`data-pdf="documentos-induccion/ipvr-niveles-riesgo"`, sin el `.pdf`): ese
   PDF se busca en este repositorio. Sin carpeta sigue como antes
   (`documentos/<clave>.pdf` de la reinducción y, de respaldo, Drive).
9. **Modo automático y descanso.** Ver sus secciones. Del motor solo usan
   ganchos pequeños, marcados en el código: `goTo()` avisa con el evento
   `lamina`, `pasoInteractivo()` deja en `accionar()` la parte que hace la
   interacción, `next()` y `prev()` llaman a `alNavegarManual()`, y
   `refreshNext()` cambia el botón a «Saltar descanso →» mientras corre la
   cuenta atrás.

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

**Después (15-dic-2026):** en celular, lo que entra de lado (`.rv.left`,
`.rv.right`) se quedaba 22 px más abajo de su sitio, porque la regla del
celular le ganaba a `.rv.in`. Se corrigió junto a esa regla (al principio del
`<style>`); se nota en «¿Qué hacer en caso de emergencia?», «Indicadores de
liderazgo visible» y «COPASST / Vigía SST». La reinducción tiene el mismo
detalle.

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
`accidente(D7).png`), los mismos que usaban las tarjetas de «Conceptos clave».
No se deben borrar ni renombrar allá.

**Ya no se repite:** la lámina del video (la 10, heredada de la reinducción)
tenía la pestaña «2 · Conceptos clave» con estos mismos cuatro conceptos en
tarjetas volteables. El usuario la pidió quitar por repetida (18-dic-2026):
la lámina 10 queda con cuatro pestañas (1 · Video, 2 · ¿Cómo diferencias el
peligro del riesgo?, 3 · ¿Cuál escenario tiene mayor riesgo?, 4 · Ejemplo),
cada `data-vista` renumerado; la pestaña de peligro y riesgo pasó de la
etiqueta «Conceptos clave» a «Generalidades», y el guion de 40 minutos de esa
lámina perdió su primera frase («Repasemos los conceptos clave…»). En
celular, la regla que estiraba el último botón a todo el ancho solo actúa si
los botones son impares (`.tabbtn:last-child:nth-child(odd)`), así que las
cuatro pestañas van de 2 en 2. El reloj del automático baja de 1:28:14 a
1:27:28 (el menú sigue en «1 h 30») y el de 40, de 0:42:05 a 0:41:57.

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

## Jerarquía de controles en 3D (lámina 13)

Va después de «Condiciones de seguridad». A la izquierda, la pirámide
invertida de cinco niveles con la flecha de «más eficaz» a «menos eficaz» y,
debajo, la definición del nivel que se toque. A la derecha, el ejemplo de los
tiburones en un estanque 3D que cambia con cada nivel:

| Nivel | Lo que pasa en el estanque | Reducción |
|---|---|---|
| (ninguno) | La persona asustada, con dos tiburones rondando | 0 % |
| 1. Eliminación | Los tiburones se van | 100 % |
| 2. Sustitución | Llegan dos delfines que saltan | 75 % |
| 3. Controles de ingeniería | Una jaula baja y encierra a los tiburones | 50 % |
| 4. Controles administrativos | Sale el aviso «Peligro» y la línea de boyas | 25 % |
| 5. EPP | Gorro, gafas y snorkel; los tiburones siguen ahí | 5 % |

- Hay que abrir los cinco para avanzar. «Ver sin controles» vuelve al comienzo
  sin perder lo visto. Se gira arrastrando; en celular, el dedo hacia arriba o
  abajo sigue moviendo la lámina.
- En el modo automático la voz abre los niveles y el estanque la sigue (las dos
  versiones), sin nada especial en el guion.
- **Código:** clases `jc-*` (pirámide y definiciones) y `j3-*` (estanque) en el
  `<style>`; bloque `INDUCCION: JERARQUIA DE CONTROLES` en el `<script>`. No
  tiene que ver con la «Jerarquía de controles para trabajo en alturas» del
  módulo 4, que es otro componente (`jer*`).
- **Modelo:** `js-induccion/mar-3d.js`, hecho por completo con código (no hay
  imágenes ni modelos descargados). Se pide al acercarse a la lámina, solo
  dibuja mientras está a la vista y, si el equipo va corto, baja la resolución.
- **Sin 3D** (equipo sin WebGL o archivo que no llega) salen en grande los cinco
  dibujos de antes, que siguen dentro de la lámina. Con «reducir movimiento»
  activado, el estanque queda quieto en cada nivel.

### Modelos 3D: archivos y cómo se compilan

`js-induccion/tres.js` es el motor (three.js 0.170, licencia MIT, solo con lo
que se usa; unos 140 KB comprimido) y lo comparten todos los modelos nuevos;
cada modelo pesa entre 17 y 23 KB. La función `guion3D('mar-3d.js')` del `index.html`
los trae en orden y una sola vez. Las fuentes están en `js-induccion/fuente/`
y se compilan con:

```bash
npm install three@0.170.0 esbuild@0.24 && node ruta/al/repositorio/js-induccion/fuente/construye.mjs
```

(en una carpeta aparte, para no dejar `node_modules` en el repositorio). Un
modelo nuevo se agrega a la lista `MODELOS` de `construye.mjs`. Al cambiar
cualquiera, subir `VER_3D` en el `index.html`. El andamio de la lámina 73 es
anterior y trae su propia copia del motor.

### El logo de Holcim en las escenas 3D

`js-induccion/fuente/logo.mjs` tiene el logo oficial calcado en trazos (no es
una imagen aparte) y lo pone como calcomanía:

- `logoPlano` para superficies planas, `logoVuelta` para silos, cascos y otras
  formas redondas, y `logoLargo` para la olla de la mixer y tanques acostados.
- Tonos: `color` (fondos claros), `blanco` (sobre azul o rojo) y `sello` (solo
  el símbolo en un círculo blanco, para cascos de color).

La regla es un logo protagonista por toma y los demás pequeños, donde irían de
verdad:

| Lámina | Dónde está |
|---|---|
| 13 | Tablero del muelle y gorro del nadador |
| 21 | Puerta y olla de la mixer, silo, puerta de la camioneta y cascos |
| 30 | Techo y fachada, encabezado de los permisos, puerta del camión grúa y cascos |
| 73 | Muro, tablero que pintan (punto 5) y cascos |
| 129 | Costado del camión (dibujo, no 3D) |
| 135 | Silo vecino (solo el símbolo) y cascos |
| 150 | Fachada, puerta del camión de la brigada, tanque y cascos |

En la regla 8 la olla queda cortada por el encuadre; ahí se oculta su logo y se
ve el de la puerta. Lo mismo en la clase II de la brigada con el del tanque, que
quedaría tapado por la sirena del camión.

### Las escenas y la voz en modo automático

La voz abre cada tarjeta, regla o clase, y con eso se mueve la escena 3D. Si la
lámina ya se había visto no quedaba nada por abrir: la voz leía y la escena no
se movía. Ahora, al empezar a leer una lámina ya vista, el modo automático la
deja como nueva (`rearmarAuto`) y la recorre otra vez paso a paso. Vale para
todas las láminas con tarjetas, pestañas o números, no solo las de 3D.

- Se hace una vez por visita: al pausar y seguir, la voz retoma donde iba.
- Si la lámina ya estaba completa, **Siguiente** la pasa de una vez y al salir
  sigue contando como completa (`AUTO.yaVista`).
- Las actividades no se reinician, para no borrar respuestas.
- Si la escena todavía está cargando, la voz espera hasta 5 segundos antes de
  abrir lo primero (`__carga3d`).
- En la 150 los tres textos están siempre a la vista; la escena muestra la clase
  que la voz tiene enmarcada.
- Una escena nueva necesita `__rearmar` en su caja (con la clase `rearmable`) y
  `__carga3d` y `__falta3d` en su lámina.

## Reglas HSE en 3D (módulo 2, lámina 21)

La lámina que ya existía (mismos ocho textos e íconos), ahora con una planta de
cemento en 3D al lado. Al tocar una regla, en la lista o en su número sobre la
planta, la cámara va hasta ese punto y un trabajador la muestra:

| Regla | Lo que se ve |
|---|---|
| 1. Reportar | Una estiba caída; el trabajador avisa por teléfono antes de 24 horas |
| 2. EPP | Se pone las piezas una por una frente al locker |
| 3. Permisos de trabajo | Aísla, bloquea, etiqueta y prueba en el tablero eléctrico |
| 4. Cumplimiento de permisos | El tablero de permisos ambientales y operacionales se completa |
| 5. Controles críticos | Quita la guarda de la banda (mal) y la vuelve a poner (bien) |
| 6. Línea de fuego | Pasa bajo la carga suspendida (mal) y sale de la zona de exclusión (bien) |
| 7. Conducción segura | Sin cinturón, con celular y rápido (mal); con cinturón y sin celular (bien) |
| 8. No alcohol ni drogas | Prueba positiva, no entra; prueba negativa, la talanquera sube |

- **Hay que abrir las ocho para avanzar** (antes se desplegaban solas). «Repetir»
  vuelve a pasar la escena y «Ver la planta» regresa a la vista general.
- En las cuatro prohibiciones primero sale el error con la señal roja y después
  la forma correcta con el visto bueno.
- **Modo automático:** cada regla se abre con su frase en las dos versiones. Para
  eso cada definición lleva `data-abre="reglaN"` (el botón que la muestra) y el
  motor de la versión de 40 minutos (`abrirHasta` y `reservas40`) lo respeta.
  Sirve para cualquier lámina con botones a un lado y textos al otro.
- **Código:** clases `r3-*` en el `<style>`; bloque `INDUCCION: REGLAS HSE EN 3D`
  en el `<script>`; los textos siguen en `REGLAS`. Modelo:
  `js-induccion/reglas-3d.js` (fuente en `js-induccion/fuente/`), hecho por
  completo con código.
- **Sin 3D** sale el ícono de la regla en grande y todo lo demás funciona igual.
  Con «reducir movimiento» activado queda quieta en la forma correcta.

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

## Permiso de trabajo en 3D (módulo 3, lámina 30)

«Actividades que requieren permiso de trabajo» lleva desde el 22-dic un frente de
obra en 3D con ocho puestos. Los nombres y los dibujos `(D17)` de las ocho
actividades son los de antes. No cambia la numeración.

En cada puesto pasa lo mismo: se llena el permiso (ATS, controles, firmas), sale
el sello «Autorizado», el permiso queda en su atril y empieza el trabajo.

| Puesto | Etiqueta | Lo que se ve |
|---|---|---|
| 1. Alturas | Arnés sujeto a un punto de anclaje | Elevador de tijera, dos personas ancladas |
| 2. Espacios confinados | Oxígeno medido y vigía afuera | Tanque cortado, soplador, línea de vida |
| 3. Caliente | Con centinela y extintor de 20 lb | Pulidora con chispas, mampara |
| 4. Excavaciones | Más de 2 metros: va apuntalada | Zanja cortada y excavadora |
| 5. Alta y media tensión | Sin tensión: las 5 Reglas de Oro | Pértiga que abre el seccionador |
| 6. LOTOTO | Bloqueo, etiquetado y prueba | Tablero apagado y caja de bloqueo |
| 7. Harina caliente | Solo entra personal autorizado | Traje aluminizado, lanza y dique |
| 8. Izaje | Área aislada: nadie bajo la carga | Camión grúa y zona cerrada |

- **No es obligatoria** (`nogate`, como antes): se puede seguir sin abrirlas. Los
  botones llevan `req` solo para que la voz los recorra.
- **Modo automático:** dice el nombre de cada actividad y espera su escena. En la
  de 40 minutos el guion es una frase corta, abre las ocho con su nombre y la
  escena va más rápido (el permiso sale ya lleno y solo se ve el sello). El tiempo
  que se espera al 3D va en `data-seg3d` (segundos) de la `<section>`; lo suman
  el reloj y la barra.
- **Código:** lista `PERMISOS` en el `<script>`, clases `pt-*` más el marco `r3-*`.
  Modelo: `js-induccion/permisos-3d.js` (fuente `fuente/permisos-3d.src.js`;
  etiquetas en `PASOS`, cámaras en `VISTA`). El arnés (`arnes`) está en
  `fuente/gente.mjs`.
- **Sin 3D** sale el dibujo de la actividad en grande.

## Brigada de emergencias en 3D (módulo 6, lámina 150)

Desde el 22-dic las tres clases de brigada tienen una escena cada una. Los
textos y los dibujos `(D101)` son los de antes y siguen siempre a la vista, en
tres franjas a la izquierda. No cambia la numeración.

| Clase | Lo que se ve |
|---|---|
| I. Básica | Revisa el extintor, suena la alarma, evacúan al punto de encuentro y apaga el conato |
| II. Intermedia | Camión con equipos, chorro de agua sobre unas estibas y atención de un lesionado en camilla |
| III. Especializada | Trajes con aire propio, área con cinta, barrera alrededor del derrame y cierre de la válvula |

- **No es obligatoria** (`nogate`, como antes). Los botones llevan `req` solo para
  que la voz los recorra.
- **Cada franja lleva encima un botón transparente** (`bg-b`), que va antes que
  su texto en el HTML: así la voz primero abre la escena y después lee.
- **Modo automático:** en la completa la lectura dura más que la escena, no suma
  tiempo. En la de 40 minutos el guion dice una frase por clase y la abre al
  decirla (`decirFrase40` busca `data-abre`); los segundos que se esperan van en
  `data-seg3d40` de la `<section>`.
- **Código:** clases `bg-*` más el marco `r3-*`. Modelo:
  `js-induccion/brigada-3d.js` (fuente `fuente/brigada-3d.src.js`; etiquetas en
  `PASOS`, cámaras en `VISTA`, momentos del fuego en `FG1` y `FG2`).
- **Sin 3D** sale el dibujo de la clase en grande.

## Lámina 33 · IPVR: documentos de la Matriz IPVR

Debajo de las tres tarjetas (Técnica, Definición, Deber) hay dos cuadros grises
con «Ver más», como en el diseño original. Cada uno abre su PDF en el visor
del curso, sin salir de la lámina:

| Cuadro | Archivo |
|---|---|
| Cargos, roles, responsabilidades y autoridades | `documentos-induccion/ipvr-cargos-roles.pdf` |
| Niveles de riesgo | `documentos-induccion/ipvr-niveles-riesgo.pdf` |

- Los PDF se subieron sin los datos internos del archivo (programa, rutas de
  la computadora en la que se hicieron, miniaturas); se ven igual.
- Los dibujos de la derecha están hechos en el propio HTML. La marca de
  Holcim de fondo es `imagenes/logo-esquina.png` de la reinducción, en gris.
- Abrirlos no es obligatorio para avanzar. El modo automático no lee las
  invitaciones («Da clic en el botón…»).
- Estilos: `.pdfgris` (en la hoja de estilos, junto a `.pdfmini`).

## Requisitos legales H&S (lámina 36)

Abre el tema de requisitos legales, justo después de «Así lo hacemos en
Holcim» (los 8 pasos de la gestión del cambio), y solo existe en la
inducción. Usa el mismo diseño de «Conceptos básicos» (lámina 7): la
invitación en letra grande y, al lado, la foto con el marco en degradado
(clases `cb-*`). En celular la foto va debajo del texto.

- La foto es `imagenes-induccion/requisitos-legales.jpg` (el camión ECOPact).
  Para cambiarla basta subir otra con el mismo nombre, sin tocar el código.
- Las cuatro láminas del tema (36 a 39) llevan el mismo rótulo, «Control
  operacional · Requisitos legales H&S». Así el distintivo «Nuevo» sale solo
  en la 36, donde empieza el tema, y el modo automático lee el rótulo una sola
  vez.

## Jerarquía legal: la pirámide de Kelsen (lámina 37)

Va después de «Requisitos legales H&S» y solo existe en la inducción (clases
`jl-*`, bloque `INDUCCION: JERARQUIA LEGAL` del `<style>`). Arriba, el
recuadro cian con el icono de la hoja con el mazo en un círculo gris; debajo,
la pirámide de Kelsen, de la norma de mayor rango a la de menor rango:

| Nivel | Al lado |
|---|---|
| CP (Constitución Política) | Corte Constitucional |
| Ley | Congreso de la República |
| Decreto | Presidente de la República |
| Resolución | Ministerios |
| Ordenanza | — |

- En el curso anterior la pirámide era un GIF que se arma nivel por nivel.
  El GIF no llegó (la imagen enviada solo traía el primer cuadro, en blanco),
  así que la pirámide está dibujada con la página y se arma igual: baja nivel
  por nivel y después aparece el rótulo de cada uno. Así la letra se ve
  nítida, sirve en los dos temas y el modo automático la lee («Constitución
  Política. Corte Constitucional», «Ley. Congreso de la República»…).
- La captura del original solo deja ver hasta «Ordenanza», sin su rótulo, y
  asoma el borde de un nivel más abajo. Falta el GIF completo (o los nombres)
  para terminarla.
- Para agregar un nivel: otro `<li class="jl-niv">` en `.jl-pir`, y en el
  `<style>` su color (`--c`) y su recorte (`--a`, `--b`), que salen del
  triángulo completo y cambian para todos los niveles (el comentario del
  bloque explica cómo se calculan).
- En celular los rótulos pasan todos a la derecha de la pirámide, donde caben.

## Actividad de entrenamiento: Control operacional (módulo 3, láminas 41 y 42)

Al final del módulo 3, después de «Estándares de salud y seguridad». La
portada (lámina 41) es igual a las de los módulos 1 y 2 (clases `ae-*`, el
mismo trabajador de brazos cruzados) y «Realizar actividad» lleva a la
actividad (lámina 42).

La actividad son cuatro preguntas, una a la vez, armadas como en el curso
anterior: a la izquierda el enunciado y sus respuestas en píldoras verdes con
un círculo; a la derecha el trabajador, que pregunta a pregunta se va poniendo
los EPP (silueta gris → casco y gafas → protección auditiva → tapabocas); en
medio, la línea punteada con el número de la pregunta. Usa el mismo motor de
la actividad del módulo 2 (`qz-*`) con la variante `qz-lado`, bloque
`INDUCCION: CUESTIONARIO CON EL DIBUJO AL LADO` del `<style>`.

- Al elegir, la respuesta se pone azul oscuro, como en el original, con ✓ y
  anillo verde o ✕ y anillo rojo; si falló, la correcta queda marcada con ✓.
  Debajo sale «¡Correcto!» o «Incorrecto. La respuesta correcta es «…».».
- En el original se respondían las cuatro y el botón «Calificar» daba el
  puntaje. Aquí, igual que en el módulo 2, cada respuesta se califica al
  tocarla y al final «Ver resultado →» muestra el puntaje con «Repetir
  actividad». La barrera se cumple al llegar al final, sin exigir 4 de 4.
- En celular el dibujo va pequeño a la derecha del enunciado y la línea con el
  número queda acostada entre el enunciado y las respuestas.

| Pregunta | Respuesta correcta | Dónde lo dice el curso |
|---|---|---|
| 1 · ¿Evaluamos los requisitos legales para garantizar su cumplimiento? | Verdadero | Lámina 39, «Evaluación del Cumplimiento» |
| 2 · ¿La matriz IPVR gestiona peligros, riesgos y controles de tareas rutinarias/estándar? | Verdadero (por confirmar) | Láminas 31 y 33: el ATS es para la tarea no estándar; la IPVR cubre las actividades de todas las áreas |
| 3 · ¿Qué actividades requieren permiso de trabajo? | Todas las anteriores | Lámina 30, «Actividades que requieren permiso de trabajo» |
| 4 · La gestión de cambios incluye analizar los riesgos y definir controles | Verdadero | Lámina 35, paso 2 «Evaluar riesgos» |

Dibujos: `imagenes-induccion/act-co-1.png` … `act-co-4.png` (uno por
pregunta, fondo transparente). Se recortaron de las capturas del curso
anterior porque no llegaron los archivos originales; a la de la pregunta 2 le
faltaba el borde de arriba y se completó con el de la 3, que es el mismo
fondo. Si aparecen los originales, basta con reemplazarlos con el mismo nombre.

## Ejemplo del «Queso Suizo» (módulo 4, lámina 51)

Va después de «Modelo de causas del evento» (HSE-002) y lleva el mismo rótulo,
así que no sale el distintivo «Nuevo». Por defecto es oscura, entre la 50 (clara)
y «Reporte oportuno» (clara).

- **Izquierda:** el modelo de Reason. Es la tarjeta azul con la idea en verde
  («Conceptualiza el error humano…»), como en el material original. Debajo va
  el dibujo de las cuatro tajadas, con el marco en degradado.
- **Derecha:** el caso de la subestación eléctrica, capa por capa, con su
  clasificación HFACS (proceso operacional, limitación mental, no proporcionar
  orientación adecuada, técnica inadecuada). Cierra el «Camino causal HFACS»,
  que lo resume.
- **Línea roja:** las capas van numeradas en círculos color queso, y una línea
  roja los atraviesa y baja en punta hasta el camino causal. Es la flecha del
  dibujo: el error que pasa por los huecos de todas las defensas.
- **Tamaño del dibujo:** ocupa el alto que deja libre la columna del texto. En
  pantallas grandes se ve más grande, y nunca es lo que obliga a deslizar.
  - En 1366×768 cabe con el primer ajuste (`apretado`).
  - En 1280×600 hay que deslizar unos 40 px.
  - En tableta, la tarjeta y el dibujo van lado a lado, y las capas debajo.
  - En celular va todo en una columna.
- **Imagen:** `imagenes-induccion/queso-suizo.png` (1220×1018, 81 KB). Es la que
  llegó, reducida a 128 colores, sin el borde blanco sobrante y sin un punto
  rojo suelto que tenía sobre la cuarta tajada.
- **Voz:** dice «H F A C S» y «Rízon» (Reason, como en inglés).
- **Código:** las clases son `qs-*`.

## ¡Recuerda! (módulo 4, lámina 53)

Va después de «Reporte oportuno» y cierra el tema de reporte de eventos
(HSE-002). Lleva el mismo rótulo, así que no sale «Nuevo». Es clara, como la
52, y en el tema oscuro se ve oscura.

- **Tres mensajes en zigzag:** consultar con el supervisor o el área H&S,
  detener la actividad ante un riesgo grave inminente, y la frase del
  Ministerio de Trabajo. Cada uno lleva su ícono en un cuadro blanco con marco
  en degradado, montado sobre la caja. Como en el original, el del medio va
  al revés (ícono a la derecha).
- **Colores:** azul Holcim (#1d3f73) con letra blanca y, en el del medio, cian
  (#1bb4e4) como en el original. Sobre el cian la letra va azul oscuro y no
  blanca: blanco sobre ese cian no se lee bien (no pasa el contraste mínimo).
- **Alerta animada:** el GIF que llegó pesaba 487 KB. Se convirtió a video MP4
  (`recuerda-alerta.mp4`, 29 KB) que se repite solo y sin sonido, y queda
  `recuerda-alerta.png` (el primer cuadro) por si el video no carga.
- **Fuente:** «Ministerio de Trabajo Colombia» se ve debajo de la frase, pero
  la voz no la lee (`data-no-leer`).
- **Tamaños:** cabe sin deslizar en 1366×768, 1920×1080, 1280×600 (con el
  segundo ajuste) y tableta. En celular los íconos se achican y las cajas
  toman casi todo el ancho; en 390 de ancho cabe y en 360×740 se desliza un
  poco.
- **Íconos:** `recuerda-consulta.png` y `recuerda-acuerdo.png` (400×400, sin el
  margen blanco que traían, 8–10 KB).
- **Código:** las clases son `rc-*`.

## Procedimiento y señalización de los EPP (módulo 4, lámina 55)

Va después de «¿Qué son los EPP?» (54) y antes de «Generalidades de los EPP»
(56), con el mismo rótulo (HSE-003), así que no sale «Nuevo» y la voz no
repite el rótulo. Es clara, después de la 54, que es oscura.

- **Señal y textos:** la señal de uso obligatorio (protección facial,
  tapabocas y guantes) va en un cuadro blanco con marco en degradado, montado
  sobre la caja azul con los dos textos: la señalización de los EPP en los
  ingresos a las áreas operativas y el procedimiento de gestión de EPP. En
  computador la señal va a la izquierda; en tableta y celular, arriba, como en
  el original.
- **Resaltado:** «señalización de los EPP requeridos» y «evaluación de
  necesidades de uso de EPP» van en verde, para que se vean de un vistazo. Se
  quitó la coma entre el sujeto y el verbo («El procedimiento… contempla»).
- **Ver más:** la tarjeta gris de la lámina IPVR abre el diagrama de flujo del
  procedimiento (`documentos-induccion/epp-procedimiento.pdf`) en el visor del
  curso. El PDF se subió sin los datos internos de Illustrator (rutas de
  archivos de la computadora y una miniatura): pasó de 108 a 31 KB y se ve
  igual. El dibujo de la tarjeta (documento, foto, chat y video) está hecho en
  el propio HTML.
- **Voz:** lee el título y los dos textos y dice «E P P». No lee la invitación
  del «Ver más», y abrir el PDF no es obligatorio para avanzar.
- **Tamaños:** cabe sin deslizar en 1366×768, 1920×1080, 1280×600 (con el
  primer ajuste) y tableta. En celular hay que deslizar (unos 180 px en
  390×844).
- **Imagen:** `imagenes-induccion/epp-senal.png` (584×379, 24 colores,
  37 KB). Es la que llegó, con el fondo blanco limpio.
- **Código:** las clases son `ps-*`.

## Construcción (módulo 4, lámina 58)

Va después de «Generalidades de construcción» y lleva el mismo rótulo
(HSE-004), así que no sale «Nuevo» y la voz no lo repite. Es clara (variante
menta), entre la 57 y la 59, que son oscuras.

- **Izquierda:** dos rótulos verdes con su lista de puntos, como en «¿Qué son
  los EPP?». Primero los desafíos en la construcción (falta de competencia,
  falta de recursos, proyectos «pequeños» subestimados). Después lo que debe
  contemplar el estándar de construcción (reglas según el tamaño del proyecto,
  criterios de diseño y códigos en H&S, revisión de ingeniería y requisitos
  mínimos de seguridad y salud).
- **Derecha:** las portadas de los Standard Design Criteria (StDC) de Holcim,
  «Basic Requirements» y «Mechanical Equipment», con el marco en degradado. En
  tableta y celular van debajo de las listas.
- **Texto:** como en el original. Solo se corrigieron las tildes de «Revisión
  de ingeniería» y se quitó el punto final que tenía uno solo de los puntos.
- **Tamaños:** cabe sin deslizar en 1366×768 y 1920×1080, y en 1280×600 y
  tableta con el primer ajuste. En celular hay que deslizar unos 180–200 px.
- **Imagen:** `imagenes-induccion/stdc-portadas.jpg` (1000×688, 130 KB). La que
  llegó pesaba 328 KB; se pasó a JPG y se ve igual.
- **Voz:** lee el título, los dos rótulos y los siete puntos; «H&S» se dice
  «H y S».
- **Código:** las clases son `cx-*`.

## Fases del proyecto de construcción (módulo 4, lámina 59)

Va después de «Construcción» (58) y antes de «Lineamientos» (60), con el mismo
rótulo (HSE-004), así que no sale «Nuevo» y la voz no lo repite. Es oscura,
entre la 58 y la 60, que son claras.

- **Izquierda:** las portadas de los Standard Design Criteria (StDC) de Holcim,
  «Electrical Equipment Systems» y «Civil and Structural Works», con el marco
  en degradado.
- **Derecha:** las seis fases en orden (definición, planificación, ingeniería,
  construcción y demolición, puesta en marcha y evaluación), cada una con su
  número en un círculo de degradado y unidas por una línea vertical, como una
  línea de tiempo. En tableta y celular la lista va debajo de las portadas.
- **Texto:** como en el original. Solo «Puesta en Marcha» pasó a «Puesta en
  marcha», como el resto de las fases.
- **Voz:** lee el título y las seis fases. Los números no los lee: el orden ya
  lo da la lista.
- **Tamaños:** cabe sin deslizar en todos los tamaños probados, también en
  celular (390×844 y 360×740) y en tema claro.
- **Imagen:** `imagenes-induccion/stdc-portadas-2.jpg` (1000×508, 107 KB). La
  que llegó era un WebP de 139 KB; se le recortó el borde, se limpió el fondo
  blanco y se pasó a JPG.
- **Código:** las clases son `fp-*`.

## Lineamientos (módulo 4, lámina 60)

Va después de «Fases del proyecto de construcción» (59) y antes de «El
propósito del PSM» (61), con el mismo rótulo (HSE-004), así que no sale
«Nuevo» y la voz no lo repite. Es clara (variante menta), entre la 59, que es
oscura, y la 61, clara sin menta: así se distinguen también con el tema
forzado.

- **Franjas:** tres, en zigzag como en el original, cada una con su ícono en un
  círculo blanco del lado redondeado: verde (seguimiento y examen, ícono a la
  izquierda), celeste (gestión del cambio, a la derecha) y azul (formación,
  competencia y autorización, a la izquierda). La azul lleva la lista de puntos
  de siempre, con letra blanca.
- **Contraste:** sobre el verde y el celeste la letra va en azul oscuro, como
  en «¡Recuerda!», porque el blanco no llega al mínimo. Por lo mismo, cuando la
  voz lee esas franjas el contorno sale en azul oscuro en lugar de celeste.
- **Texto:** se corrigió «mediante el proyecto avanza» → «a medida que el
  proyecto avanza», «contra con una matriz» → «contar con una matriz» y la
  frase de gestión del cambio, a la que le faltaban comas y un «que». Los
  títulos van con mayúscula solo al inicio («Gestión del cambio»,
  «Formación, competencia y autorización», sin la coma antes de «y»).
- **Íconos:** el portapapeles es el GIF animado que ya tiene la reinducción
  (`imagenes/reporta(D35).gif`, el mismo dibujo), así que no se copió. Los
  otros dos son nuevos: `imagenes-induccion/lineamientos-cambio.png` y
  `lineamientos-formacion.png` (240×240, unos 5 KB cada uno), recortados para
  que llenen el círculo como el GIF.
- **Celular:** el ícono pasa arriba, al lado del título, y el texto va debajo a
  todo lo ancho, para que la columna no quede angosta.
- **Tamaños:** cabe sin deslizar en 1366×768, 1920×1080 y tableta, y en
  1280×600 con el ajuste automático. En celular hay que deslizar (unos 115 px en
  390×844 y 300 px en 360×740).
- **Voz:** lee el título, los tres títulos de las franjas, los dos textos y los
  tres puntos de la lista.
- **Código:** las clases son `ln-*`.

## Gestión de la seguridad de procesos (módulo 4, lámina 62)

Va después de «El propósito del PSM» (61) y antes de «Enfoque de seguridad de
procesos» (63), con el mismo rótulo (HSE-005), así que no sale «Nuevo» y la voz
no lo repite. Es oscura, entre la 61 y la 63, que son claras.

- **Subtítulo:** «Responsabilidad compartida: integridad y controles críticos»,
  en verde como los demás subtítulos del curso.
- **Compromisos:** cuatro, en dos columnas, cada uno con su ilustración en un
  marco con el degradado de Holcim, del lado de afuera: alcance total, a la
  izquierda; competencia y autorización, a la derecha; controles críticos, a la
  izquierda, y verificación pre‑arranque, a la derecha. Las cajas se alternan
  azul y celeste, y el título va resaltado como en el original: celeste sobre
  la caja azul y azul sobre la celeste.
- **Contraste:** sobre el celeste la letra va en azul oscuro, como en
  «Lineamientos», y el contorno de lectura de la voz sale en azul oscuro.
- **Texto:** el del original. El título va con mayúscula solo al inicio
  («Gestión de la seguridad de procesos») y «pre‑arranque» lleva un guion que no
  se parte, para que la palabra no quede cortada al final de la línea.
- **Voz:** lee el título, el subtítulo, los cuatro títulos y los cuatro textos.
  Deletrea PSME, CC y CMMS («P S M E», «C C», «C M M S»): se agregaron a la
  lista de siglas (`SIGLAS`), que solo aparecen en esta lámina.
- **Imágenes:** cuatro nuevas, `imagenes-induccion/psm-alcance.jpg`,
  `psm-competencia.jpg`, `psm-controles.jpg` y `psm-prearranque.jpg` (440×440,
  entre 43 y 47 KB cada una). Llegaron como PNG de unos 320 KB; se les quitó el
  borde oscuro de la izquierda y se pasaron a JPG. La reinducción no las tiene.
- **Tableta y celular:** en tableta los cuatro van en una columna. En celular
  la ilustración va arriba, al lado del título, y el texto debajo a todo lo
  ancho.
- **Tamaños:** cabe sin deslizar en 1366×768, 1920×1080 y tableta, y en
  1280×600 con el ajuste automático. En celular hay que deslizar (unos 410 px en
  390×844 y 560 px en 360×740).
- **Código:** las clases son `gs-*`.

## Enfoque de seguridad de procesos (módulo 4, lámina 63)

Va después de «Gestión de la seguridad de procesos» (62) y antes de «Cuatro
comportamientos clave» (64), con el mismo rótulo (HSE-005), así que no sale
«Nuevo» y la voz no lo repite. Es clara, entre la 62 y la 64, que son oscuras.

- **Planta con puntos:** el dibujo de la planta de cemento con los nueve puntos
  titilantes del original, en el mismo sitio y con los mismos colores (azules y
  naranjas). Al pasar el cursor por un punto, al tocarlo o al llegarle con el
  teclado sale un globo con su nombre. Sale un globo a la vez y se queda puesto
  hasta que se abre otro, se toca el dibujo fuera de los puntos o se pulsa Esc:
  así quien presenta puede soltar el ratón sin que el nombre se vaya. El globo
  no se sale del dibujo: si no cabe arriba va debajo, y a los lados se corre lo
  necesario.
- **Barrera:** hay que ver los nueve puntos para seguir («Explora todo (n/9)»),
  como en la rueda del SG-SST. Un punto visto deja de titilar, así se ve cuáles
  faltan. Con la flecha del teclado o el control de presentación, cada pulsación
  abre el punto siguiente, del 1 al 9. Al volver atrás a la lámina, queda como
  recién abierta.
- **Contraste:** en los puntos naranjas el número y el globo van con letra azul
  oscuro, porque el blanco no llega al mínimo.
- **Texto:** el del original, con mayúscula solo al inicio («Enfoque de
  seguridad de procesos», «Combustibles tradicionales (sólidos, líquidos,
  gas)»). La instrucción («Pase el cursor sobre los puntos titilantes…») va con
  el tú de las demás instrucciones del curso y dice también «toca», por el
  celular.
- **Voz:** lee el título y abre los puntos uno por uno, en orden, leyendo cada
  nombre; no dice la instrucción ni los números. Deletrea DSCOP («D S C O P»),
  que se agregó a la lista de siglas (`SIGLAS`).
- **Imagen:** `imagenes-induccion/planta-psm.png` (1282×670, 108 KB). Llegó
  como PNG de 1334×800 y 370 KB; se le recortó el cielo vacío y unas marcas
  sueltas del borde, se dejó el fondo de un solo color y se redujo a 16 colores,
  sin cambio visible. La reinducción no la tiene.
- **Tamaño:** la planta ocupa todo el alto que queda debajo del título, sin
  pasar del ancho, así que cabe sin deslizar en todos los tamaños probados,
  también en celular (1366×768, 1920×1080, 1280×600, tableta, 390×844 y
  360×740).
- **Código:** las clases son `pl-*`; la posición de cada punto va en `--x` y
  `--y`, en porcentaje del dibujo.

## Cuatro comportamientos clave: tarjetas con iconos (módulo 4, lámina 64)

- **Qué es:** debajo de las cuatro pestañas van cuatro tarjetas, como en el
  material original: «Ojos en el camino», «Mantener 3 puntos de contacto»,
  «Identificar y alertar» y «Mantener un lugar de trabajo limpio y seguro».
  Van en celeste y azul alternados, con el icono en un cuadro blanco de borde
  verde y la franja en degradado abajo (17-dic-2026).
- **Uso:** tocar una tarjeta abre su pestaña, y cuenta como vista igual que
  tocar la pestaña. La tarjeta de la pestaña abierta sube un poco y lleva un
  anillo verde, también cuando la abre el modo automático.
- **Contraste:** en las celestes la letra va azul oscuro, porque el blanco no
  llega al mínimo.
- **Voz:** las tarjetas no se leen (`data-no-leer`), porque repiten los
  nombres de las pestañas. La duración del modo automático no cambia.
- **Imágenes:** `imagenes-induccion/comportamiento-ojos.png`,
  `comportamiento-contacto.png` y `comportamiento-limpio.png` (256×256, unos
  7 KB cada una). Llegaron en WEBP de 640×640 y quietas; se redujeron y se les
  quitó el perfil de color. El triángulo no se duplicó: es el mismo aviso
  animado de «¡Recuerda!» (`recuerda-alerta`, MP4 con respaldo en PNG).
- **Tamaño:** cuatro en fila; en celular, dos por fila. Cabe sin deslizar en
  1366×768, 1920×1080 y 1024×768.
- **Código:** las clases son `cc4-*`. El enlace con las pestañas está justo
  después del motor de pestañas («MENÚ LATERAL DE VISTAS»).

## Descanso de 15 minutos (lámina 65)

A la mitad de la inducción, entre «Cuatro comportamientos clave» (64) y «Sala
de apoyo y lactancia materna» (66), las dos de HSE-006, hay una lámina de
descanso con cuenta atrás. Se eligió ese punto porque ahí va, más o menos, la
mitad del tiempo.

- El descanso tiene su propio rótulo, pero no corta el tema: la lámina que
  sigue continúa el de antes y no lleva «Nuevo». La voz sí repite «Bienestar y
  limpieza» al volver, para retomar.

- La cuenta arranca sola al llegar a la lámina. Se guarda la **hora en que
  empezó** (clave `induccion_descanso`, vence a las 24 horas), no los segundos
  que faltan: una recarga o una pestaña en segundo plano no la atrasa ni la
  reinicia.
- Mientras corre, el botón de abajo dice «Saltar descanso →» y la pestaña del
  navegador muestra el tiempo que falta (☕ 12:34 · Descanso).
- Al llegar a cero suena una campanita, el aro se pone verde y aparece
  «Continuar con la Inducción →».
- Avanzar mientras corre cuenta como saltarlo. Quien vuelva a la lámina
  después de saltarlo ve «Tomar el descanso ahora». Volver atrás no la detiene.
- Los minutos están en `MINUTOS_DESCANSO` (hoy 15). «Empezar de nuevo» y
  `?nuevo=1` borran el descanso guardado.
- En el **modo automático** (las dos versiones) no hay descanso: ninguna de
  las dos es tan larga. La lámina se salta (de la 64 pasa a la 66) y no cuenta
  en «Paso X / Y». Solo se toma a mano.

## Sala de apoyo y lactancia materna (módulo 4, lámina 66)

Es la primera después del descanso (65) y va antes de «Identificación de
peligros» (67, HSE-101). Lleva el rótulo de «Cuatro comportamientos clave»
(HSE-006 · Bienestar y limpieza). Es clara, después del descanso, que es
oscuro.

- **Arriba:** la ilustración de la mamá y el texto de entrada en una tarjeta
  gris clara, con el logo de Holcim de fondo, apenas visible, como en el
  original. La tarjeta es igual en los dos temas, porque el pelo del dibujo es
  casi negro y sobre fondo oscuro se perdería.
- **Abajo:** «¿Por qué son importantes estas salas?» en verde, los dos puntos
  con la línea de degradado de siempre y la franja azul del cierre, con la
  rayita blanca a la izquierda y el degradado abajo. A la derecha, la foto de
  la sala con el marco en degradado.
- **Texto:** el del original. Se arregló el final del primer párrafo, que
  tenía las comillas descuadradas («para trabajadores. “Salas de Apoyo y
  Lactancia Materna. “»): ahora dice «…nuestro espacio para trabajadores: las
  “Salas de apoyo y lactancia materna”.». «Filiales» va en minúscula.
- **Voz:** lee el título, el párrafo, el subtítulo, los dos puntos y la franja.
- **Imágenes:** dos nuevas. `imagenes-induccion/lactancia-ilustracion.png`
  (454×420, 19 KB) llegó como PNG de 2000×2000 y 394 KB con fondo
  transparente; se recortó al dibujo y se redujo a 96 colores, sin perder la
  transparencia. `imagenes-induccion/lactancia-sala.jpg` (576×641, 40 KB) llegó
  como PNG de 353 KB. Ninguna está en la reinducción. El logo de fondo es el de
  la reinducción (`imagenes/logo-esquina.png`), no una copia.
- **Tableta y celular:** en celular la ilustración queda a la izquierda y el
  texto la rodea; la foto pasa debajo de la franja.
- **Tamaños:** cabe sin deslizar en 1366×768, 1920×1080 y tableta, y en
  1280×600 con el ajuste automático. En celular hay que deslizar (unos 500 px en
  390×844 y 610 px en 360×740).
- **Código:** las clases son `sl-*`.

## Plan de gestión (módulo 4, lámina 69)

Va después de «Plan de gestión de tránsito» (68) y antes de «Inspecciones y
regla del hombre caído» (70), con el mismo rótulo (HSE-101), así que no sale
«Nuevo» y la voz no lo repite. Es clara, como el original.

La lámina «Operación de equipos móviles» («Los operadores deben…», cuatro
tarjetas), que venía después de esta, se quitó a pedido porque quedaba
repetida.

- **Medidas:** cuatro, cada una con su dibujo y su texto en un recuadro blanco
  con el borde del color del título, como en el original: «Avance en
  retroceso» en verde, «Peatones» en celeste y las dos de «Equipo pesado y
  vehículos ligeros» en azul. En la última, «Si no es posible separarlos…»
  va encima del dibujo, que es el que muestra lo que deben llevar los
  vehículos ligeros.
- **Distribución:** en computador, las cuatro en una fila; en tableta, de a
  dos (las del equipo pesado juntas, debajo); en celular, una debajo de otra.
- **Texto:** el del original, con «gerente de la unidad» en minúscula, como
  los demás cargos del curso.
- **Voz:** lee el título, los tres subtítulos y los textos. No describe los
  dibujos. Los cuatro tienen su descripción para lectores de pantalla; la de
  los vehículos ligeros dice lo que llevan (baliza, banderín, luces y
  materiales reflejantes).
- **Imágenes:** cuatro nuevas, `imagenes-induccion/plan-retroceso.jpg`,
  `plan-peatones.jpg`, `plan-equipo-pesado.jpg` y
  `plan-vehiculos-ligeros.jpg` (entre 13 y 17 KB). Llegaron así, pequeñas
  (unos 220 px de ancho), y se usan sin tocar; por eso se muestran casi a su
  tamaño, para que no se vean borrosas. La reinducción no las tiene.
- **Tamaños:** cabe sin deslizar en 1366×768, 1920×1080 y tableta, y en
  1280×600 con el ajuste automático. En celular hay que deslizar (unos 660 px en
  390×844 y 730 px en 360×740).
- **Código:** las clases son `pg-*`.

## Procedimiento de trabajo en alturas (módulo 4, lámina 71)

Va después de «Inspecciones y regla del hombre caído» (70, la última de
HSE-101) y antes de «Jerarquía de controles para trabajo en alturas» (72). Es
la primera de HSE-102 · Trabajo en alturas: el «Nuevo» lo lleva esta y ya no
«Jerarquía…», y la voz dice «Trabajo en alturas» aquí. Es clara, como el
original.

- **Arriba:** la franja gris con lo que se hace antes de empezar (ATS, permiso
  de trabajo y plan de rescate) y el icono del documento con el escudo; a la
  derecha, quiénes pueden trabajar en alturas, con los tres cursos en la lista
  de puntos de siempre. Debajo, la línea de degradado.
- **Abajo:** el recuadro amarillo con «Riesgos», la flecha doble y
  «Mitigación», y al lado el azul con «1,8 metros» y el dibujo de la distancia
  de caída. El azul es tan ancho como el dibujo, así los renglones del
  amarillo no se parten.
- **Pantallas bajas:** en un portátil con Windows al 125-150 % (1269×607,
  1349×625) o en 1280×600, con el recuadro debajo el dibujo quedaba de unos
  120 px y aun así había que deslizar. Ahí el azul pasa a la derecha, alto
  como la franja y el amarillo juntos, y «Riesgos» y «Mitigación» van lado a
  lado, con la flecha apuntando de uno al otro. Mismo contenido y colores.
- **Texto:** el del original, con estos arreglos: «Procedimiento de trabajo en
  alturas» (faltaba el «de»); «Las personas que trabajan en alturas deben
  tener aptitud médica y ser competentes» (decía «debe» y «competente»);
  «permiso de trabajo», «plan de rescate» y «Trabajadores autorizados» en
  minúscula, como en el resto del curso, y «1,8 metros» con coma decimal.
- **Voz:** lee el rótulo (tema nuevo), el título, la franja con los tres
  cursos, «Riesgos» y «Mitigación» con sus puntos y «1,8 metros». ATS lo
  deletrea. No describe el dibujo; para lectores de pantalla tiene su
  descripción (mal y bien, y las medidas: 0,6 m, 1,8 m, 1,75 m, 1,8 m y 1 m de
  factor de seguridad, 6,95 m en total).
- **Imágenes:** dos nuevas. `imagenes-induccion/alturas-distancia-caida.jpg`
  (616×792, 54 KB) llegó como PNG de 310 KB; en el dibujo decía «faccor de
  seguridad» y se corrigió a «factor». `imagenes-induccion/alturas-permiso.png`
  (240×240, 3 KB) llegó como WebP de 640×640; se recortó al icono, con fondo
  transparente y 64 colores. Ninguna está en la reinducción (el icono que más
  se le parece es otro: un documento con una X roja).
- **Tamaños:** cabe sin deslizar en 1920×1080, 1536×864, 1440×900, 1366×768,
  1280×720, 1024×768 y tableta, y en 1349×625, 1269×607 y 1280×600 con el
  ajuste automático. En celular hay que deslizar (unos 530 px en 390×844 y
  645 px en 360×740).
- **Código:** las clases son `al-*`; el cambio de las pantallas bajas está en
  `@media (max-height:700px) and (min-width:901px)`.

## PUE Sepultamiento en 3D (módulo 5, lámina 135)

«PUE · Sepultamiento por material» lleva desde el 22-dic un silo en 3D cortado
por la mitad. Los cuatro controles, sus textos y sus fotos son los mismos (salen
de `PUES`); los otros once PUE no cambian. No cambia la numeración.

| Escena | Lo que se ve |
|---|---|
| Al llegar, sin controles | Entra a destapar el silo, el material se mueve y queda atrapado |
| 1. Detección y mantenimiento | El sensor mide el nivel y la limpieza se hace sin entrar |
| 2. Aislamiento de energías | Se cierran, bloquean y etiquetan la entrada y la salida |
| 3. Arriba del nivel del material | Al pie (mal) y por encima del material (bien) |
| 4. Línea de vida | El material se hunde; la línea lo sostiene y el vigía está pendiente |

- **Hay que ver los cuatro para avanzar** (el botón dice «Explora todo (0/4)»).
  «Repetir» vuelve a pasar la escena y «Ver sin controles» regresa al comienzo.
- **Modo automático:** la voz abre cada control y espera a que la escena termine
  antes de pasar al siguiente (`dejarTerminar`, con un tope de unos segundos).
  La barrera (`req`) va en cada botón y no en la caja: la versión completa no
  lee lo que está dentro de una caja pendiente. **Pendiente en los otros once
  PUE:** ahí la barrera sigue en la caja y la voz completa solo lee el último
  control.
- **Código:** lista `PUE3D` y función `pue3d` en el `<script>`; clases `p3-*` más
  el marco `r3-*` de las Reglas HSE. Para pasar otro PUE a 3D: una fila en
  `PUE3D` y su modelo. Modelo: `js-induccion/silo-3d.js` (fuente en
  `js-induccion/fuente/silo-3d.src.js`). La gente, los colores y los letreros que
  comparten los modelos están en `fuente/gente.mjs`.
- **Sin 3D** sale la foto del control en grande y todo lo demás funciona igual.
  Con «reducir movimiento» activado queda quieta en el final de cada escena.

## Andamios en 3D (módulo 4, lámina 73)

«Trabajo en alturas (Andamios)» muestra desde el 22-dic un andamio en 3D que se
gira y se acerca. Reemplaza la tabla de tres columnas; los textos son los
mismos: los cuatro «Ten en cuenta», las dos tarjetas y el precinto, que ahora
es el punto 5. No cambia la numeración.

- **Tarjeta roja y tarjeta verde:** al tocarlas, el andamio pasa de «en montaje
  o desmontaje» (conos, cinta, piezas en el piso y la escalera tapada con
  candado) a «seguro para usar» (barandas, rodapiés y plataformas completas,
  escalera abierta). La que cuelga del andamio es la misma: `tarjetaroja(D49)`
  y `tarjetaverde(D49)` de la reinducción. Cada archivo trae frente y reverso;
  se recortan al abrir la lámina (`CORTES`), no se copió ninguna imagen.
- **Puntos 1 a 5:** están sobre el andamio y en la lista; tocar uno acerca la
  cámara y, si hace falta, cambia el estado (1 y 4, en montaje; 3, seguro).
  En el 2, «Ver el reverso» voltea la tarjeta. Tocarlo otra vez, o «Ver todo
  el andamio», aleja la vista.
- **Modo automático:** la voz lee las dos tarjetas y luego los cinco puntos, y
  el andamio muestra lo que se está leyendo, también en la versión de 40
  minutos. No se obliga a tocar nada para seguir.
- **Archivos:** `js-induccion/andamio-3d.js` (three.js 0.170, licencia MIT, más
  el modelo; 569 KB, unos 150 KB comprimido). Se pide al acercarse a la lámina
  y solo dibuja mientras está a la vista. El original para hacer cambios es
  `js-induccion/fuente/andamio-3d.src.js`; se compila con:

  ```bash
  npm i three@0.170.0 esbuild@0.24.0
  npx esbuild js-induccion/fuente/andamio-3d.src.js --bundle --minify --format=iife --global-name=Andamio3D --outfile=js-induccion/andamio-3d.js
  ```

  Al cambiarlo, subir también `VER_3D` en `index.html`, para que
  los navegadores no se queden con el anterior.
- **Sin 3D:** si el equipo no tiene WebGL o el archivo no llega, en lugar del
  andamio quedan las dos tarjetas en grande con un aviso, y todo el texto.
- **Movimiento:** con «reducir movimiento» activado en el equipo no gira solo ni
  anima el armado. Si la lámina no cabe, la rueda del mouse la desplaza en vez
  de acercar el andamio.
- **Contenido por validar:** el muro, los trabajadores, la línea de vida y el
  precinto celeste son una ilustración hecha para el curso; conviene que los
  revise alguien de alturas.
- **Tamaños:** cabe sin deslizar en 1920×1080, 1366×768, 1280×600 y 1024×768,
  también con el «Ver más» de los PDF activo (el andamio cede ese alto). En
  celular hay que deslizar (unos 490 px en 390×844).
- **Código:** clases `a3-*`.

## Guía visual de aislamiento de energías (módulo 4, lámina 74)

«Tipos de energía, bloqueo y pruebas» (74, HSE-103) ya tenía abajo un «Ver
más» con la guía visual de aislamiento de energías (clave `lototo_guia`). La
que llegó el 16-dic (`HSE-103-guia-visual.pdf`) es el mismo archivo, byte por
byte, que `documentos/lototo_guia.pdf` de la reinducción, así que no se copió:
se sigue leyendo de allá.

Lo que cambió es el rótulo, para que se reconozca como la guía: «Consulta la
guía visual de aislamiento de energías (bloqueo, etiquetado y pruebas).» Antes
decía «Profundiza en los tipos de bloqueo, etiquetado y pruebas.». La ventana
se titula «Guía visual · Aislamiento de energías». Se abre dentro del curso, y
«Abrir aparte ↗» la abre en otra pestaña, que en el celular es lo más cómodo.
La voz no lee el rótulo, como en las demás guías.

## Espacios confinados: conceptos básicos (módulo 4, lámina 76)

Primera lámina de HSE-104, entre «Elementos usados para el bloqueo y
etiquetado» (75) y «Las 5 Reglas de Oro», que pasa a la 77. Rótulo «HSE-104 ·
Espacios confinados» (tema nuevo, así que sale «Nuevo») y título «Conceptos
básicos», como en el original. Lámina oscura, para separar la 75 y la 77, que
son claras.

- **Izquierda:** «¿Qué es un espacio confinado?» con los tres puntos de
  siempre (`.lineat`).
- **Derecha:** el diagrama de flujo para saber si un espacio es confinado.
  Llegó como imagen (1000×800), pero puesta en la lámina la letra quedaba de
  unos 6 px en un portátil, así que se rehízo en HTML con los colores del
  original: rombos verdes para las preguntas, cajas azules, Inicio y Fin en
  celeste y flechas verde azulado con «Sí» y «No», sobre una tarjeta blanca con
  el marco en degradado. De la imagen solo se recortó el dibujo del permiso
  para trabajar.
- **Cambios frente al original:** «¿Que es…» → «¿Qué es…»; «Está diseñado…»
  sin signo de apertura → «¿Está diseñado…?»; «Si» → «Sí»; «Identificar en
  Inventario» → «inventario»; «las variables que hace» → «que hacen». El «No»
  de la tercera pregunta (¿es lo suficientemente grande…?) caía sobre
  «Eliminar el espacio confinado»; ahora llega a la línea de «No es un espacio
  confinado», como los otros dos «No»: si no cabe el cuerpo de un trabajador,
  no es un espacio confinado (es el tercer punto de la lista). En los rombos
  verdes y en Inicio/Fin la letra va en azul oscuro, porque el blanco no llega
  al contraste mínimo sobre esos colores. Para que quepa a lo ancho, la fila de
  abajo va de lado: permiso → medidas del sitio → Fin ← medidas del espacio
  confinado ← identificar en inventario.
- **Cómo está hecho:** cada figura es un `<p class="ec-n …">` con su posición y
  su tamaño en unidades de un lienzo de 1000×484 (`--x`, `--y`, `--w`, `--h`).
  La letra se mide en las mismas unidades (`cqw` del lienzo), así que todo
  crece y se encoge junto, como una imagen. Las flechas y los «Sí»/«No» son un
  SVG con el mismo `viewBox`. Para mover una caja se cambian sus cuatro números
  y la flecha que le llega.
- **Celular y tableta vertical (hasta 900 px de ancho):** el diagrama se vuelve
  vertical (lienzo de 400×1540, `--vx`, `--vy`, `--vw`, `--vh` y su propio
  SVG). Las preguntas bajan por la izquierda y los tres «Sí/No» que llevan a
  «No es un espacio confinado» van por una línea a la derecha. En el celular la
  tarjeta se sale 12 px del margen del texto para ganar ancho: la letra del
  diagrama queda de 12 a 13 px en 390×844.
- **Pantallas medianas (901 a 1179 px de ancho):** la lista va arriba y el
  diagrama debajo, a todo el ancho; así la letra del diagrama no baja de
  12 px, aunque haya que deslizar un poco.
- **Voz:** lee el rótulo, el título, la pregunta y los tres puntos. El diagrama
  no lo lee (para lectores de pantalla tiene una descripción en palabras), pero
  sus palabras sí cuentan para el tiempo de lectura del modo automático.
- **Imagen:** `imagenes-induccion/ec-permiso-trabajar.png` (206×149, 9 KB, 96
  colores, sin metadatos), recortada del diagrama sin el marco verde: el marco
  lo pone el CSS. No está en la reinducción.
- **Tamaños:** cabe sin deslizar en 1920×1080, 1536×864 y 1366×768, y en
  1280×600 con el ajuste automático (ahí el diagrama queda más chico). En
  1024×768 hay que deslizar unos 100 px; en celular, unos 1100 px (390×844 y
  360×740).
- **Código:** las clases son `ec-*`. El alto se resuelve como en la planta de
  la lámina 63: el cuerpo ocupa lo que queda debajo del título y el diagrama
  toma el menor entre ese alto y el ancho de su columna.
- **Debajo del diagrama (17-dic-2026):** la fuente («MinTrabajo, Guía de
  espacios confinados», no se lee en voz alta), el aviso «En todo espacio
  definido como confinado… se debe diligenciar el permiso de trabajo…» en una
  franja gris clara con la línea en degradado, y la clasificación: a la
  izquierda «Clasificación por tipo» (tipo 1 y tipo 2) y a la derecha los grados
  A, B y C en tarjetas gris claro con el título azul subrayado. Cambios frente
  al original: el punto y coma de «confinado; independientemente» pasó a coma,
  y los tipos empiezan con minúscula y terminan en punto, como las demás listas.
  Clases `ec-cl*`.
- **Tamaños desde que tiene la clasificación:** ya no cabe en una pantalla y
  se desliza en todos los tamaños. Para que el diagrama no se encoja, en
  pantallas de 1180 px o más deja de estirarse hasta el pie y guarda su tamaño
  de antes (el menor entre el ancho de su columna y el alto de la ventana menos
  300 px, con mínimo de 300 px). Medido: 913×446 en 1366×768, 939×458 en
  1920×1080 y 694×340 en 1280×600, igual que antes. La voz lee el aviso, los
  tipos y los grados: la versión completa del modo automático sube unos 34 s.

## Recuerda revisar antes de ingresar (módulo 4, lámina 77)

Segunda lámina de HSE-104, después de «Conceptos básicos» de espacios
confinados (17-dic-2026). Del original, de arriba abajo:

- **Controles:** cuatro tarjetas como las de la lámina 64 (clases `cc4`, aquí
  sin clic: `.fijo`): controles de acceso, atmosféricos, de incendios y
  explosiones, y de líquidos y sólidos de flujo libre. La voz sí las lee.
- **Antes de ingresar a un espacio confinado, revisa:** en verde a la
  izquierda, con la lista de seis puntos a la derecha (ATS o ITS y permiso,
  medición de atmósferas, LOTOTO, iluminación, vigía y plan de rescate).
- **Prohibición:** «Se prohíbe el ingreso… de manera individual o aislada», en
  una franja azul con la línea en degradado.
- **Niveles de seguridad para el ingreso:** la tabla de O₂, H₂S, CO y LEL con
  el estilo de tabla del curso (`.tbl`) y la nota «PPM: partes por millón».
- **Prueba funcional del detector:** dos tarjetas con foto, azul con letra
  blanca y celeste con letra azul oscuro (el blanco sobre celeste no llega al
  contraste mínimo).
- **Cambios frente al original:** decimales con coma y espacio antes del %
  («19,5 % a 22,5 %»), como en el resto del curso; «Identificar si se
  requiere…» → «Identifique si se requiere…», como los demás puntos; los
  nombres de la tabla con minúscula («(oxígeno)»); O₂ y H₂S con subíndice; y en
  la segunda foto «se realizará, garantizando que sean hechas con un gas
  patrón…» → «se realiza con un gas patrón…».
- **Imágenes:** `imagenes-induccion/ecr-acceso.png`, `ecr-atmosfera.png`,
  `ecr-incendio.png` y `ecr-liquidos.png` (256×256, 7-8 KB, de WEBP de 640×640
  sin animación), `ecr-bump.jpg` (503×255, 12 KB) y `ecr-calibracion.jpg`
  (739×486, 32 KB), sin metadatos. El termómetro se parece al
  `temperaturas(D73).gif` de la reinducción, pero es otro dibujo (rojo y de
  176 px); ninguna está en la reinducción.
- **Tamaño:** no cabe en una pantalla; se desliza (unos 600 px en 1366×768).
  En celular las tarjetas van de a dos y las fotos una debajo de la otra.
- **Voz:** lee todo, también la tabla celda por celda. En la versión de 40
  minutos tiene su guion (`GUION_40['4|Recuerda revisar antes de ingresar']`).
- **Corrimiento:** el curso pasa a 129 láminas; el examen es la 129 (índice
  128) y los cierres de módulo, 17, 27, 43, 104, 119 y 128.

## Controles críticos: envoltura de material (módulo 4, lámina 78)

Tercera lámina de HSE-104, después de «Recuerda revisar antes de ingresar»
(17-dic-2026). Lámina oscura; del original:

- **Izquierda:** la tabla del riesgo crítico «Envoltura de material» (franja
  azul, franja gris «Controles críticos» y los cuatro controles en dos
  columnas); la regla «No se puede trabajar dentro del silo con material
  encima de la cabeza» destacada con borde naranja; y las cuatro indicaciones
  de limpieza de silos.
- **Derecha:** la ilustración del original (cuatro escenas) con marco en
  degradado. Para lectores de pantalla tiene una descripción en palabras.
- **Abajo:** «Las unidades deberán presentar su solicitud de autorización para
  la limpieza de silos 30 días antes…», en la franja gris del aviso de la
  lámina 76 (`.ec-claviso`). En el original la solicitud es un enlace; aquí va
  en negrita, sin enlace, porque no llegó el documento.
- **Cambios frente al original:** «sólo» → «solo»; «un manejo estrictos» →
  «un manejo estricto»; «SIEMPRE» en negrita y minúscula (en mayúsculas la voz
  podía deletrearlo); «priorizar realizar la limpieza desde el exterior del
  mismo» → «priorizar hacerla desde el exterior»; «Si o solo si no se puede…»
  → «Solo si no se puede…»; y una coma antes de «y se deberá dejar
  documentada».
- **Imagen:** `imagenes-induccion/ccr-silos.jpg` (948×1003, 116 KB, de un WEBP
  sin animación). No está en la reinducción.
- **Tamaño:** cabe sin deslizar en 1920×1080; en 1366×768 se desliza unos
  200 px. Por debajo de 860 px de ancho, la ilustración va debajo del texto.
- **Voz y 40 minutos:** lee todo; tiene su guion
  (`GUION_40['4|Controles críticos']`).
- **Corrimiento:** el curso pasa a 130 láminas; el examen es la 130 y los
  cierres de módulo, 17, 27, 43, 105, 120 y 129.

## Formación y comportamientos prohibidos (módulo 4, lámina 79)

Cuarta y última lámina de HSE-104, después de «Controles críticos»
(17-dic-2026). Lámina clara; del original, de arriba abajo:

- **Formación:** tabla por rol (administrador del programa, supervisor o emisor
  de permisos, vigía, entrante y rescate) con la clase, la duración y el
  reentrenamiento, con el estilo de tabla del curso (`.tbl`) y el texto a la
  izquierda. En celular la tabla se desliza de lado.
- **Nota:** la capacitación en el uso, la prueba funcional y el ajuste de
  sensores de los equipos de medición de atmósferas, en una franja gris con
  «Nota:» en degradado.
- **Comportamientos prohibidos:** la ilustración a la izquierda (supervisor
  con lista de verificación y trabajador entrando por una boca de inspección) y
  a la derecha los cinco comportamientos, con el recuadro celeste «Cualquier
  persona en Holcim Colombia tiene autoridad para detener tareas inseguras…»
  (letra azul oscuro).
- **Guía visual:** «Da clic en el botón “Ver más” para conocer la guía visual
  de espacios confinados», en la franja gris de los PDF (`.pdfgris`). Abre
  `documentos-induccion/hse104-guia-visual.pdf` (16 páginas, 1,0 MB). Llegó con
  autor, palabras clave y XMP del programa con que se hizo; se guardó solo con
  el título («Espacios confinados · Guía visual (HSE-104)»). No está en la
  reinducción. **Como los demás PDF, se oculta cuando el administrador los
  desactiva** (hoy están desactivados); al activarlos, aparece.
- **Cambios frente al original:** «3 años (8 horas)» → «Cada 3 años (8
  horas)» y «1 Año (4 horas Horas)» → «Cada año (4 horas)», como las demás
  filas; «Curso Teórico práctico» → «Curso teórico-práctico»; «Horas» y
  «practica» → «horas» y «práctica»; «vigía de EC» → «vigía de espacios
  confinados» (la voz no deletrea); «Supervisor / Emisor» → «Supervisor o
  emisor»; punto y coma antes de «dichas capacitaciones»; y los
  comportamientos 3 a 5 redactados como los dos primeros («No informar al
  supervisor de los incidentes…», «El ingreso a un espacio confinado de
  cualquier persona que vaya a realizar una tarea de manera individual o
  aislada», «El ingreso sin antes haber realizado el monitoreo de la
  atmósfera»).
- **Imagen:** `imagenes-induccion/fm-entrada.jpg` (500×406, 49 KB).
- **Tamaño:** se desliza en todos los tamaños (unos 430 px en 1366×768 con los
  PDF apagados, 530 px con ellos).
- **Voz y 40 minutos:** lee la tabla celda por celda, la nota y los
  comportamientos; no lee la invitación al PDF. Tiene su guion
  (`GUION_40['4|Formación']`).
- **Corrimiento:** el curso pasa a 131 láminas; el examen es la 131 y los
  cierres de módulo, 17, 27, 43, 106, 121 y 130.

## Seguridad eléctrica: equipo de protección personal (módulo 4, lámina 81)

Segunda lámina de HSE-105, después de «Las 5 Reglas de Oro» (17-dic-2026).
Lámina clara (`.ee-lam`); del original, de arriba abajo:

- **Los tres EPP:** cada uno en su círculo de borde azul, con el nombre en un
  recuadro de borde azul oscuro: «Ropa de protección aislante de la
  electricidad», «Protección de los pies con aislamiento eléctrico» y «EPP
  dieléctricos». En celular siguen en tres columnas, más pequeños.
- **Cinco indicaciones:** a la derecha, en franjas azul y celeste alternadas,
  con la raya blanca vertical del original y la franja de abajo (degradado en
  las azules, azul en las celestes; en el celeste la letra va azul oscuro por
  contraste). A la izquierda, la ilustración (electricista con pértiga,
  herramientas aisladas y multímetro) con el marco del curso; queda fija arriba
  mientras se desliza.
- **Cambios frente al original:** «EPPS dieléctricos» → «EPP dieléctricos» (la
  sigla no lleva plural); «DIELECTRICOS» → «**dieléctricos**»; «Personal que
  trabaje…» → «El personal que trabaje…»; «cuarto de control de motores MCC,
  DEBE estar» → «cuarto de control de motores (**MCC**) **debe** estar»; y
  «técnico eléctrico competente Holcim» → «…competente de **Holcim**».
- **Imágenes:** `imagenes-induccion/ee-ropa.png`, `ee-botas.png` y
  `ee-auditiva.png` (256×256, recortadas al círculo con el fondo transparente
  afuera, 10 a 16 KB) y `ee-herramientas.jpg` (720×720, 77 KB). No están en la
  reinducción.
- **Tamaño:** cabe en 1920×1080; en 1366×768 se desliza unos 290 px.
- **Voz y 40 minutos:** lee los tres nombres y las cinco franjas; no lee
  «(Riesgo 2 HRC, NFPA 70E)» (`data-no-leer`), que sigue a la vista. Tiene su
  guion (`GUION_40['4|Equipo de protección personal (EPP)']`).
- **Corrimiento:** el curso pasa a 132 láminas; el examen es la 132 y los
  cierres de módulo, 17, 27, 43, 107, 122 y 131.

## Seguridad eléctrica: evita (módulo 4, lámina 82)

Tercera lámina de HSE-105, después de «Equipo de protección personal (EPP)»
(17-dic-2026). Lámina clara (`.ev-lam`), título «Evita»:

- **Cuatro tarjetas** como en el original: la ilustración arriba (con su X
  roja), la franja en degradado y la conducta a evitar abajo, en azul y celeste
  en diagonal (en el celeste, letra azul oscuro por contraste):
  trabajar sin estar autorizado, no informar los incidentes eléctricos al
  supervisor, usar herramientas que no son para trabajo eléctrico y permitir
  que una persona no autorizada trabaje en sistemas eléctricos.
- **Acomodo:** 2×2 en pantallas altas (1920×1080) y en una fila de cuatro en
  portátiles (alto de 820 px o menos y ancho de 1000 o más), para que quepa
  sin deslizar; en celular, una debajo de otra. Las ilustraciones van en el
  mismo marco (2:1, o 3:2 en la fila): las más altas se ven enteras sobre el
  color de la tarjeta (`.ajusta`, como la cuarta del original) y la de las dos
  escenas se recorta solo por la izquierda (`.ev-der`), o en la fila se ve
  entera apoyada abajo (`.ev-ancha`), para no perder al trabajador que recibe
  la descarga.
- **Guía visual:** «Da clic en el botón “Ver más” para conocer la guía visual
  de seguridad eléctrica», en la franja gris de los PDF (`.pdfgris`), debajo de
  las tarjetas. Abre `documentos-induccion/hse105-guia-visual.pdf` (16
  páginas, 1,3 MB). Llegó con el nombre de una persona como autora, el nombre
  del archivo de diseño y XMP; se guardó solo con el título («Seguridad
  eléctrica · Guía visual (HSE-105)»). No está en la reinducción. **Como los
  demás PDF, se oculta cuando el administrador los desactiva** (hoy están
  desactivados). Con la guía a la vista, en pantallas altas la cuadrícula 2×2
  se angosta a 860 px para que todo quepa.
- **Imágenes:** `imagenes-induccion/ev-sin-autorizacion.jpg` (748×428, 69 KB),
  `ev-no-informar.jpg` (760×332, 52 KB), `ev-herramientas.jpg` (760×355, 56
  KB) y `ev-permitir.jpg` (698×462, 72 KB). No están en la reinducción.
- **Voz y 40 minutos:** lee las cuatro conductas; guion propio
  (`GUION_40['4|Evita']`).
- **Corrimiento:** el curso pasa a 133 láminas; el examen es la 133 y los
  cierres de módulo, 17, 27, 43, 108, 123 y 132.

## Trabajo en caliente: sitios (módulo 4, lámina 86)

Segunda lámina de HSE-107, después de «Trabajo en Caliente» (17-dic-2026).
Lámina clara (`.hc-lam`), título «Sitios»; del original, dos paneles:

- **Panel amarillo «Sitios prohibidos»:** tres ilustraciones con marco blanco
  y su texto: en un espacio confinado, en alturas usando cilindros de gas
  (las dos arriba) y cerca de contenedores o estructuras con material
  combustible o inflamable (la ancha abajo).
- **Panel verde azulado «Sitios prohibidos»:** «Está prohibido realizar
  trabajo en caliente en cualquiera de las siguientes áreas sin la aprobación
  del jefe o director de planta (además del permiso de trabajo)», con los
  cinco sitios en una lista de puntos sobre una línea y separadores
  punteados; abajo, la señal «Prohibido trabajos en caliente» con marco en
  degradado.
- **Imágenes:** no llegaron por separado; se recortaron de la captura del
  original, sin sus marcos: `imagenes-induccion/hc-confinado.jpg` (163×161),
  `hc-alturas.jpg` (157×167), `hc-contenedores.jpg` (357×131) y
  `hc-prohibido.png` (150×201), de 11 a 21 KB. Son pequeñas: se muestran como
  mucho a unas 1,4 veces (180 y 400 px en pantallas bajas). Si llegan las
  originales, basta reemplazar los archivos con el mismo nombre.
- **Cambios frente al original:** «jefe/director» → «jefe o director»;
  «(Además del permiso…)» → «(además del permiso…)»; «contenedores/estructuras
  que contengan o han contenido» → «contenedores o estructuras que contengan
  o hayan contenido»; «(p.ej. … áreas que contienen atmósferas…)» → «(por
  ejemplo, … áreas con atmósferas…)».
- **Tamaño:** cabe en 1920×1080; en 1366×768 se desliza unos 100 px; en
  celular, un panel debajo del otro.
- **Voz y 40 minutos:** lee los textos de las ilustraciones, la frase de la
  aprobación y los cinco sitios (el segundo «Sitios prohibidos» no se repite).
  Guion propio (`GUION_40['4|Sitios']`).
- **Corrimiento:** el curso pasa a 134 láminas; el examen es la 134 y los
  cierres de módulo, 17, 27, 43, 109, 124 y 133.

## Izaje: peligros y consecuencias (módulo 4, lámina 88)

Segunda lámina de HSE-108, entre «Elevación y soporte de cargas» y «Conductas
prohibidas» (17-dic-2026). Primero quedó después de «Conductas prohibidas»; se
movió a pedido. **Ojo con los números:** el participante ve «Paso X / Y» sin
las láminas bloqueadas (hoy la 2 y la 20), así que desde la 21 el Paso es 2
menos que la lámina: esta es la lámina 88 y se ve como «Paso 86 / 133».
**Y en modo automático, uno menos todavía** después del descanso (la lámina
65, que ese modo se salta): desde la 66 el Paso automático es 3 menos que la
lámina. Al recibir un número, confirmar si viene del modo manual o del
automático (la voz y el resaltado de palabras delatan el automático).
Lámina clara (`.iz-lam`), título «Identifiquemos los peligros, riesgos y
controles para la labor»:

- **Ilustración:** las cinco situaciones de izaje del original (arriba, en
  rojo, lo que sale mal; abajo, en azul, el control de cada una):
  `imagenes-induccion/izaje-peligros.jpg` (900×719, 160 KB). No está en la
  reinducción.
- **Recuadro gris con borde azul:** «¿Cuáles son los peligros?» (6) y «¿Qué
  consecuencias genera?» (8), en dos columnas con puntos sobre una línea y
  separadores punteados.
- **Acomodo:** en el original el recuadro va debajo de la ilustración; aquí, en
  pantallas de 1100 px o más, van lado a lado para que quepa sin deslizar
  (1366×768 y 1920×1080). Más angosto, uno debajo del otro; en celular, las
  dos listas también.
- **Cambios frente al original:** «Cuales» y «Que» → «¿Cuáles…?» y «¿Qué…?»;
  «Perdidas» → «Pérdidas»; «contra la carga o accesorios de izaje» → «contra
  la carga o los accesorios de izaje»; todos los renglones con punto final.
- **Voz y 40 minutos:** lee las dos preguntas y los catorce renglones. Guion
  propio (`GUION_40['4|Identifiquemos los peligros, riesgos y controles para
  la labor']`).
- **Duración:** con esta lámina el ritmo Pausado pasa a «1 h 35» en el menú;
  Normal sigue en «1 h 20» (reloj 1:20:55) y Ágil en «1 h 10».
- **Corrimiento:** el curso pasa a 135 láminas; el examen es la 135 y los
  cierres de módulo, 17, 27, 43, 110, 125 y 134.

## Trabajo cerca al agua (módulo 4, lámina 90)

Lámina de HSE-110, después de «Conductas prohibidas» de HSE-108 y antes de
seguridad vial (HSE-111) (17-dic-2026). El participante la ve como «Paso 88»
(las láminas 2 y 20 están bloqueadas). Lámina clara (`.ag-lam`):

- **Panel azul** con el semicírculo gris a la izquierda y el icono del puente
  sobre el agua; a la derecha, la definición en verde y las cuatro medidas
  (inspeccionar pasarelas, plataformas, estructuras y escaleras; protección
  para la cabeza; centinela con comunicación; plan de rescate con
  dispositivos de flotación), con puntos sobre una línea celeste y
  separadores punteados. En celular el semicírculo pasa arriba.
- **Imagen:** `imagenes-induccion/agua-puente.png` (300×300, 8 KB, fondo
  transparente afuera). No es el `cercaagua(D62).png` de la reinducción (ese
  es un río con árboles).
- **Cambios frente al original:** el título «HSE - 110 Trabajo cerca al agua»
  quedó como rótulo «HSE-110 · Trabajo cerca al agua» y título «Trabajo cerca
  al agua», como las demás; «Trabajo llevado a cabo en, o adyacente a
  cualquier represa, tanque, etc la cual puede estar fluyendo» → «Trabajo
  llevado a cabo en, o junto a, cualquier represa, tanque u otro lugar donde
  el agua pueda estar fluyendo»; «un centinela en sitio que cuente con un
  medio para mantener comunicación» → «…en el sitio que tenga un medio para
  mantener la comunicación»; «incluyendo los dispositivo de flotación» →
  «incluidos los dispositivos de flotación».
- **Tamaño:** cabe en 1366×768 y 1920×1080.
- **Voz y 40 minutos:** lee la definición y las cuatro medidas. Guion propio
  (`GUION_40['4|Trabajo cerca al agua']`).
- **Duración:** el reloj del automático arranca en 1:21:23 en Normal; el menú
  sigue en «1 h 20» (Pausado 1 h 35, Ágil 1 h 10).
- **Corrimiento:** el curso pasa a 136 láminas (134 pasos con las dos
  bloqueadas); el examen es la 136 y los cierres de módulo, 17, 27, 43, 111,
  126 y 135.

## Identificación de peligros cerca al agua (módulo 4, lámina 91)

Lámina de HSE-110, justo después de «Trabajo cerca al agua» (17-dic-2026).
El participante la ve como «Paso 89» (las láminas 2 y 20 están bloqueadas).
Lámina clara (`.ip-lam`):

- **Arriba:** «Antes de desarrollar actividades cerca al agua se debe
  realizar:» y las tres condiciones (ATS o ITS; el trabajo en altura alineado
  con el procedimiento de alturas; todo el personal protegido) en la línea de
  puntos de siempre (`.lineat`).
- **Abajo:** cinco tarjetas que giran al pasar el cursor (las mismas
  `.flips4` de las otras láminas: con ratón basta pasar por encima; en
  celular, tocarlas), azul y verde alternadas, con el ícono al frente y la
  medida atrás: dispositivo de flotación aprobado, pruebas previas de los
  dispositivos, inspeccionar pasarelas y escaleras, vigía con comunicación
  permanente (nunca trabajar solos) y medidas según la condición del agua. En
  pantallas anchas van las cinco en fila; hasta 1000 px, 3 + 2 centradas; en
  celular, una debajo de otra.
- **Íconos:** `imagenes-induccion/ag-chaleco.png`, `ag-salvavidas.png`,
  `ag-lupa.png`, `ag-vigia.png` y `ag-ola.png` (100–120 px, fondo
  transparente: se les quitó el fondo de dibujos del original). No están en
  la reinducción.
- **Textos que no se veían completos en las capturas:** la tercera condición
  estaba cortada a la derecha («…por lo tanto, de…») y quedó «…por lo tanto,
  debe cumplir las siguientes medidas:»; la tarjeta de la condición del agua
  terminaba en dos puntos y quedó con punto final. Si el original sigue con
  otra cosa, se cambia ahí.
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768.
- **Voz y 40 minutos:** lee la introducción, las tres condiciones y el reverso
  de las cinco tarjetas (las abre una por una); la instrucción «Pasa el
  cursor…» no se lee. Guion propio
  (`GUION_40['4|Identificación de peligros#2']`: ya había una «Identificación
  de peligros» en el módulo 4, la de equipos móviles, por eso el `#2`).
- **Duración:** el reloj del automático arranca en 1:22:25 en Normal; el menú
  ya redondea Normal a «1 h 25» (Pausado 1 h 35, Ágil 1 h 15). Los rótulos
  fijos «Completa · 1 h 20 min» siguen igual (la voz no se tocó).
- **Corrimiento:** el curso pasa a 137 láminas (135 pasos con las dos
  bloqueadas); el examen es la 137 y los cierres de módulo, 17, 27, 43, 112,
  127 y 136.

## Permiso de trabajo cerca al agua (módulo 4, lámina 92)

Lámina de HSE-110, después de «Identificación de peligros» (la 91) y antes de
seguridad vial (17-dic-2026). El participante la ve como «Paso 90» (las
láminas 2 y 20 están bloqueadas). Lámina clara (`.pa-lam`):

- **Izquierda:** la ilustración del trabajador en el muelle
  (`imagenes-induccion/agua-muelle.jpg`, 640×640, 84 KB; no está en la
  reinducción), con marco verde arriba y a la izquierda y azul marino abajo y
  a la derecha, como en el original.
- **Derecha:** las tres reglas en la línea de puntos (rutinarias con ITS y
  plan de rescate: sin permiso; no rutinarias: ATS y permiso; las que
  requieren permiso) y debajo, con viñeta, «Trabajo sobre un muelle o debajo
  de un muelle donde exista peligro de caída al agua». En pantallas de menos
  de 860 px la foto pasa arriba.
- **Título:** el original solo tenía el rótulo; se le puso «Permiso de
  trabajo cerca al agua» (la clave de la lámina sale del título).
- **Cambios frente al original:** «que tenga documentado el ITS y plan de
  rescate» → «que tengan documentados el ITS y el plan de rescate»; «Las
  siguientes actividades de trabajo cerca al agua o actividades realizadas en
  los siguientes lugares» → «…cerca al agua, o las que se realicen en los
  siguientes lugares».
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768.
- **Voz y 40 minutos:** lee las tres reglas y el muelle. Guion propio
  (`GUION_40['4|Permiso de trabajo cerca al agua']`).
- **Duración:** el reloj del automático arranca en 1:22:54 en Normal; el menú
  sigue en «1 h 25» (Pausado 1 h 35, Ágil 1 h 15).
- **Corrimiento:** el curso pasa a 138 láminas (136 pasos con las dos
  bloqueadas); el examen es la 138 y los cierres de módulo, 17, 27, 43, 113,
  128 y 137.

## Nuestras tecnologías en seguridad vial (módulo 4, lámina 94)

Lámina de HSE-111, después de «Contexto de seguridad vial Holcim» (la 93) y
antes de «Alcance y requisitos» (17-dic-2026). El participante la ve como
«Paso 92» (las láminas 2 y 20 están bloqueadas). Lámina clara (`.tv-lam`):

- **Izquierda:** la infografía «Tecnologías · IVMS – Control satelital 24
  horas» (mixer con aceleración brusca, exceso de velocidad, frenada brusca y
  horas de fatiga), `imagenes-induccion/vial-tecnologias.jpg` (640×778,
  86 KB; se le quitó el blanco de abajo; no está en la reinducción). Marco
  azul marino arriba y a la derecha y verde abajo y a la izquierda, como en el
  original. Su ancho sale del alto de la pantalla para que quepa sin achicar
  la letra.
- **Derecha:** el título verde «Algoritmo de Scorecard para ver el
  comportamiento del conductor y su retroalimentación» y las tres franjas:
  Rojo (penalización), Naranja (penalización) y Verde (recompensa).
- **Cambios frente al original:** «para ver comportamiento del conductor y
  retroalimentación» → «para ver el comportamiento del conductor y su
  retroalimentación»; los corchetes de «Rojo [Penalización]» pasaron a dos
  columnas dentro de cada franja.
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768.
- **Voz y 40 minutos:** la voz completa lee el título y las tres franjas (el
  texto de la infografía es imagen). Guion propio
  (`GUION_40['4|Nuestras tecnologías en seguridad vial']`), que sí nombra el
  IVMS y lo que mide.
- **Duración:** el reloj del automático arranca en 1:23:03 en Normal; el menú
  sigue en «1 h 25».
- **Corrimiento:** el curso pasa a 139 láminas (137 pasos con las dos
  bloqueadas); el examen es la 139 y los cierres de módulo, 17, 27, 43, 114,
  129 y 138.

## Cámaras ADAS (módulo 4, lámina 95)

Lámina de HSE-111, después de «Nuestras tecnologías en seguridad vial» (la
94) y antes de «Alcance y requisitos» (18-dic-2026). El participante la ve
como «Paso 93» (las láminas 2 y 20 están bloqueadas). Lámina clara
(`.ad-lam`):

- **Arriba:** «Objetivo» y «Solución propuesta» en cajas grises con el filo
  degradado verde-azul y el rótulo en degradado, como en el original.
- **Al medio:** a la izquierda, el mensaje «¡Más seguridad, más confianza,
  más apoyo para ti en cada viaje!…»; a la derecha, «Alertas en cabina y
  plataforma» y la cámara Surfsight AI-12 con marco azul y verde
  (`imagenes-induccion/adas-dashcam.jpg`, 900×292, 19 KB; el rótulo de la
  cámara va como texto, no dentro de la imagen, y la voz no lo lee).
- **Abajo:** las seis alertas con su ícono redondo y el rótulo en caja de
  borde azul: no uso de celular, distractores, fatiga (bostezo), peligro
  ¡atención!, no uso de cinturón y tapar la cámara del vehículo. Seis en
  fila; tres por fila hasta 900 px y dos en celular. Íconos
  `imagenes-induccion/adas-celular.png`, `adas-distractores.png`,
  `adas-fatiga.png`, `adas-peligro.png`, `adas-cinturon.png` y
  `adas-camara.png` (200×200, gris con transparencia y disco blanco adentro,
  13–21 KB). Nada de esto está en la reinducción.
- **Título:** «Cámaras ADAS - IA seguridad vial» → «Cámaras ADAS: IA para la
  seguridad vial».
- **Cambios frente al original:** «Mejorar la gestión de flota y seguridad de
  la flota de HOLCIM mediante la implementación de tecnología de Cámaras con
  IA – ADAS» → «Mejorar la gestión y la seguridad de la flota de Holcim
  mediante la implementación de tecnología de cámaras con IA (ADAS)»; «para
  monitoreo de conductores, identificación de eventos relacionados con los
  hábitos de Conducción» → «para el monitoreo de los conductores y la
  identificación de eventos relacionados con los hábitos de conducción»;
  «Alertas en Cabina y Plataforma» → «Alertas en cabina y plataforma»;
  «TAPAR CAMARA DE VEHIÚCLO» → «Tapar la cámara del vehículo».
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768.
- **Voz y 40 minutos:** lee las dos cajas, el mensaje, el subtítulo y los
  seis rótulos. Guion propio
  (`GUION_40['4|Cámaras ADAS: IA para la seguridad vial']`).
- **Duración:** el reloj del automático arranca en 1:23:42 en Normal; el menú
  sigue en «1 h 25» (Ágil 1 h 15).
- **Corrimiento:** el curso pasa a 140 láminas (138 pasos con las dos
  bloqueadas); el examen es la 140 y los cierres de módulo, 17, 27, 43, 115,
  130 y 139.

## Protocolo para personal con radios (módulo 4, lámina 101)

Lámina de trabajo en solitario («Otros controles de seguridad»), después de
«Comportamientos prohibidos» (la 100) y antes de asbestos (HSE-201)
(18-dic-2026). El participante la ve como «Paso 99» en modo manual y «Paso
98» en automático. Lámina clara (`.rd-lam`):

- **Izquierda:** los cinco pasos, cada uno con su número en un círculo
  degradado verde-azul (contador CSS; el texto va en un `span` para que las
  negritas sigan en la misma línea).
- **Derecha:** la ilustración del operario con el radio en la cantera
  (`imagenes-induccion/radio-protocolo.jpg`, 640×640, 85 KB; no está en la
  reinducción), con marco azul marino arriba y a la derecha y verde abajo y a
  la izquierda. Su ancho sale del alto de la pantalla. En pantallas de menos
  de 860 px la foto pasa abajo.
- **Rótulo:** «Otros controles de seguridad · Trabajo en solitario», como la
  lámina anterior.
- **Cambios frente al original:** «disponibilidad y funcionalidad del radio o
  mecanismo de monitoreo» → «disponibilidad y el funcionamiento del radio o
  del mecanismo de monitoreo»; «Realice su ATS “Análisis de tarea Segura” o
  revise su ITS “Instructivo de Trabajo Seguro” donde…» → «Realice su ATS
  (análisis de tarea segura) o revise su ITS (instructivo de trabajo
  seguro), donde…»; «comunicación o monitoreo o reporte» → «comunicación,
  monitoreo o reporte»; «en su área o equipo de trabajo, en equipo de
  monitoreo en su estado de salud» → «en su área o equipo de trabajo, en el
  equipo de monitoreo o en su estado de salud».
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768.
- **Voz y 40 minutos:** lee los cinco pasos. Guion propio
  (`GUION_40['4|Protocolo para personal con radios']`).
- **Duración:** el reloj del automático arranca en 1:24:13 en Normal; el menú
  sigue en «1 h 25».
- **Corrimiento:** el curso pasa a 141 láminas (139 pasos con las dos
  bloqueadas); el examen es la 141 y los cierres de módulo, 17, 27, 43, 116,
  131 y 140.

## Controles de emergencia (módulo 4, lámina 102)

Lámina de trabajo en solitario («Otros controles de seguridad»), después de
«Protocolo para personal con radios» (la 101) y antes de asbestos
(18-dic-2026). El participante la ve como «Paso 100» en modo manual y «Paso
99» en automático. Primero quedó antes del protocolo de radios porque el
pedido decía «después del 98, o sea el nuevo 99» y se leyó con la numeración
manual; el número venía del modo automático (en él, el descanso no cuenta),
así que se pasó después del protocolo. Lámina clara (`.ce-lam`):

- **Tres controles en columnas:** cada uno con su ilustración enmarcada
  (azul marino arriba y a la derecha, verde abajo y a la izquierda) montada
  sobre un panel de color con el número en un cuadro; los paneles alternan
  azul marino, celeste y azul marino, y el número va del color contrario. En
  celular, uno debajo de otro.
  1. Comunicación, monitoreo o reporte con intervalos no mayores de 1 hora.
  2. Si falla, el seguimiento empieza a los 10 minutos aproximadamente (o en
     el tiempo de cada protocolo).
  3. Sin contacto ni monitoreo positivo, se activa el plan de emergencia.
- **Imágenes:** la 1 es la misma del protocolo de radios
  (`radio-protocolo.jpg`, se comprobó que es idéntica y no se duplicó); las
  otras dos son nuevas: `imagenes-induccion/emergencia-seguimiento.jpg` y
  `emergencia-plan.jpg` (480×480, 64 y 49 KB). Ninguna está en la
  reinducción.
- **Rótulo:** «Otros controles de seguridad · Trabajo en solitario».
- **Cambios frente al original:** «se debe tener establecido comunicación o
  monitoreo o reporte» → «se debe tener establecida la comunicación, el
  monitoreo o el reporte»; «se inicia seguimiento diez (10) minutos
  aproximadamente o el tiempo estipulado» → «se inicia el seguimiento a los
  10 minutos aproximadamente, o en el tiempo estipulado» (el número va en
  cifras para que la voz no diga «diez diez»); «Plan de Emergencia» → «plan
  de emergencia».
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768.
- **Voz y 40 minutos:** lee los tres controles (los números de los cuadros
  no). Guion propio (`GUION_40['4|Controles de emergencia']`).
- **Duración:** el reloj del automático arranca en 1:24:43 en Normal; el menú
  sigue en «1 h 25».
- **Corrimiento:** el curso pasa a 142 láminas (140 pasos con las dos
  bloqueadas); el examen es la 142 y los cierres de módulo, 17, 27, 43, 117,
  132 y 141.

## Asbestos con fotos (módulo 4, lámina 103)

La lámina «Asbestos» (HSE-201) ya existía sin imágenes; el 18-dic-2026 se le
pusieron las cinco fotos del original. El participante la ve como «Paso 101»
en modo manual y «Paso 100» en automático.

- **Arriba:** el texto (definición, usos) a la izquierda y, a la derecha, la
  foto de las fibras con el rótulo «Asbesto» en la franja azul marino con
  filo degradado (la voz no lee ese rótulo).
- **Abajo:** los cuatro ejemplos (aislamiento de tuberías, tejas onduladas
  de fibrocemento, pastillas de freno y baldosas de vinilo) ahora son
  tarjetas con su foto arriba y el rótulo en la franja de color, como en el
  original.
- **Fotos:** `imagenes-induccion/asbesto-fibras.jpg`, `asbesto-tuberias.jpg`,
  `asbesto-tejas.jpg`, `asbesto-frenos.jpg` y `asbesto-baldosas.jpg` (600 px
  de ancho, 30–57 KB; se recortaron sin la franja de texto de las capturas).
  No están en la reinducción.
- **Tamaño:** el alto de las fotos de los ejemplos sale del alto de la
  pantalla (`clamp(64px, 100vh − 640px, 170px)`); en pantallas de 640 px de
  alto o menos la foto de las fibras se achica. Cabe en 1366×768, 1920×1080,
  1280×600 y 1024×768; en celular va todo en una columna.
- **Voz:** igual que antes (no cambió el texto).

## Formato de inspección de asbesto (módulo 4, lámina 104)

Segunda lámina de HSE-201, después de «Asbestos» (la 103) y antes de
sustancias peligrosas (HSE-202) (18-dic-2026). El participante la ve como
«Paso 102» en modo manual y «Paso 101» en automático. Lámina clara
(`.fa-lam`):

- **Banda azul marino** con la regla general («Todas las plantas… deben
  evitar el uso de materiales que contengan asbesto…»), con la línea blanca a
  la izquierda y el filo degradado abajo, como en el original.
- **Panel celeste** con la explicación de la lista de chequeo y, a la
  derecha, el semicírculo gris con el ícono del formato
  (`imagenes-induccion/asbesto-lista.png`, 192×195, 15 KB: recortado de la
  captura, con el fondo gris vuelto transparente). En celular el semicírculo
  pasa abajo.
- **Título:** «Formato de inspección de materiales con contenido de
  Asbesto» → «…de asbesto».
- **Cambios frente al original:** «…para ello debe diligenciar la “Lista de
  chequeo identificación y/o manejo…”. este documento es una guía… a tener en
  cuenta en caso de tener presencia de asbestos…» → «…Para ello debe
  diligenciar la «Lista de chequeo: identificación y/o manejo de la presencia
  de asbesto en las operaciones de Holcim Colombia». Este documento es una
  guía para identificar los aspectos de control necesarios en caso de que
  haya asbesto…». El nombre de la lista va en negrita.
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768.
- **Voz y 40 minutos:** lee la banda y el panel. Guion propio
  (`GUION_40['4|Formato de inspección de materiales con contenido de
  asbesto']`).
- **Duración:** el reloj del automático arranca en 1:25:21 en Normal; el menú
  sigue en «1 h 25».
- **Corrimiento:** el curso pasa a 143 láminas (141 pasos con las dos
  bloqueadas); el examen es la 143 y los cierres de módulo, 17, 27, 43, 118,
  133 y 142.

## Procedimiento sustancias peligrosas (módulo 4, lámina 107)

Tercera lámina de HSE-202, entre «Pictogramas» (la 106) y «Etiqueta de
seguridad» (la 108) (18-dic-2026). Se ve como «Paso 105» en modo manual y
«Paso 104» en automático. Primero quedó después de la etiqueta (Paso 106 en
manual) y el usuario la corrigió: «este es 105 no 106», con una captura en
modo manual. Lámina clara (`.sp-lam`):

- **Seis tarjetas en 3 × 2**, como en el original: arriba la imagen sobre
  fondo gris con el filo degradado y debajo el panel con el texto (celeste,
  azul marino, celeste en cada fila; en el celeste el texto va oscuro para que
  se lea bien). La imagen se mide por el alto de la pantalla
  (`(100vh − 520px) / 2`, entre 64 y 180 px) para que las dos filas quepan sin
  deslizar. Dos columnas por debajo de 900 px y una en celular.
- **Imágenes** (`imagenes-induccion/sustancias-*.jpg`, 400×300, 10–35 KB, sin
  metadatos; no estaban en la reinducción): `ficha` (ficha de datos de
  seguridad), `etiqueta` (etiqueta SGA), `matriz` (matriz de compatibilidad),
  `kit` (kit de derrames), `lavaojos` y `senal` (señal de productos químicos).
- **Cambios frente al original:** «…un inventario y Fichas de datos de
  seguridad…» → «…un inventario y las fichas de datos de seguridad…»;
  «…Sistema Globalmente Armonizado – GA» → «…(SGA)», como en la lámina
  anterior; «Contar con Elementos…» → «elementos»; «Prohibido fumar y Solo
  personal autorizado» → en minúscula y en negrita.
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768.
- **Voz y 40 minutos:** lee el título y las seis tarjetas. Guion propio
  (`GUION_40['4|Procedimiento sustancias peligrosas']`).
- **Duración:** el reloj del automático arranca en 1:25:47 en Normal; el menú
  sigue en «1 h 25».
- **Corrimiento:** el curso pasa a 144 láminas (142 pasos con las dos
  bloqueadas); el examen es la 144 y los cierres de módulo, 17, 27, 43, 119,
  134 y 143.

## Fichas de datos de seguridad (módulo 4, lámina 108)

Cuarta lámina de HSE-202, después de «Procedimiento sustancias peligrosas»
(la 107) y antes de «Etiqueta de seguridad» (ahora la 109) (18-dic-2026). El
usuario pidió «después del 105, o sea la 106», en modo manual: se ve como
«Paso 106» en manual y «Paso 105» en automático. Lámina clara (`.fd-lam`):

- **Izquierda:** la definición en la banda celeste (línea blanca a la
  izquierda y filo azul marino abajo, como en el original) y la franja gris
  «Ver más» (`.pdfgris`) con el PDF de la ficha
  (`documentos-induccion/hse202-ficha-datos-seguridad.pdf`, 2 páginas, 203
  KB: qué verificar en una ficha y sus 16 secciones; solo con título, sin
  XMP; no estaba en la reinducción). Como todos los PDF, se oculta mientras
  el administrador los tenga apagados.
- **Derecha:** el subtítulo «Decreto 1496 de 2018 · SGA» con su línea
  degradada y el ciclo de vida de los productos químicos
  (`imagenes-induccion/sustancias-ciclo-vida.jpg`, 836×774, 108 KB: recortado
  de la captura, sin metadatos), medido por el alto de la pantalla. En
  celular, una columna.
- **Cambios frente al original:** título «Fichas de datos de seguridad - FDS»
  → «… (FDS)»; subtítulo «Decreto 1496 del 2018 SGA» → «Decreto 1496 de 2018
  · SGA». El texto del «Ver más» es nuevo («…cómo verificar una ficha de
  datos de seguridad y sus 16 secciones»).
- **«Ver más» de la etiqueta:** el usuario mandó la captura del original de
  «Etiqueta de seguridad», con el «Ver más» en la franja gris con el ícono de
  documento, imagen, chat y video. Esa lámina pasó de la franja azul a la
  gris, con el texto «Da clic en el botón “Ver más” para conocer cómo
  almacenar de acuerdo a la compatibilidad» (mismo PDF `etiqueta_guia`).
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768, con los PDF
  apagados y encendidos.
- **Voz y 40 minutos:** lee la banda, el subtítulo y, con PDF, la franja.
  Guion propio (`GUION_40['4|Fichas de datos de seguridad (FDS)']`), corto:
  con esta lámina el reloj de la versión de 40 llega a 0:42:15 y a partir de
  0:42:30 el menú redondea a «45 min». También se acortó el de
  «Procedimiento sustancias peligrosas». Hay poco margen para guiones nuevos
  en la versión de 40.
- **Duración:** el reloj del automático arranca en 1:26:06 en Normal; el menú
  sigue en «1 h 25».
- **Corrimiento:** el curso pasa a 145 láminas (143 pasos con las dos
  bloqueadas); el examen es la 145 y los cierres de módulo, 17, 27, 43, 120,
  135 y 144.

## Vigilancia (módulo 4, lámina 112)

Tercera lámina de HSE-203, después de «Control de hábitos y comportamientos»
(la 111) y antes de «Ergonomía» (ahora la 113) (18-dic-2026). El usuario
pidió «la 110, o sea después de la 109», contando en modo manual: se ve como
«Paso 110» en manual y «Paso 109» en automático. Las cuatro capturas del
original (dos de cada vigilancia) van en una sola lámina clara (`.vg-lam`):

- **Dos columnas lado a lado:** cabecera «Vigilancia ambiental» (azul marino)
  y «Vigilancia médica» (celeste), las dos con el filo degradado abajo; la
  flecha verde hacia abajo (SVG) y siete medidas en cuadros blancos con borde
  azul marino. En celular, una columna debajo de la otra.
- **Cambios frente al original:** «Vigilancia medica» → «médica»;
  «Controles administrativo» → «administrativos»; «Medidas de control de
  ruido – inspecciones a la fuente» → «…: inspecciones a la fuente».
- **Voz:** ahora dice «80 decibeles» donde el texto dice «80 dB» (regla nueva
  en `pronunciar`, para cualquier número seguido de «dB»).
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768.
- **40 minutos:** guion propio y corto (`GUION_40['4|Vigilancia']`). Para que
  el menú siga en «40 min» se acortaron también los guiones de
  «Identificación de peligros» (91) y «Cámaras ADAS» (95); ninguno de esos
  temas sale en el examen. Reloj de la versión de 40: 0:41:56 (el menú pasa a
  «45 min» hacia 0:42:20).
- **Duración:** el reloj del automático arranca en 1:26:31 en Normal; el menú
  sigue en «1 h 25».
- **Corrimiento:** el curso pasa a 146 láminas (144 pasos con las dos
  bloqueadas); el examen es la 146 y los cierres de módulo, 17, 27, 43, 121,
  136 y 145.

## Sistema de vigilancia epidemiológica: DME (módulo 4, lámina 114)

Segunda lámina de HSE-204, después de «Ergonomía» (la 113) y antes de
«Vibración» (ahora la 115) (18-dic-2026). El usuario pidió «después de la
111, o sea la 112», en modo manual: se ve como «Paso 112» en manual y «Paso
111» en automático. Lámina clara (`.sv-lam`):

- **Diagrama en HTML** (no imagen, para que se vea nítido y lo lea la voz):
  marco con borde degradado; píldora degradada «Sistema de vigilancia
  epidemiológico», tallo gris con dos puntos, píldora azul marino
  «Identificación» y la barra que baja a cuatro píldoras verdes (postura,
  esfuerzo, movimiento, manipulación de cargas). Los extremos de la barra se
  calculan con el espacio entre columnas (`--g`) para caer en el centro de
  cada píldora. En celular las hojas van de 2 en 2 y sin la barra.
- **Banda azul marino** con la línea blanca a la izquierda y el filo
  degradado: «Alrededor de un tercio de nosotros adquiere malas posturas en
  el trabajo, porque no seguimos las recomendaciones ergonómicas».
- **Título:** «S.V.E. - D.M.E. Sistema de Vigilancia Epidemiológica -
  Prevención Desórdenes Musculoesqueléticos» → «Sistema de vigilancia
  epidemiológica: prevención de desórdenes musculoesqueléticos» (sin las
  siglas, que la voz leería letra por letra).
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 (regla compacta por
  debajo de 640 px de alto) y 1024×768.
- **40 minutos:** guion corto propio. Reloj de la versión de 40: 0:42:03; el
  menú sigue en «40 min», con muy poco margen.
- **Duración:** el reloj del automático arranca en 1:26:45 en Normal; el menú
  sigue en «1 h 25».
- **Corrimiento:** el curso pasa a 147 láminas (145 pasos con las dos
  bloqueadas); el examen es la 147 y los cierres de módulo, 17, 27, 43, 122,
  137 y 146.

## Factores de riesgo de DME (módulo 4, lámina 115)

Tercera lámina de HSE-204, inmediatamente después del sistema de vigilancia
epidemiológica (la 114) y antes de «Vibración» (ahora la 116)
(18-dic-2026). Se ve como «Paso 113» en manual y «Paso 112» en automático.
Lámina clara (`.fr-lam`):

- **Cuatro filas, una por factor:** el nombre en la caja azul marino
  (mayúsculas por CSS), la flecha verde (SVG) y la descripción en la caja
  celeste (letra oscura). Las filas se miden por el alto de la pantalla
  (`(100vh − 330px) / 4.6`, entre 54 y 96 px) y quedan iguales. En celular
  cada fila se apila y la flecha apunta hacia abajo.
- **Título:** «S.V.E. - D.M.E. Factores de riesgo» → «Factores de riesgo de
  desórdenes musculoesqueléticos» (sin siglas, como la lámina anterior).
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768.
- **40 minutos:** guion corto propio. Reloj de la versión de 40: 0:42:08; el
  menú sigue en «40 min», con muy poco margen.
- **Duración:** el reloj del automático arranca en 1:27:06 en Normal; el menú
  sigue en «1 h 25».
- **Corrimiento:** el curso pasa a 148 láminas (146 pasos con las dos
  bloqueadas); el examen es la 148 y los cierres de módulo, 17, 27, 43, 123,
  138 y 147.

## Manipulación de cargas (módulo 4, lámina 116)

Cuarta lámina de HSE-204, después de «Factores de riesgo» (la 115) y antes de
«Vibración» (ahora la 117) (18-dic-2026). El usuario pidió «después de la
113, o sea la 114», en modo manual: se ve como «Paso 114» en manual y «Paso
113» en automático. Lámina clara (`.mc-lam`):

- **Dos columnas, «Manual» y «Mecánica»**, con el título en verde, el texto y
  la ilustración con el filo degradado abajo
  (`imagenes-induccion/cargas-manual.jpg` y `cargas-mecanica.jpg`, 900×622,
  unos 130 KB cada una, sin metadatos; no estaban en la reinducción). Las
  ilustraciones se alinean abajo y se miden por el alto de la pantalla.
- **Pesos máximos** («Hombres: 25 kg», «Mujeres: 12,5 kg») en dos píldoras
  lado a lado con el punto degradado, en vez de la lista vertical del
  original, para que la lámina quepa sin deslizar.
- **Banda azul marino** a todo lo ancho, debajo de las dos columnas: «Con las
  piernas sí, con la espalda no.» (en el original va bajo la parte manual).
- **Cambios frente al original:** «Verificar el tipo de carga, volumen,
  trayecto, distancia, agarres, peso:» → «…el volumen, el trayecto, la
  distancia, los agarres y el peso.»; «define que tipo» → «define qué tipo»;
  «ayuda mecánica» en negrita.
- **Voz:** ahora dice «25 kilos» donde el texto dice «25 kg» (regla nueva en
  `pronunciar`).
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768.
- **40 minutos:** guion propio (pesos y la frase de la banda). Para recuperar
  margen se acortaron también los de «Permiso de trabajo cerca al agua»,
  «Nuestras tecnologías en seguridad vial» y «Protocolo para personal con
  radios». Reloj de la versión de 40: 0:41:57.
- **Duración:** el reloj del automático arranca en 1:27:24 en Normal; el menú
  sigue en «1 h 25».
- **Corrimiento:** el curso pasa a 149 láminas (147 pasos con las dos
  bloqueadas); el examen es la 149 y los cierres de módulo, 17, 27, 43, 124,
  139 y 148.

## Trabajo seguro con computador (módulo 4, lámina 117)

Quinta lámina de HSE-204, después de «Manipulación de cargas» (la 116) y
antes de «Vibración» (ahora la 118) (18-dic-2026). Se ve como «Paso 115» en
manual y «Paso 114» en automático. Lámina clara (`.tc-lam`):

- **Cuadro gris** con «Higiene postural» («Higiene» en verde y «postural» en
  celeste, como en el original) y su definición, con el filo degradado abajo.
- **Ilustración** de la postura correcta frente al computador
  (`imagenes-induccion/computador-postura.jpg`, 952×863, 190 KB, sin
  metadatos; no estaba en la reinducción) en un marco degradado, medida por
  el alto de la pantalla (`100vh − 430px`; `100vh − 380px` por debajo de 640
  px de alto). Sus rótulos van dentro de la imagen; la voz lee la
  descripción (`aria-label`) solo si el lector la usa.
- **Ocho recomendaciones** en la lista `.lineat` compacta, a la derecha.
- **Cambios frente al original:** «Higiene Postura» → «Higiene postural»;
  «conjunto de recomendaciones, cuyo objetivo» → sin coma; «tareas que
  conlleven a que tu brazo supere la altura de los hombros» → «tareas que
  lleven tu brazo por encima de la altura de los hombros»; «…ubicados al
  alcance de tu mano y los elementos de uso esporádico ubicados más lejos…» →
  «…al alcance de tu mano, y los de uso esporádico, más lejos…»; «Si utilizas
  un computador portátil recuerda» → con coma; «Distancia de la pantalla entre
  los 40 y 80 cm» → «Ubica la pantalla a una distancia entre 40 y 80 cm». Las
  palabras clave van en negrita. La ilustración dice «Distancia: 50 o 60 cm»
  y el texto «entre 40 y 80 cm», como en el original.
- **Voz:** reglas nuevas en `pronunciar`: «cm» → «centímetros», «90°» → «90
  grados» y «y/o» → «y o».
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768.
- **40 minutos:** guion corto propio. Reloj de la versión de 40: 0:42:05.
- **Duración:** el reloj del automático arranca en 1:28:14 en Normal y el
  menú pasa a «1 h 30» (Ágil, «1 h 20»; Pausado, «1 h 40»).
- **Corrimiento:** el curso pasa a 150 láminas (148 pasos con las dos
  bloqueadas); el examen es la 150 y los cierres de módulo, 17, 27, 43, 125,
  140 y 149.

## Controles operacionales complementarios (módulo 4, lámina 119)

Segunda lámina de HSE-205, justo después de «Vibración» (la 118) y antes de
«Componentes de la Gestión de Salud en el Trabajo» (ahora la 120)
(21-dic-2026). Se ve como «Paso 117» en manual y «Paso 116» en automático.
Lámina clara (`.vc-lam`):

- **Dos tarjetas lado a lado:** «Evaluar los requisitos del equipo con
  diversos proveedores» en azul marino (cinco puntos) y «Evaluar riesgos» en
  celeste (cinco puntos). Cada lista va sobre la línea vertical con el punto
  degradado y el separador punteado, y cada tarjeta lleva el filo degradado
  abajo, como en el original.
- **Debajo:** «Minimizar la exposición» en azul marino (el texto y el punto
  del mantenimiento preventivo) y, a su derecha, la ilustración del
  trabajador revisando el martillo neumático
  (`imagenes-induccion/vibracion-controles.jpg`, 1248×669, 207 KB, sin
  metadatos; no estaba en la reinducción) en el marco degradado, medida por
  el alto de la pantalla (`100vh − 600px`; `100vh − 500px` por debajo de 640
  px de alto). En el original la ilustración iba sola debajo; al lado cabe
  sin deslizar.
- **Cambios frente al original:** cada punto termina en punto; «A(8)»,
  «medición cuantitativa» y «programa de mantenimiento preventivo» van en
  negrita.
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768 sin letra
  reducida al mínimo; en celular, todo en una columna.
- **40 minutos:** guion corto propio. Reloj de la versión de 40: 0:42:04.
- **Duración:** el reloj del automático arranca en 1:28:13 en Normal; el
  menú sigue en «1 h 30» (Ágil, «1 h 20»; Pausado, «1 h 40»).
- **Corrimiento:** el curso pasa a 151 láminas (149 pasos con las dos
  bloqueadas); el examen es la 151 y los cierres de módulo, 17, 27, 43, 126,
  141 y 150.

## Controles operacionales · Es importante contar con (módulo 4, lámina 120)

Tercera lámina de HSE-205, justo después de la 119 (la de las dos tarjetas y
el martillo neumático) y antes de «Componentes de la Gestión de Salud en el
Trabajo» (ahora la 121) (21-dic-2026). Lleva el mismo título que la 119,
como en el original; su clave en `GUION_40` es
`'4|Controles operacionales complementarios#2'`. Se ve como «Paso 118» en
manual y «Paso 117» en automático. Lámina clara (`.vf-lam`):

- «Es importante contar con:», la pista «Pasa el cursor…» y **cuatro tarjetas
  que giran** al pasar el cursor (las mismas `.ip-flips` de la lámina 91:
  azul y verde alternadas, ícono al frente y texto atrás): mantenimiento
  preventivo, mediciones higiénicas periódicas, ficha técnica y vigilancia
  médica. Las tarjetas se miden por el alto de la pantalla (`#deck .ip-flips.vf-flips
  .flip`, `100vh − 540px`); en pantallas medianas y en celular van de 2 en 2.
- **Íconos:** `imagenes-induccion/vb-mantenimiento.png`, `vb-mediciones.png`,
  `vb-ficha.png` y `vb-medico.png` (256×256, transparentes, sin metadatos; no
  estaban en la reinducción).
- Abajo, el **cuadro gris** «Desde compras se debe verificar que los equipos
  son adecuados para la labor a realizar.» con el filo degradado.
- **Cambios frente al original:** «Mantenimiento preventivo para equipos que
  generan vibración tanto cuerpo entero como mano brazo» → «…para los equipos
  que generan vibración, tanto de cuerpo entero como mano-brazo»; «Vigilancia
  médica de trabajadores» → «de los trabajadores».
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768.
- **40 minutos:** guion corto propio; para ganar margen se acortaron los
  guiones de la 119 y de «Trabajo seguro con computador». Reloj de la
  versión de 40: 0:42:09 (el menú pasa a «45» hacia 0:42:20; queda poco
  margen).
- **Duración:** el reloj del automático arranca en 1:28:39 en Normal; el
  menú sigue en «1 h 30».
- **Corrimiento:** el curso pasa a 152 láminas (150 pasos con las dos
  bloqueadas); el examen es la 152 y los cierres de módulo, 17, 27, 43, 127,
  142 y 151.

## Controles operacionales · Medidas preventivas (módulo 4, lámina 121)

Cuarta lámina de HSE-205, justo después de la 120 («Es importante contar
con») y antes de «Componentes de la Gestión de Salud en el Trabajo» (ahora
la 122) (21-dic-2026). Lleva el mismo título que la 119 y la 120, como en el
original; su clave en `GUION_40` es
`'4|Controles operacionales complementarios#3'`. Se ve como «Paso 119» en
manual y «Paso 118» en automático. Lámina clara (`.mp-lam`):

- Subtítulo verde «Se deben implementar medidas preventivas como:».
- A la izquierda, la **ilustración de la pausa activa**
  (`imagenes-induccion/vibracion-pausa-activa.jpg`, 806×863, sin metadatos;
  no estaba en la reinducción) en el marco degradado, medida por el alto de
  la pantalla (`100vh − 390px`; `100vh − 350px` por debajo de 640 px de
  alto). A la derecha, las **once medidas** en la lista `.lineat` compacta.
- **Cambios frente al original:** «cómo» → «como»; «herramientas que no
  vibre» → «que no vibren»; «movimientos innecesario» → «innecesarios»;
  «Realizar mantenimiento periódicos de máquinas (Preventivo)» → «Realizar
  mantenimiento periódico de las máquinas (preventivo)»; «(Descansos)» →
  «(descansos)»; «Alternar el trabajo de herramientas de vibratorias» →
  «Alternar el trabajo con herramientas vibratorias». Algunas palabras clave
  van en negrita.
- **Tamaño:** cabe en 1366×768, 1920×1080, 1280×600 y 1024×768; en celular,
  la ilustración arriba y la lista debajo.
- **40 minutos:** guion corto propio. Para ganar margen se acortaron los
  guiones de sustancias peligrosas, del sistema de vigilancia
  epidemiológica, de manipulación de cargas y de las cámaras ADAS. Reloj de
  la versión de 40: 0:42:07 (el menú pasa a «45» hacia 0:42:20).
- **Duración:** el reloj del automático arranca en 1:29:07 en Normal; el
  menú sigue en «1 h 30».
- **Corrimiento:** el curso pasa a 153 láminas (151 pasos con las dos
  bloqueadas); el examen es la 153 y los cierres de módulo, 17, 27, 43, 128,
  143 y 152.

## Wellbeing: la rueda de los pilares (módulo 4, lámina 126)

El 22-dic se rehízo la rueda para que quede como la del material original:
cinco gajos separados, con el icono de cada pilar (figura humana, manos que se
sostienen, factura con calculadora y monedas, casa, y cabeza con una idea
tranquila), y en el centro el casco con el corazón y «SALUD OCUPACIONAL» en
curva. Antes eran cinco colores planos con el nombre. Los textos no cambiaron.

- **Color:** todo va en grises y el pilar elegido toma su color, con el icono
  también a color, y sale un poco hacia afuera. El que ya se vio deja una
  franja de su color en el borde, para saber cuáles faltan.
- **Manejo:** la barra de siempre, con las dos flechas en el botón (late hasta
  que se mueve por primera vez). Ahora también se puede tocar un gajo o el
  centro. Siguen siendo obligatorios los seis para poder seguir.
- **Voz:** lee cada pilar con su lista. Antes, al llegar al centro, repetía de
  corrido los cinco nombres; ya no (se callan al completar los seis; quitarlos
  del todo alargaba la versión de 40 minutos a 0:42:19).
- **Iconos:** dibujados en SVG dentro de `index.html` (`ICO`), no son archivos
  de imagen; se ven nítidos en cualquier tamaño.
- **Letra:** el nombre del pilar elegido va en azul oscuro sobre verde y
  celeste, y en blanco sobre el azul de «Espacios» (oscurecido a `#4f73a9`).
- **Tamaño:** crece con el alto de la pantalla, de 230 a 430 px. Cabe sin
  deslizar en 1920×1080, 1366×768, 1280×600, 1269×607 y 1024×768.
- **Código:** clases `wb*`; la rueda la arma el bloque «WELLBEING».

## Actividad de entrenamiento: Controles operacionales complementarios (módulo 4, láminas 128 y 129)

Al final del módulo 4, después de ESCALAR y antes del cierre. La portada (128)
es igual a las de los módulos 1, 2 y 3 (clases `ae-*`) y «Realizar actividad»
lleva a la actividad (129): nueve enunciados en una tabla, cada uno con la
carita de «Verdadero» y la de «Falso», sobre una obra animada, como en el
material original. Clases `vf-*`, bloque `INDUCCION: VERDADERO O FALSO`.

- **Fondo:** un solo SVG dibujado dentro de `index.html` (ningún archivo de
  imagen). El camión de Holcim cruza la obra en 17 segundos con las ruedas
  girando a la par, pasan las nubes y se mecen los ganchos de las grúas. Solo
  se mueve con la lámina a la vista. Si el equipo tiene activado «reducir
  movimiento», el camión queda parqueado.
- **Manejo:** se responde en cualquier orden y se puede cambiar la respuesta.
  «Calificar» avisa cuántos faltan; con los nueve, marca cada fila en verde o
  rojo, señala la correcta y da el puntaje. «Repetir actividad» empieza de
  nuevo. La barrera se cumple al calificar, sin exigir 9 de 9.
- **Celular:** cada enunciado va a todo el ancho, con dos botones debajo.
- **Pantallas de unos 600 px de alto:** «Calificar» sube al lado del título
  para que la tabla quepa sin deslizar.
- **Modo automático:** con «Se resuelven solas», la voz lee un enunciado, da
  su parte del minuto (ver «El minuto de cada actividad»), marca la respuesta y sigue con el otro. En la
  versión de 40 minutos solo se piensa una vez.
- **Textos:** los del original, corrigiendo «actus» → «actos», «maquinas» →
  «máquinas», «peaton» → «peatón» y un espacio antes de un punto.

El original que llegó no traía las respuestas; se sacaron de lo que dice el
curso (en el HTML, `data-ok` de cada fila: V o F):

| Enunciado | Respuesta | Dónde lo dice el curso |
|---|---|---|
| 1 · Los pilares Wellbeing | Verdadero | Lámina 126 |
| 2 · Deberes del trabajador en las inspecciones | Verdadero (por confirmar) | No está escrito así en el curso |
| 3 · Análisis de causas y plan de acción | Verdadero | Módulo 4, reporte de eventos |
| 4 · No es necesario almacenar según la matriz de compatibilidad | **Falso** | Sustancias peligrosas: «Garantizar el almacenamiento según la matriz de compatibilidad» |
| 5 · Puntos de atrapamiento con guardas | Verdadero | Protección de máquinas |
| 6 · No usar el candado personal es un comportamiento prohibido | Verdadero (por confirmar) | El curso dice que el candado rojo lo coloca cada ejecutor; no trae la lista de prohibidos de ese estándar |
| 7 · Objetivo de ESCALAR | Verdadero | Lámina 127 |
| 8 · Detener una actividad ante un riesgo grave inminente | Verdadero | «¡Recuerda!», módulo 4 |
| 9 · Regla del hombre caído | Verdadero | «Inspecciones y regla del hombre caído» |

- **Duración:** el reloj del automático arranca en 1:31:01 en Normal con la
  versión completa. En la de 40 minutos la actividad sumaba minuto y medio:
  para que siga en 40, su ritmo Normal pasó de 1,1 a 1,15 (la misma velocidad
  de la completa) y se quitaron dos frases repetidas del guion (la autoridad
  para detener tareas, en «Formación», y el orden, en «Cuatro comportamientos
  clave»). Queda en 0:42:11.
- **Corrimiento:** el curso pasa a 155 láminas (153 pasos con las dos
  bloqueadas); el examen es la 155 y los cierres de módulo, 17, 27, 43, 130,
  145 y 154.

## Intro de bienvenida (al abrir el curso)

Al abrir el curso se ve, antes de la guía, una pieza animada de unos 12
segundos, como un video, para dar la bienvenida a Holcim al personal que llega.
Va con los colores y el logo de Holcim, sin logos de otras empresas: **solo da
la bienvenida a Holcim**.

- **La secuencia:** sale del negro con las luces y la trama de SIGESST; el
  símbolo de Holcim se dibuja en trazo, se rellena y destella (con dos ondas y
  una órbita con los seis puntos de color de los módulos); aparece la palabra
  HOLCIM; el logo aterriza y una tarjeta blanca entra en barrido detrás de él;
  un brillo la cruza; sube y llega el saludo: «Hoy comienza un nuevo
  capítulo · ¡Bienvenidos a Holcim! · Empecemos por lo más importante: su salud
  y su seguridad», con «Inducción H&S» y «Juntos, por cero daños», y confeti.
  Al final se desvanece y la guía entra desde abajo.
- **No se puede saltar** (así se pidió): no tiene botón, y mientras corre el
  teclado no llega al curso de atrás (un Tab y un Enter arrancarían la
  Inducción por debajo). Termina sola. Con «reducir movimiento» activado en el
  equipo se ve la composición final quieta, unos 6 segundos.
- **Cuándo no sale:** con `?intro=0` en la dirección (para revisar el curso
  sin verla), con el atajo `?ir=examen` y en las pruebas (`window.SIN_INTRO`).
  Si la pestaña se abre en segundo plano, espera a que la miren.
- **Verla otra vez:** en la guía, junto a la versión, «Ver la bienvenida».
- **El logo de Holcim** es el vector oficial (el mismo de SIGESST), dentro de
  la página: se ve nítido en cualquier pantalla. Es el único logo de la intro
  y de la barra del logo.
- **Si algo fallara:** el `<head>` decide antes de pintar si se ve, y tiene
  una red de seguridad: si el script de la intro no llegara a arrancarla, a los
  25 s se quita sola y queda la guía. Si arrancó y la barra de avance no avisa
  que terminó, el script la cierra 3 s después de su final.
- **Código:** marcado y script al comienzo del `<body>` (`#bvIntro`), estilos en
  el bloque «INTRO DE BIENVENIDA» del `<style>` (clases `bv-*`). Cada pieza
  tiene como estilo normal su último cuadro y todo el movimiento son
  animaciones con `both`; la línea de tiempo está en el comentario del bloque.

### Reloj: cuenta atrás según el modo

- **Manual:** 2 horas (`MINUTOS_MANUAL = 120`), lo previsto para la Inducción
  sin el examen. Marca 2:00:00 hasta que se pulsa «Iniciar» (o «Continuar»): la
  intro y la guía no le restan. Un F5 no la reinicia; «Iniciar» y «Empezar de
  nuevo» sí. Al llegar a cero se pone amarilla y no hace nada más.
- **Automático:** se pone azul y marca lo que le falta al recorrido desde la
  lámina actual, con el ritmo elegido: cada lámina vale lo que estima el modo
  automático (`AUTO.estimarLamina`) y el video suma su duración; el descanso
  no cuenta, porque en este modo se salta. Baja mientras el modo lee, se
  congela en pausa, se recalcula al saltar de lámina o cambiar el ritmo y no
  cuenta el examen. Al empezar, en ritmo Normal, marca alrededor de 1 h 20 en
  la versión completa (1:31:01 en la prueba) y unos 42 minutos en la de 40 (0:42:11 en la prueba),
  las dos con el video; en Ágil, menos; en Pausado, más.
- Si se pasa de lo estimado en una lámina (una actividad que espera a la
  persona), la cuenta se queda quieta hasta que avance.

## Modo automático

En la bienvenida se elige cómo ver la inducción:

- **Modo manual:** el de siempre. Se lee a su ritmo y se avanza con «Siguiente».
- **Modo automático:** el curso presenta cada lámina en voz alta con la voz
  del navegador, resalta lo que va diciendo, abre solo las tarjetas, pestañas
  y pasos, y pasa a la siguiente lámina.

Se puede encender o apagar en cualquier momento con el botón del parlante de
la barra de arriba (junto al de tema). La elección se recuerda.

El modo automático tiene **dos versiones** y la elige el administrador en el
panel («Modo automático: versión», ver «Ajustes del administrador»):

- **Completa · 1 h 20 min** (la que viene por defecto desde el 17-dic-2026):
  lee cada lámina entera, sin resumir nada, en cerca de una hora y veinte sin
  contar el examen. Es lo que se describe a continuación.
- **Resumen · 40 min:** una presentación ágil con un guion corto por lámina,
  sin contar el examen. Ver «Versión de 40 minutos» más abajo.

**Velocidad de la voz y pausas.** Son 11.521 palabras en 1.440 frases. Para
que no se alargue de más, en esta versión:

- la voz va apenas un poco más rápida que la natural (`RATE_COMPLETA`: 1 en
  Pausado, 1,15 en Normal y 1,3 en Ágil; la de 40 va con 0,95 / 1,15 / 1,3).
  Primero se puso 1,55 en Normal para que todo cupiera en una hora, pero **no
  se entendía**. Luego 1,25: mejoró, pero **seguía molestando**. Con 1,15 dura
  alrededor de 1 h 15, que es lo que se pidió (17-dic-2026): es mejor pasar de
  la hora. Al agregar las láminas 77 y 78 subió a cerca de 1 h 20 y se decidió
  dejar la voz en 1,15 en vez de acelerarla (17-dic-2026). No conviene volver
  a subirla;
- las pausas son cortas: después de un título, un respiro; después de un
  párrafo, un poco más según lo largo que sea (`pausaTras`);
- no hay tiempo de lectura para el grupo ni descanso: la lámina se queda lo
  que dura su lectura y un respiro (al menos 4,5 s, `MS_LAMINA`);
- en las actividades, un minuto para responder y 5 s antes de seguir (`SEG_ACTIVIDAD` y
  `SEG_CONTINUAR`, iguales en las dos versiones);
- **descuenta lo que la voz tarda en arrancar.** Algunas voces (las naturales
  de Edge, por ejemplo) tardan un poco en empezar cada frase. El modo lo mide
  (`medirLatencia`: el promedio de lo que pasa entre pedir la frase y oírla,
  hasta 0,8 s) y lo resta de la pausa siguiente, para que una voz lenta en
  arrancar no alargue el recorrido.

**Duración aproximada de la versión completa** (con el video y sin el examen;
la calcula el menú de ajustes con el texto del curso y la muestra como
«Versión completa: con este ritmo dura alrededor de …»):

| Ritmo | Velocidad de la voz | Duración |
|---|---|---|
| Pausado | 1 | alrededor de 1 h 35 (1 h 30 hasta la lámina de izaje, la 88) |
| Normal | 1,15 | alrededor de 1 h 20; desde la lámina 91 el menú redondea a 1 h 25 y desde la 117 a 1 h 30 (reloj 1:28:14) |
| Ágil | 1,3 | alrededor de 1 h 10 (1 h 15 desde la lámina 91 y 1 h 20 desde la 117) |

Los recorridos completos simulados, con las actividades resueltas solas,
dieron 81,3 min de láminas en Pausado, 69,6 en Normal y 60,7 en Ágil, sin
errores (antes de agregar la clasificación de la lámina 76 y las láminas 77 y
78, que suman cerca de tres minutos: por eso el menú ya dice 1 h 30, 1 h 20 y
1 h 10, y el reloj arranca en 1:17:13 en Normal, 1:18:39 con la lámina 79, 1:19:37 con la 81, 1:19:53 con la 82, 1:20:29 con la 86 y 1:20:55 con la de izaje (88) 1:21:23 con la de trabajo cerca al agua (90) , 1:22:25 con la de identificación de peligros (91) , 1:22:54 con la del permiso (92) , 1:23:03 con la de tecnologías viales (94) , 1:23:42 con la de cámaras ADAS (95) , 1:24:13 con la del protocolo de radios (101) , 1:24:43 con la de controles de emergencia (102) , 1:25:21 con la del formato de asbesto (104) , 1:25:47 con la del procedimiento de sustancias peligrosas (107) , 1:26:06 con la de fichas de datos de seguridad (108) , 1:26:31 con la de vigilancia (112) , 1:26:45 con la del sistema de vigilancia epidemiológica (114) , 1:27:06 con la de factores de riesgo (115) , 1:27:24 con la de manipulación de cargas (116) , 1:28:14 con la de trabajo seguro con computador (117), 1:27:28 al quitar la pestaña repetida de la lámina 10, 1:28:13 con la de controles operacionales de vibración (119), 1:28:39 con la de «Es importante contar con» (120) 1:29:08 con la de medidas preventivas (121) 1:29:07 con la rueda nueva de Wellbeing (126) y 1:31:01 con la actividad del módulo 4 (128 y 129); la voz no
se tocó), más el video (que cuenta 5 minutos mientras el reproductor no da su
duración; al cargar, usa la real). La estimación (`estimarLaminaCompleta`,
constantes `EST`) se ajustó con esos tres recorridos y queda a menos de un
minuto (0,2, 0,5 y 0,8 de más). **El tiempo real depende de la voz del
equipo:** 1,15 es lo que pide el curso, y cada voz lo interpreta a su manera.
Si aún se oye rápida, el ritmo Pausado deja la voz en 1 (su velocidad natural)
y dura alrededor de 1 h 35. Una lámina bloqueada por el administrador resta lo
suyo (la 2, cerca de un minuto).

Cómo lee:

- En el orden en que está escrito. Cada interacción se hace cuando le toca: la
  tarjeta se gira y se lee el reverso, la pestaña se abre y se lee lo que
  muestra, el acordeón se abre y se lee.
- El rótulo de arriba («Generalidades / Conceptos básicos») solo se lee cuando
  cambia de tema. No
  lee instrucciones de uso («Toca cada tarjeta…», «Voltea cada tarjeta…»),
  iconos, botones ni dos veces lo mismo.
- **Calla lo obvio** (`sinObviedades()` y la lista `SALTAR`):
  - los códigos de estándar: «HSE-001 · Sistema de gestión» se dice
    «Sistema de gestión», y el «HSE-001» grande de la portada no se dice;
  - el año del rótulo («Salud & Seguridad · 2026 · Módulo 2»);
  - la norma citada debajo de una definición («Resolución 1401:2007»);
  - los artículos y numerales («Art. 2.2.4.6.7», «Numerales 3.1 – 3.2», el
    «4.5» que encabeza un requisito, el «(KPI #1)»);
  - el número repetido entre paréntesis («noventa (90) días»);
  - los números o letras sueltos que solo marcan el orden en el dibujo;
  - las notas de uso: «usando el botón Siguiente», «presiona Siguiente para
    presentarlo», «Tu avance queda guardado», «Consulta la guía visual…».

  Los números que dicen algo sí se leen: 1,8 metros, el 100 %, 24 horas, 5
  años, y los pasos numerados de una lista. Las normas que son contenido
  (lámina 38, «Normas que aplican en Holcim») se dicen como se dicen:
  «Decreto 1072 de 2015», «ISO 45001».
- Deletrea las siglas («E P P», «A R L») y dice «H y S». También dice
  «francos suizos», «salarios mínimos», «máximo», «versus», «metros» y
  «libras» en vez de CHF, SMMLV, máx., vs., m y lbs. El diccionario está en
  `pronunciar()`: si una sigla nueva suena mal, se agrega a `SIGLAS`.
- Un «3.» al comienzo de un paso va con su frase: la voz no dice «tres» y se
  queda callada.
- Hace pausas distintas: más largas después de un párrafo largo, cortas
  después de un título, y nunca exactamente iguales.
- Si la lámina tiene narración grabada (MP3), la reproduce en vez de leer el
  texto con la voz del navegador (con «Sin voz» tampoco suena).

Dónde se detiene:

- **Actividades y pregunta de repaso:** lee la consigna, avisa que es el turno
  de la persona (con frases que cambian) y espera. Lo que sale al responder
  también lo lee. Al terminar una actividad cuenta 5 s antes de seguir; tocar
  la lámina en ese momento lo deja en pausa (para repetirla, por ejemplo).
- **Video:** lo reproduce y espera a que termine.
- **Descanso:** no se toma: el modo salta esa lámina.
- **Examen:** ahí se acaba. El examen se responde a su ritmo.
- Si la persona se va a otra pestaña o ventana, se pone en pausa.

La barra del modo ocupa el lugar del logo, abajo: pausar y continuar (también
con la tecla **P**), lo que está haciendo («Leyendo en voz alta», «Tu
turno»…), ajustes y salir. En ajustes se elige el **ritmo** (Pausado, Normal,
Ágil) y la **voz**: por defecto, la mejor que tenga el equipo en español
(primero de Colombia, luego de Latinoamérica y luego de España, y mejor si es
"natural"), o «Sin voz», que solo resalta el texto el tiempo que se tarda en
leerlo. Usar «Siguiente» o «Atrás» con el modo encendido corta lo que estaba
diciendo y el modo sigue desde la lámina a la que se llegó.

**La voz depende del equipo.** Edge en Windows trae voces naturales de
Colombia (Salomé, Gonzalo) y es la mejor opción. Chrome usa las de Google. Si
el equipo no tiene ninguna voz en español, el modo funciona igual en silencio
y lo avisa.

En el código: un `<script>` aparte al final (`MODO AUTOMATICO`). Usa
JavaScript moderno a propósito: si un navegador muy viejo no lo entiende, el
curso sigue en modo manual y el selector no aparece. Claves del navegador:
`induccion_modo`, `induccion_auto_vel`, `induccion_auto_voz` e
`induccion_atencion`.

Las actividades y las preguntas pueden **resolverse solas** u **omitirse** en
este modo: lo decide el administrador (ver «Ajustes del administrador»).

### Versión de 40 minutos

Es la otra versión del modo automático («Resumen · 40 min» en el panel). La
lámina se ve entera, pero la voz no lee todo el texto: dice un **guion** corto
de cada lámina (`GUION_40`), con lo esencial y con todo lo que pregunta el
examen. La voz va a 0,95 / 1,15 / 1,3 según el ritmo (hasta el 22-dic, 1,1 en Normal):
el guion es corto y no necesita correr.

- **Cada frase enmarca la parte de la lámina de la que habla** (el recuadro
  celeste). La busca por sus palabras y, si está guardada (en otra pestaña, en
  el reverso de una tarjeta, en un acordeón cerrado), la abre antes de decirla.
- Si la frase habla de un grupo (los niveles de la pirámide, los puntos de la
  rueda, los marcadores de la planta), los va abriendo a medida que la voz
  los nombra. Las tarjetas se giran cuando la voz llega a ellas.
- Al terminar cada parte del guion abre lo que haya quedado por abrir y lee
  solo los títulos que la voz no dijo: por ejemplo, los controles críticos de
  un PUE, uno por uno.
- **Sin descanso:** un respiro corto y a la siguiente (cada lámina se queda al
  menos 4,5 s, `MS_LAMINA`, igual que en la completa).
- El video de bienvenida se ve completo. Las láminas con narración grabada
  (MP3) suenan con su grabación, entera; su guion solo se usa si el audio no
  carga.
- **Actividades:** igual que en la versión completa, con el ajuste del panel
  («Esperan respuesta», «Se resuelven solas» o «Se omiten»), un minuto por actividad
  (`SEG_ACTIVIDAD`) y 5 s antes de seguir (`SEG_CONTINUAR`). La pregunta del
  video la hace el guion.
- **Pausa:** al continuar, retoma la frase que cortó; lo ya dicho no se repite.
- **«Siguiente» con el modo encendido** corta la frase. Si la lámina aún tiene
  tarjetas por abrir, sigue con la frase siguiente; si no, pasa a la próxima
  lámina.
- Si el administrador cambia la versión con el modo andando, la lámina
  empieza de nuevo con la otra versión.

**Duración** (sin el examen; la calcula el menú de ajustes y la muestra como
«Versión de 40 minutos: con este ritmo dura alrededor de …»):

| Ritmo | Duración |
|---|---|
| Pausado | unos 45 min |
| Normal | unos 35-38 min |
| Ágil | unos 30 min |

Incluye el video: mientras el reproductor no diga cuánto dura, cuenta 5
minutos; al cargar, usa su duración real. Con «Esperan respuesta» se suma lo
que el grupo tarde en las cuatro actividades y en la pregunta del video. Un
recorrido completo simulado, con ritmo Normal, dio 32,4 min de láminas más el
video.

**Cómo editar el guion.** Está en el script del modo automático, en
`GUION_40`. Cada lámina es una entrada con su clave (módulo|título, la misma
del avance guardado) y una lista de partes; cada parte, una o varias frases:

```js
'1|Jerarquía de controles': [
  'Primera parte: una o varias frases.',
  'Segunda parte. Al terminar cada parte se abre lo que quedó por abrir.'],
```

- Una frase enmarca bien cuando usa las palabras del texto de la lámina (la
  comparación va por raíces: «controles» y «control» cuentan igual).
- Si se le cambia el título a una lámina, hay que cambiar también su clave en
  `GUION_40`. Una lámina sin entrada (por ejemplo, una nueva) dice su título y
  la primera frase de su entrada, si es corta.
- Las actividades, el descanso y el examen no llevan guion.
- Para revisar dónde enmarca cada frase de una lámina, en la consola:
  `AUTO.plan40de(numeroDeLámina - 1)`.
- Si el guion crece o se acorta mucho, hay que volver a medir: la estimación
  usa las constantes `EST40`, ajustadas con el recorrido simulado.

### El minuto de cada actividad (22-dic-2026)

Con *Se resuelven solas*, cada una de las cuatro actividades (láminas 16, 26, 42
y 129) da un minuto para responder.

- La consigna («Arrastra cada etiqueta…», clase `act-inst`) no se muestra ni se
  lee: en su lugar va el reloj (`act-reloj`). En manual, y cuando el curso espera
  a que alguien responda, la consigna sigue ahí.
- Si la actividad tiene varias preguntas, el minuto se reparte entre ellas: 15 s
  en las de cuatro preguntas y entre 6 y 7 s por enunciado en verdadero o falso.
  El reloj se detiene mientras la voz lee la siguiente y cuando se pausa.
- Si alguien responde antes, no se espera el resto.
- En la versión de 40 minutos el minuto es lo que dura la actividad completa, con
  la lectura, para que siga durando unos 40.
- La pregunta del video (lámina 10) no es una actividad: conserva 3 s
  (`SEG_PENSAR`).

### Cómo se escribe lo que se ve (22-dic-2026)

A pedido: nada de comillas « » en pantalla. Un botón se nombra en negrita y sin
comillas (presiona **Calificar**); una cita va entre “ ”. Tampoco 👆 al final de
las instrucciones. Las instrucciones, en una frase corta. (En los comentarios del
código y en este archivo da igual.)

## Lavado de cara (15-dic-2026)

### Cuánto dura el audio

Medido con el texto del curso y la función `estimarLamina()` (voz a ritmo
Normal, o el tiempo de lectura del grupo si es mayor). No incluye el video
de bienvenida ni el descanso. *Es la medición del 15-dic-2026, con la voz a
1,1 y el tiempo de lectura del grupo, que ya no existe: hoy la versión
completa dura alrededor de 1 h 20 con el ritmo Normal (ver «Modo automático»).*

| Módulo | Láminas | Actividades | Pausado | Normal | Ágil |
|---|---|---|---|---|---|
| 1 · Generalidades | 17 | 2 (video, escenas) | 23 min | 16 min | 12 min |
| 2 · Planeación estratégica | 10 | 1 | 14 min | 10 min | 7 min |
| 3 · Control operacional | 16 | 1 | 19 min | 13 min | 10 min |
| 4 · Controles complementarios | 60 | 0 | 90 min | 64 min | 46 min |
| 5 · Controles críticos | 15 | 0 | 11 min | 8 min | 6 min |
| 6 · Comunicación y consulta | 9 | 0 | 17 min | 12 min | 9 min |
| **Total** | | | **2 h 54** | **2 h 04** | **1 h 29** |

El tramo más largo sin ninguna interacción va de la lámina 66 a la 127: unos
62 minutos de solo escuchar (los módulos 4, 5 y 6 no tienen actividades). Le
siguen 43 a 64 (23 min) y 27 a 41 (12 min). Las láminas más largas son el
video de bienvenida (3,4 min), «Objetivo principal» (2,7 min) y «Alcance y
requisitos» (2,5 min). Por eso el modo automático ahora tiene lo que sigue.

### Karaoke: la palabra que se está diciendo

Mientras la voz lee, la palabra que dice se marca en amarillo, como con un
resaltador, y el bloque sigue con su marco azul. Lo pinta la API de
resaltados de CSS (`CSS.highlights`): no se toca el HTML de la lámina y nada
cambia de tamaño. La palabra exacta la da el navegador cuando avisa por dónde
va (`onboundary`: Edge, Safari y las voces instaladas en Windows). Las voces
de Google en Chrome no avisan: ahí se calcula con lo que va durando cada
frase y la velocidad se corrige con cada frase que termina. Cada frase empieza
y termina con la voz, así que el marcador nunca se desfasa más de una frase.
Lo que la voz dice y no está escrito («H y S» por «H&S», «versus» por «vs»)
deja el marcador en la palabra anterior. Sin voz, o en navegadores sin esa
API, queda solo el marco del bloque, como antes.

### Preguntas relámpago (constancia de atención)

El modo automático puede quedarse sonando sin nadie delante. Si pasan
`ATENCION_MIN` (8) minutos sin que la persona toque nada (clic, tecla o
rueda del ratón), al terminar la lámina sale una pregunta de un clic:
«¿De cuál de estos temas acabamos de hablar?», con tres temas. La buena es el
título de una de las tres últimas láminas leídas; las otras dos son temas que
todavía no han salido (o que quedaron muy atrás), nunca dos parecidos. No
repite el tema de la pregunta anterior: si las tres últimas láminas son del
mismo tema que ya se preguntó, espera a la siguiente. La voz lee la pregunta
y las opciones, y un anillo cuenta 45 s (`RELAMPAGO_SEG`).

- Acierta: confeti y «¡Correcto!». Falla: se marca cuál era. En los dos casos
  sigue solo.
- No responde en 45 s: el curso se pausa con «¿Sigues ahí?» y espera.
- Nunca sale en una actividad (ya pide respuesta), en el descanso ni en el
  examen. En la versión completa (cerca de una hora y veinte) salen unas 8 o 9; menos
  si la persona interactúa.

Todo queda en el navegador (`induccion_atencion`: preguntas, correctas,
incorrectas, sin respuesta y el detalle de cada una con lámina, segundos y
fecha). Se borra con «Empezar de nuevo» y con `?nuevo=1`. El resultado del
examen lo muestra («Preguntas relámpago: 9 de 10 correctas · 1 sin
responder») y lo manda con el registro, en columnas nuevas que Apps Script
agrega al final: `modoCurso`, `atencion`, `atencionPreguntas`,
`atencionCorrectas` y `atencionSinRespuesta`.

### Cuánto le falta al módulo

En la barra del modo automático, junto al estado, sale «Módulo 4 · faltan
~37 min» con el punto del color del módulo. Se recalcula en cada lámina y con
el ritmo elegido. En pantallas de menos de 900 px de ancho no se muestra,
porque no cabe.

### Lo visual

- **Avance por módulos:** la línea de debajo de la barra superior va en seis
  tramos, uno por módulo, de su color y de largo proporcional a sus láminas
  (más uno corto para el examen). El tramo del módulo actual brilla y se
  llena a medida que se avanza. Al pasar el ratón dice qué módulo es.
- **Siguiente:** mientras falta explorar, el botón se va llenando
  («Explora todo (2/4)» con la mitad pintada). Si se desbloquea en la misma
  lámina, se enciende con un destello y un pequeño salto.
- **Cierre de cada módulo** (láminas 17, 27, 43, 130, 145 y 154): el sello
  respira con dos ondas, debajo se ven los seis módulos con los terminados de
  su color («2 de 6 módulos») y al llegar sale confeti. Es solo dibujo: la voz
  no lo lee.
- **Bienvenida:** arriba, una portada con el nombre del curso, «6 módulos ·
  4 actividades · examen final» y los seis módulos en sus colores. En
  pantallas bajas el pie del logo se quita para dejarle espacio a la guía.
- **Botones de arriba:** laten tres veces al abrir el curso y se quedan
  quietos (antes latían sin parar durante todo el curso).
- Con «reducir movimiento» activado en el equipo no hay confeti, latidos ni
  destellos.

### Identidad propia: un color por módulo

Para que la inducción no se confunda con la reinducción (que es toda verde y
azul Holcim), cada módulo tiene su color y lo lleva en toda la lámina:

| Módulo | Color | Rótulo en fondo oscuro | Rótulo en fondo claro |
|---|---|---|---|
| 1 | verde `#97d13b` | `#a6dc52` | `#4b7a12` |
| 2 | celeste `#1bb4e4` | `#4cc7ef` | `#0a6c8f` |
| 3 | azul `#1877c4` | `#7ab4ec` | `#155c9a` |
| 4 | verde azulado `#17868a` | `#4cc6ca` | `#0c6266` |
| 5 | naranja `#ef7d00` | `#ff9f3d` | `#a14f00` |
| 6 | magenta `#e6007e` | `#ff63b4` | `#a3005a` |

- El rótulo de arriba del título va en el color del módulo, con una rayita
  delante que cuelga a la izquierda (no ocupa sitio, así ningún rótulo se
  parte en dos renglones por ella). Los dos tonos de rótulo pasan 4,5:1 de
  contraste.
- La línea bajo el título, las viñetas y el resplandor del fondo toman el
  color del módulo, en tema oscuro y en claro.
- La portada de cada módulo lleva su número («02», «03»…) grande y casi
  transparente detrás del título.
- Arriba, junto al nombre del módulo, un punto de su color.
- Lo que se toca (Siguiente, pestañas, botones) sigue con el degradado
  Holcim: el color dice dónde está la persona; el degradado, lo que puede
  hacer. El examen conserva el rótulo con el degradado Holcim.
- Está en las variables `--mc`, `--mcl` y `--mcd` de `.slide[data-mod]`. El
  módulo 1 no lleva `data-mod` (el avance guardado depende de eso) y toma el
  verde por defecto.

## Ajustes del administrador (valen para todos)

En el modo administrador (Ctrl+Shift+A y el PIN) el panel tiene arriba
**«Ajustes para todos»** y un **candado** junto a cada lámina. Se guardan en
`config-induccion/ajustes.json`, en este mismo repositorio: valen para todos
los que abren el curso, con el mismo enlace de siempre.

| Ajuste | Qué hace |
|---|---|
| **Candado de una lámina** | El participante se la salta: con «Siguiente», «Atrás», los puntos de abajo o al retomar el avance. No cuenta en «Paso X / Y», en la barra de módulos ni en los tiempos del modo automático (menú, módulo y reloj). La portada (lámina 1) y el examen no se bloquean. Si la bloqueada es la última antes del examen, el examen se abre igual. |
| **Modo automático: versión** | *Completa · 1 h 20 min* (por defecto): lee cada lámina entera, sin resumir nada, en cerca de una hora y veinte (alrededor de 1 h 20 con el ritmo Normal), sin contar el examen y sin descanso (ver «Modo automático»). *Resumen · 40 min*: presenta la Inducción en unos 40 minutos con un guion corto por lámina, también sin examen ni descanso (ver «Versión de 40 minutos»). **Solo cambia el modo automático.** |
| **Modo automático: actividades y preguntas** | *Esperan respuesta*: lo de siempre. *Se resuelven solas*: da un minuto para responder cada actividad, con el reloj a la vista, y marca la respuesta correcta; las de varios pasos, paso a paso. La pregunta relámpago lee la pregunta, da 8 s y muestra la respuesta sin pausar el curso y sin anotar atención (no la contestó nadie). *Se omiten*: salta las tres actividades con su portada (láminas 15-16, 25-26 y 41-42), no hace preguntas relámpago y la pregunta del video se responde sola. **Solo cambia el modo automático:** a mano todo sigue igual. |
| **Documentos PDF («Ver más»)** | Desactivados, se ocultan los botones «Ver más» y los recuadros que abren un PDF, y la instrucción de la lámina 20 (sus tres tarjetas quedan como lista de documentos). |

El examen final no cambia con ninguno de los cuatro.

### Cómo se guarda

- Lo que se toca en el panel se ve enseguida **solo en esa pestaña**: es un
  borrador («Cambios sin guardar»). «Descartar» vuelve a lo guardado.
- **«Guardar para todos»** escribe el archivo en GitHub: un commit en `main`
  con un mensaje como «Ajustes del curso: 2 láminas bloqueadas · PDF activados
  · modo automático: versión completa · actividades en automático: se
  omiten». GitHub Pages lo publica en uno o dos
  minutos y el panel avisa «✓ Publicado» cuando ya lo sirve.
- Cada persona lee el archivo al abrir el curso (con un sufijo que cambia cada
  minuto, para no quedarse con una copia vieja) y guarda una copia en su
  navegador (`induccion_ajustes`): si un día no carga, usa la última que tuvo.
- El equipo que guardó usa lo suyo durante 15 minutos mientras se publica
  (`induccion_ajustes_propio`).

### La clave (token) de GitHub

Guardar pide, la primera vez en cada equipo, una clave de GitHub que solo
puede escribir en **este** repositorio. **No va en el código**: se queda en el
navegador de quien la escribe (`induccion_gh_token`: en `localStorage` si se
marca «Recordarla en este equipo»; si no, solo mientras la pestaña esté
abierta). «Olvidar la clave en este equipo» la borra. Si GitHub la rechaza
(vencida o sin permiso), el panel lo dice y la vuelve a pedir.

Para crearla (con la cuenta dueña del repositorio):

1. GitHub → foto de perfil → **Settings** → **Developer settings** →
   **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. Un nombre (por ejemplo «Ajustes inducción») y un vencimiento (90 días o un año).
3. **Repository access** → **Only select repositories** → `Induccion-HS-Holcim`.
4. **Permissions** → **Repository permissions** → **Contents**: *Read and write*
   (Metadata: *Read-only* se pone solo).
5. **Generate token**, copiarla (empieza por `github_pat_`) y pegarla en el panel.

Quien tenga la clave puede cambiar archivos de este repositorio: no se manda por
chat ni se pega en el código. Si se filtra, se borra en esa misma página de
GitHub (**Delete**) y se crea otra.

### Detalles

- Cada bloqueo se guarda por la **clave** de la lámina (módulo + título, la
  misma del avance guardado), no por su número: si se agregan láminas, sigue en
  la misma. El archivo lleva también el número y el título, solo para leerlo a
  simple vista.
- Si a una lámina bloqueada le cambian el título, el bloqueo deja de
  encontrarla: el panel lo avisa y ofrece «Quitarlos».
- El administrador, con su modo activo, ve todas las láminas con la numeración
  real; en una bloqueada, el distintivo de arriba se pone rojo («Lámina
  bloqueada para los participantes»). Al salir del modo vuelve a ver como
  participante. El botón **«Láminas y ajustes»** del distintivo vuelve a abrir
  el panel.
- **Antes de subir cambios desde otro equipo, `git pull`**: el panel hace
  commits en `main` y, si no, el `git push` choca.
- El PIN no protege nada (va en el HTML): lo que protege los ajustes es la clave.
- En el código: `AJUSTES_REPO` (dónde se guarda), el bloque `AJUSTES DEL
  ADMINISTRADOR` (lectura, bloqueo y guardado), `ajPanel` (el panel) y, en el
  modo automático, `resolverTurno` y el `__resolver` de cada actividad.

## Pendientes antes de abrirla a la gente

- [x] La conexión con la hoja: probada el 22/12/2026 con un examen real. La fila llegó
  a las dos hojas y el certificado a su carpeta (ver «Registro en la hoja»).
- [ ] El contenido nuevo de la inducción y las preguntas del examen sobre él.
- [x] La duración prevista: 2 horas en modo manual (`MINUTOS_MANUAL`); en
  automático el reloj marca lo que le falta al recorrido (ver «Reloj: cuenta
  atrás según el modo»).
- [x] Un enlace para repartir distinto del de github.io: la ventana de GitLab.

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

El navegador de pruebas no trae voces: para el modo automático se reemplaza
`speechSynthesis` por una voz simulada que anota lo que dice, y con
`AUTO.escala = 0.05` todas las esperas van veinte veces más rápido.

Para medir cuánto dura cada versión sin esperarla: con `AUTO.medir = true`,
`AUTO.virtual` suma lo que habría durado cada espera, cada frase (a la
velocidad de la voz) y cada audio, aunque la prueba corra a toda velocidad.
Así se calibró la versión completa, con los tres ritmos (en Normal, 70 min de
láminas, casi todo voz, más el video). Si se agrega o se quita mucho texto, hay
que volver a medir y, si hace falta, ajustar `EST` (la estimación). La
velocidad (`RATE_COMPLETA`) no conviene subirla: a 1,55 no se entendía y a 1,25
todavía molestaba.

Los ajustes del administrador se prueban sirviendo un `ajustes.json` inventado
y simulando `api.github.com` (lectura del `sha`, guardado, y los errores 401,
403, 409 y sin red): nunca contra el repositorio de verdad.
