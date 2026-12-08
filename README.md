# NUMILANDIA

## Descripción del proyecto

**NUMILANDIA** es una aplicación web educativa desarrollada con Vue 3. Está pensada para que los niños aprendan y practiquen matemáticas de una forma divertida e interactiva.

A través de diferentes aventuras protagonizadas por un zorrito, los niños tendrán que contar elementos y seleccionar las respuestas correctas.

El objetivo es aprender jugando, desarrollando habilidades de observación, atención y razonamiento matemático.

## 🎯 Objetivos

- Aprender a contar elementos.
- Reconocer números y cantidades.
- Resolver pequeños retos matemáticos.
- Mejorar la atención y la observación.
- Disfrutar del aprendizaje mediante el juego.

##   Actividades

El juego contiene cinco actividades independientes:

1. **Las primeras cuentas:** contar manzanas y mariposas.
2. **Las flores mágicas:** contar flores y setas.
3. **Los amigos del bosque:** contar conejos y ardillas.
4. **El camino secreto:** contar mariposas y setas.
5. **El tesoro del bosque:** contar estrellas y monedas.

Cada actividad presenta una pequeña historia y diferentes retos de conteo.

## 🕹️ Funcionamiento

1. El jugador entra en la pantalla principal de NUMILANDIA.
2. Pulsa el botón «¡Comenzar aventura!».
3. Accede a las actividades del juego.
4. Lee la historia que presenta el zorrito.
5. Cuenta los elementos que aparecen en pantalla.
6. Arrastra la respuesta que considera correcta hasta el espacio correspondiente.
7. Recibe una indicación cuando acierta o se equivoca.
8. Al completar las cinco actividades, llega a la pantalla final.
9. Puede pulsar sobre el zorrito para descubrir su evolución o volver a jugar.

## 🛠️ Tecnologías utilizadas

- **HTML5:** estructura de la aplicación.
- **CSS3:** diseño, estilos, animaciones y adaptación a diferentes dispositivos.
- **JavaScript:** lógica e interactividad del juego.
- **Vue 3:** desarrollo de la aplicación mediante componentes.
- **Vue Router:** navegación entre las diferentes pantallas.
- **Drag and Drop API de JavaScript:** permite arrastrar y soltar las respuestas utilizando eventos como `dragstart`, `dragover` y `drop`.
- **Eventos de Vue:** permiten comunicar los componentes y transmitir la información de las respuestas mediante `emit` y `@`.

## 📁 Estructura del proyecto

```text
NUMILANDIA/
├── public/
│   └── imagenes/
│
├── src/
│   ├── components/
│   │   ├── DragDrop.vue
│   │   ├── OptionItem.vue
│   │   ├── StoryCard.vue
│   │   ├── GameFeedback.vue
│   │   └── EvolutionModal.vue
│   │
│   ├── data/
│   │   ├── questions.js
│   │   └── stories.js
│   │
│   ├── views/
│   │   ├── HomeView.vue
│   │   ├── GameView.vue
│   │   └── ResultView.vue
│   │
│   ├── router/
│   │   └── index.js
│   │
│   ├── App.vue
│   └── main.js
│
├── package.json
└── README.md
```

## 📄 Función de cada archivo

### Carpeta `components`

- **DragDrop.vue:** contiene la zona donde se sueltan las respuestas. Gestiona los eventos necesarios para recibir la opción arrastrada y emite un evento con la información recibida.
- **OptionItem.vue:** representa cada opción numérica que puede arrastrar el jugador. Utiliza el evento `dragstart` y `dataTransfer` para guardar la respuesta y su posición.
- **StoryCard.vue:** muestra las historias y los diálogos del zorrito.
- **GameFeedback.vue:** muestra mensajes de acierto y error durante las actividades.
- **EvolutionModal.vue:** muestra una ventana emergente con la evolución del zorrito.

### Carpeta `data`

- **questions.js:** contiene las preguntas de las cinco actividades, los elementos que hay que contar, las opciones disponibles y las respuestas correctas.
- **stories.js:** contiene las historias y los diálogos que presenta el zorrito en cada actividad.

### Carpeta `views`

- **HomeView.vue:** contiene la pantalla inicial, presenta NUMILANDIA y permite comenzar la aventura.
- **GameView.vue:** contiene la lógica principal del juego. Gestiona las actividades, las preguntas, las respuestas, el sistema Drag and Drop, la comprobación de las respuestas y el avance entre actividades.
- **ResultView.vue:** muestra la pantalla final cuando se completan las cinco actividades. Permite descubrir la evolución del zorrito y volver a jugar.

### Carpeta `router`

- **index.js:** configura la navegación entre las diferentes pantallas mediante Vue Router. Define las rutas de inicio (`/`), juego (`/juego`) y resultado (`/resultado`).

### Archivos principales

- **App.vue:** es el componente principal de la aplicación y contiene la estructura donde se muestran las diferentes vistas.
- **main.js:** inicializa la aplicación Vue y configura los elementos necesarios para su funcionamiento.
- **package.json:** contiene la información del proyecto, las dependencias instaladas y los comandos disponibles para ejecutarlo.

## 🖱️ Funcionamiento del Drag and Drop

Para implementar el sistema de arrastrar y soltar se utiliza la **API Drag and Drop de JavaScript**, junto con los eventos y la comunicación entre componentes de Vue.

El sistema permite que el jugador arrastre una respuesta numérica desde las opciones disponibles hasta el espacio de respuesta.

### 1. Arrastrar una respuesta

En `OptionItem.vue` se utiliza el evento `dragstart`, que se ejecuta cuando el jugador comienza a arrastrar una opción.

Mediante `dataTransfer` se guardan los datos de la respuesta y su posición para poder recuperarlos posteriormente.

### 2. Permitir soltar la respuesta

En `DragDrop.vue` se utiliza el evento `dragover` para permitir que el elemento pueda soltarse dentro de la zona de respuesta.

### 3. Recibir la respuesta

Cuando el jugador suelta la opción, se ejecuta el evento `drop`.

En ese momento se recuperan los datos guardados en `dataTransfer` y se comprueba que la posición recibida corresponde a la zona de respuesta esperada.

### 4. Comunicación entre componentes de Vue

Para comunicar los componentes se utilizan:

- **Props:** permiten pasar información de un componente padre a un componente hijo.
- **Emit:** permite que un componente hijo envíe un evento al componente padre.
- **Eventos de Vue (`@`):** permiten escuchar los eventos emitidos por los componentes.

Por ejemplo, `DragDrop.vue` emite el evento `soltar` cuando recibe una respuesta. `GameView.vue` escucha ese evento y recibe la información para comprobar si el número seleccionado es correcto.

### 5. Comprobación de la respuesta

Finalmente, `GameView.vue` compara la respuesta recibida con la respuesta correcta almacenada en `questions.js`.

- Si la respuesta es correcta, aparece un mensaje de felicitación y el jugador puede continuar.
- Si la respuesta es incorrecta, aparece un mensaje de error para que pueda intentarlo de nuevo.

De esta manera, el jugador participa activamente en las actividades utilizando el ratón para arrastrar y soltar las respuestas.

## 🚀 Instalación y ejecución

Para ejecutar el proyecto en local:

**1.** Abrir una terminal en la carpeta del proyecto.

**2.** Instalar las dependencias:

```bash
npm install
```

**3.** Iniciar el servidor de desarrollo:

```bash
npm run dev
```

**4.** Abrir en el navegador la dirección que aparece en la terminal, normalmente:

```text
http://localhost:5173/
```

## 🎨 Diseño

La aplicación utiliza una temática de fantasía inspirada en un bosque mágico.

Incluye:
- Colores cálidos y tonos marrones.
- Elementos decorativos relacionados con los números.
- Un zorrito como personaje principal.
- Historias y mensajes para acompañar las actividades.
- Animaciones e interacciones visuales.
- Diseño adaptable a ordenador y dispositivos móviles.

## 🏁 Finalidad

NUMILANDIA busca convertir el aprendizaje de las matemáticas en una experiencia divertida, haciendo que los niños participen activamente en cada reto.

