# Audio de la inducción

Aquí van las narraciones en MP3 que usa solo la inducción. Todo lo que esté en
esta carpeta se lee de este repositorio, no del de la reinducción.

| Archivo | Lámina |
|---|---|
| `quienes-somos.mp3` | 2 · ¿Quiénes somos? |
| `caso.mp3` | 9 · ¿Cómo se produce un accidente? |

## Subir o cambiar un audio

En GitHub, dentro de esta carpeta: **Add file → Upload files**, arrastrar el
MP3 y **Commit changes**. El nombre tiene que ser exactamente el de la tabla
(minúsculas, sin tildes ni espacios). Si ya había uno con ese nombre, queda
reemplazado. En uno o dos minutos sale en el curso.

Mientras el archivo no exista, la lámina se ve completa y sin reproductor.

## Ponerle narración a otra lámina

1. Subir el MP3 aquí, por ejemplo `emergencias.mp3`.
2. En `index.html`, dentro de la lámina y al final de su `<div class="wrap">`:

```html
<div class="narracion rv up" style="--d:9">
  <audio controls preload="metadata" data-narracion="audio-induccion/emergencias.mp3"
         aria-label="Narración: Emergencias"></audio>
</div>
```

El reproductor no arranca solo, se pausa al pasar de lámina y aparece solo si
el archivo existe. Conviene que el MP3 sea mono a 64-96 kbps: una narración de
un minuto queda en menos de 1 MB.
